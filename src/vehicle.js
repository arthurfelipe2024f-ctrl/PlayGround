import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { TessellateModifier } from 'three/addons/modifiers/TessellateModifier.js';
import { toCreasedNormals } from 'three/addons/utils/BufferGeometryUtils.js';
import {
  clamp, smoothstep, lerp, makeCanvas, textureFromCanvas, makeNoise2D,
  makePlateTexture, mulberry32,
} from './util.js';

/* =====================================================================
   VEHICLES — procedural cars, SUVs, pickups, coupés and motorcycles.
   Every part is destructible and every vehicle can be driven.
   ===================================================================== */

const CAR_CATEGORIES = [
  ['lataria', 'Lataria'],
  ['vidros', 'Vidros'],
  ['luzes', 'Faróis e lanternas'],
  ['choques', 'Para-choques'],
  ['rodas', 'Rodas'],
  ['retrovisores', 'Retrovisores'],
  ['grade', 'Grade'],
  ['detalhes', 'Detalhes'],
];

const BIKE_CATEGORIES = [
  ['lataria', 'Quadro / tanque'],
  ['luzes', 'Farol e lanterna'],
  ['rodas', 'Rodas'],
  ['detalhes', 'Escape e detalhes'],
  ['motor', 'Motor'],
];

export function createVehicle({ scene, fx, audio, quality = {}, spec }) {
  const root = new THREE.Group();
  root.position.y = 0.02;
  scene.add(root);
  if (spec.kind === 'motorcycle') {
    return buildMotorcycle({ scene, fx, audio, quality, spec, root });
  }
  return buildCar({ scene, fx, audio, quality, spec, root });
}

/* =====================================================================
   CAR / SUV / PICKUP BUILDER
   ===================================================================== */
function buildCar({ fx, audio, quality, spec, root }) {
  const rng = mulberry32(spec.seed || 1);
  const R = (a = 0, b = 1) => a + rng() * (b - a);
  const low = !!quality.lowEffects;
  const width = spec.width;
  const halfW = width / 2;
  const shellHalf = halfW + 0.062;
  const bodyGroup = new THREE.Group();
  root.add(bodyGroup);

  const parts = [];
  const partById = {};
  const hitMeshes = [];
  const wheels = [];
  let damageSum = 0;
  let destroyedCount = 0;
  let steamAccum = 0;
  let creakTimer = 0;
  let leakProgress = 0;
  let susY = 0;
  let susV = 0;
  let tiltX = 0;
  let tiltZ = 0;
  let tiltVX = 0;
  let tiltVZ = 0;
  const missingWheels = [];
  const motion = { roll: 0, pitch: 0, heave: 0, lean: 0 };
  const tmpM3 = new THREE.Matrix3();
  const worldQuatInv = new THREE.Quaternion();

  function addPart(id, label, cat, weight, maxHp) {
    const p = {
      id, label, cat, weight, maxHp, hp: maxHp, progress: 0,
      destroyed: false, meshes: [], kind: id.split(':')[0],
    };
    parts.push(p);
    partById[id] = p;
    return p;
  }

  function register(part, object, skip = null) {
    object.traverse((o) => {
      if (!o.isMesh || (skip && skip.has(o))) return;
      if (part.meshes.includes(o)) return;
      o.userData.part = part;
      part.meshes.push(o);
      hitMeshes.push(o);
    });
  }

  function unregister(part) {
    for (const m of part.meshes) {
      const i = hitMeshes.indexOf(m);
      if (i >= 0) hitMeshes.splice(i, 1);
    }
  }

  function updatePartProgress(part) {
    const p = part.hp <= 0 ? 1 : clamp(1 - part.hp / part.maxHp, 0, 1);
    const delta = (p - part.progress) * part.weight;
    part.progress = p;
    damageSum = clamp(damageSum + delta, 0, 100);
  }

  function cloneForDebris(source) {
    let target;
    if (source.isMesh) {
      target = new THREE.Mesh(source.geometry, source.material);
      target.castShadow = true;
      target.receiveShadow = true;
    } else if (source.isGroup) {
      target = new THREE.Group();
    } else {
      target = new THREE.Object3D();
    }
    target.name = source.name;
    target.position.copy(source.position);
    target.quaternion.copy(source.quaternion);
    target.scale.copy(source.scale);
    target.visible = source.visible;
    for (const child of source.children) target.add(cloneForDebris(child));
    return target;
  }

  function spawnDebris(object, velocity, spin) {
    if (!fx) return;
    object.updateWorldMatrix(true, true);
    const clone = cloneForDebris(object);
    clone.matrix.copy(object.matrixWorld);
    clone.matrix.decompose(clone.position, clone.quaternion, clone.scale);
    clone.matrixAutoUpdate = true;
    fx.addDebris(clone, velocity, spin);
  }

  /* ---------------- materials ---------------- */
  const paintMap = makePaintTexture(spec);
  const paintMat = new THREE.MeshPhysicalMaterial({
    color: spec.paint, map: paintMap, metalness: 0.6, roughness: 0.31,
    clearcoat: 1, clearcoatRoughness: 0.05, envMapIntensity: 1.15,
    vertexColors: true,
  });
  const paintPlain = paintMat.clone();
  paintPlain.vertexColors = false;
  const trimMat = new THREE.MeshStandardMaterial({ color: 0x0d0e0f, roughness: 0.65, metalness: 0.28 });
  const rubberMat = new THREE.MeshStandardMaterial({ color: 0x0e0e0e, roughness: 0.94, metalness: 0.03 });
  const chromeMat = new THREE.MeshPhysicalMaterial({ color: 0xd4d8db, metalness: 1, roughness: 0.17, clearcoat: 0.5, envMapIntensity: 1.4 });
  const darkMetalMat = new THREE.MeshStandardMaterial({ color: 0x2a2c2c, roughness: 0.5, metalness: 0.82 });
  const interiorMat = new THREE.MeshStandardMaterial({ color: spec.interior || 0x1b1917, roughness: 0.9 });
  const seatMat = new THREE.MeshStandardMaterial({ color: 0x302821, roughness: 0.8 });
  const amberMat = new THREE.MeshStandardMaterial({ color: 0x8a4a08, roughness: 0.25, metalness: 0.3, emissive: 0x3a1d00, emissiveIntensity: 0.7 });
  const bedMat = new THREE.MeshStandardMaterial({ color: 0x202020, roughness: 0.92, metalness: 0.4 });

  /* ---------------- body shell ---------------- */
  const shape = new THREE.Shape();
  const arch = (cx, cy, r, steps = 12) => {
    for (let i = 1; i <= steps; i++) {
      const a = Math.PI - (i / steps) * Math.PI;
      shape.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
    }
  };
  for (const cmd of spec.profile) {
    if (cmd[0] === 'm') shape.moveTo(cmd[1], cmd[2]);
    else if (cmd[0] === 'l') shape.lineTo(cmd[1], cmd[2]);
    else if (cmd[0] === 'a') arch(cmd[1], cmd[2], cmd[3], 13);
    else if (cmd[0] === 'z') shape.closePath();
  }
  let bodyGeo = new THREE.ExtrudeGeometry(shape, {
    depth: width,
    bevelEnabled: true,
    bevelThickness: 0.06,
    bevelSize: 0.055,
    bevelSegments: low ? 2 : 4,
    curveSegments: low ? 5 : 9,
    steps: 1,
  });
  bodyGeo.translate(0, 0, -halfW);
  {
    const pos = bodyGeo.attributes.position;
    const taper = spec.style === 'suv' ? 0.075 : spec.style === 'pickup' ? 0.055 : 0.09;
    for (let i = 0; i < pos.count; i++) {
      const y = pos.getY(i);
      const z = pos.getZ(i);
      const k = 1 - taper * smoothstep(spec.beltY - 0.02, spec.height, y);
      pos.setZ(i, z * k);
    }
  }
  const tess = new TessellateModifier(low ? 0.26 : 0.155, low ? 1 : 2);
  bodyGeo = tess.modify(bodyGeo);
  bodyGeo = toCreasedNormals(bodyGeo, 0.58);
  {
    const count = bodyGeo.attributes.position.count;
    const col = new Float32Array(count * 3).fill(1);
    bodyGeo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    bodyGeo.setAttribute('uv2', bodyGeo.attributes.uv.clone());
  }
  const bodyMesh = new THREE.Mesh(bodyGeo, paintMat);
  bodyMesh.castShadow = true;
  bodyMesh.receiveShadow = true;
  bodyMesh.frustumCulled = false;
  bodyGroup.add(bodyMesh);
  const bodyPart = addPart('body:shell', 'Lataria', 'lataria', 38, low ? 170 : 215);
  register(bodyPart, bodyMesh);

  /* chassis, axles, exhaust plumbing */
  const chassis = new THREE.Mesh(new THREE.BoxGeometry(spec.length * 0.78, 0.13, width * 0.7), darkMetalMat);
  chassis.position.y = spec.bottomY + 0.03;
  bodyGroup.add(chassis);
  for (const axle of [spec.wheel.frontAxle, spec.wheel.rearAxle]) {
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, width * 0.64, 8), darkMetalMat);
    beam.rotation.x = Math.PI / 2;
    beam.position.set(axle, spec.wheel.radius + 0.01, 0);
    bodyGroup.add(beam);
  }

  /* =====================================================================
     SMALL DETAILS
     ===================================================================== */
  const detailGroup = new THREE.Group();
  bodyGroup.add(detailGroup);
  function addBox(mat, w, h, d, x, y, z, rx = 0, ry = 0, rz = 0) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z);
    m.rotation.set(rx, ry, rz);
    m.castShadow = true;
    detailGroup.add(m);
    return m;
  }
  const sideZ = shellHalf - 0.004;
  const seamY = (spec.beltY + spec.bottomY) / 2 + 0.12;
  const seamH = 0.38;
  for (const zs of [-1, 1]) {
    for (const x of spec.details.doors) {
      const seam = new THREE.Mesh(new THREE.BoxGeometry(0.008, seamH, 0.008), trimMat);
      seam.position.set(x, seamY, zs * sideZ);
      seam.castShadow = false;
      detailGroup.add(seam);
    }
    addBox(chromeMat, spec.length * 0.74, 0.014, 0.012, 0.06, spec.beltY - 0.005, zs * (sideZ + 0.003));
    addBox(trimMat, spec.length * 0.68, 0.055, 0.025, 0.02, spec.bottomY + 0.09, zs * (sideZ - 0.006));
    for (const x of spec.details.handles) {
      const h = new THREE.Mesh(new RoundedBoxGeometry(0.14, 0.034, 0.028, 2, 0.01), chromeMat);
      h.position.set(x, spec.beltY - 0.10, zs * (sideZ + 0.015));
      detailGroup.add(h);
    }
    const side = new THREE.Mesh(new RoundedBoxGeometry(0.1, 0.027, 0.014, 2, 0.006), amberMat);
    side.position.set(-spec.length * 0.43, spec.beltY - 0.19, zs * sideZ);
    detailGroup.add(side);
    if (spec.details.sideSteps) {
      const step = addBox(darkMetalMat, spec.length * 0.55, 0.055, 0.12, 0.12, spec.bottomY - 0.045, zs * (sideZ - 0.02));
      step.castShadow = true;
    }
  }
  // hood / trunk shut lines
  for (const x of [-spec.length * 0.27, spec.length * 0.36]) {
    for (const zs of [-1, 1]) {
      addBox(trimMat, 0.005, 0.008, width * 0.36, x, spec.beltY + (x < 0 ? -0.19 : -0.26), zs * width * 0.24);
    }
  }
  // wipers
  addBox(trimMat, 0.016, 0.014, 0.5, spec.glass.windshield[0] - 0.04, spec.beltY + 0.015, 0.22, 0.12, 0, 0.48);
  addBox(trimMat, 0.016, 0.014, 0.46, spec.glass.windshield[0] - 0.02, spec.beltY + 0.012, -0.19, 0.12, 0, 0.48);
  // fuel cap
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.016, 12), chromeMat);
  cap.rotation.z = Math.PI / 2;
  cap.position.set(spec.length * 0.33, spec.beltY - 0.22, sideZ + 0.004);
  detailGroup.add(cap);

  /* antenna */
  let antennaPart = null;
  if (spec.details.antenna) {
    const g = new THREE.Group();
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.007, 0.48, 5), darkMetalMat);
    mast.position.y = 0.24;
    g.add(mast);
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.026, 0.026, 7), trimMat);
    g.add(base);
    g.position.set(spec.length * 0.36, spec.beltY + 0.16, width * 0.3);
    g.rotation.z = 0.14;
    detailGroup.add(g);
    antennaPart = addPart('antenna', 'Antena', 'detalhes', 1.1, 0.8);
    antennaPart.group = g;
    register(antennaPart, g);
  }

  /* spoiler / roof rack / hood vents / pickup bed */
  let spoilerPart = null;
  if (spec.details.spoiler) {
    const g = new THREE.Group();
    const wing = new THREE.Mesh(new RoundedBoxGeometry(0.24, 0.035, width * 0.7, 2, 0.012), paintPlain);
    wing.position.y = 0.05;
    g.add(wing);
    for (const zs of [-1, 1]) {
      const riser = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.12, 0.03), trimMat);
      riser.position.set(0.01, -0.055, zs * width * 0.25);
      g.add(riser);
    }
    g.position.set(spec.length * 0.47, spec.style === 'sports' ? spec.beltY + 0.17 : spec.beltY + 0.4, 0);
    detailGroup.add(g);
    spoilerPart = addPart('spoiler', 'Aerofólio', 'detalhes', 1.4, 1.2);
    spoilerPart.group = g;
    register(spoilerPart, g);
  }
  if (spec.details.roofRack) {
    const railMat = darkMetalMat;
    for (const zs of [-1, 1]) {
      const rail = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.028, spec.length * 0.56, 7), railMat);
      rail.rotation.z = Math.PI / 2;
      rail.position.set(0.25, spec.height + 0.035, zs * width * 0.34);
      detailGroup.add(rail);
      for (const x of [0.0, 0.5]) {
        const foot = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.06, 0.05), trimMat);
        foot.position.set(x, spec.height + 0.005, zs * width * 0.34);
        detailGroup.add(foot);
      }
    }
  }
  if (spec.details.hoodVents) {
    for (const zs of [-1, 1]) {
      addBox(trimMat, 0.32, 0.012, 0.16, -1.45, spec.beltY - 0.06, zs * width * 0.25);
    }
  }
  if (spec.bed) {
    const b = spec.bed;
    const floor = new THREE.Mesh(new THREE.BoxGeometry(b.floorX1 - b.floorX0, 0.03, b.innerHalfZ * 2), bedMat);
    floor.position.set((b.floorX0 + b.floorX1) / 2, b.floorY, 0);
    bodyGroup.add(floor);
    for (const zs of [-1, 1]) {
      const wall = new THREE.Mesh(new THREE.BoxGeometry(b.floorX1 - b.floorX0, 0.32, 0.08), paintPlain);
      wall.position.set((b.floorX0 + b.floorX1) / 2, b.floorY + 0.16, zs * (b.innerHalfZ + 0.04));
      bodyGroup.add(wall);
      addBox(trimMat, b.floorX1 - b.floorX0, 0.035, 0.10, (b.floorX0 + b.floorX1) / 2, b.wallY, zs * (b.innerHalfZ + 0.04));
    }
    const tail = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.34, b.innerHalfZ * 2 + 0.16), paintPlain);
    tail.position.set(b.floorX1, b.floorY + 0.17, 0);
    bodyGroup.add(tail);
    for (let i = 0; i < 5; i++) {
      addBox(bedMat, b.floorX1 - b.floorX0 - 0.1, 0.012, 0.035, (b.floorX0 + b.floorX1) / 2, b.floorY + 0.025, -b.innerHalfZ + 0.14 + i * 0.34);
    }
  }

  /* exhaust tips */
  const exhausts = [];
  for (let i = 0; i < spec.details.exhausts; i++) {
    const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.04, 0.26, 8), chromeMat);
    pipe.rotation.z = Math.PI / 2;
    const z = spec.details.exhausts === 1 ? 0.38 : (i === 0 ? -0.34 : 0.34);
    pipe.position.set(spec.length * 0.48, spec.bottomY + 0.03, z);
    bodyGroup.add(pipe);
    exhausts.push(pipe);
  }
  const exhaustPart = addPart('exhaust', 'Escape', 'detalhes', 1.2, 1.0);
  exhaustPart.group = new THREE.Group();
  for (const p of exhausts) exhaustPart.group.add(p);
  bodyGroup.add(exhaustPart.group);
  register(exhaustPart, exhaustPart.group);

  /* =====================================================================
     BUMPERS + PLATES
     ===================================================================== */
  const bumperParts = [];
  function buildBumper(front) {
    const dir = front ? -1 : 1;
    const bd = spec.bumpers;
    const g = new THREE.Group();
    const skin = new THREE.Mesh(new RoundedBoxGeometry(0.22, 0.24, width * 0.93, 3, 0.05), paintPlain);
    skin.position.set(dir * 0.02, bd.y, 0);
    skin.castShadow = true;
    g.add(skin);
    const lip = new THREE.Mesh(new RoundedBoxGeometry(0.18, 0.085, width * 0.88, 2, 0.025), trimMat);
    lip.position.set(dir * 0.05, bd.y - 0.13, 0);
    g.add(lip);
    for (const zs of [-1, 1]) {
      const wrap = new THREE.Mesh(new RoundedBoxGeometry(0.21, 0.2, 0.08, 2, 0.03), paintPlain);
      wrap.position.set(-dir * 0.01, bd.y, zs * width * 0.46);
      g.add(wrap);
    }
    g.position.x = front ? bd.frontX : bd.rearX;
    // brackets remain when the bumper is torn away
    for (const zs of [-1, 1]) {
      const bracket = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.07, 0.07), darkMetalMat);
      bracket.position.set((front ? bd.frontX : bd.rearX) - dir * 0.04, bd.y - 0.06, zs * width * 0.28);
      bodyGroup.add(bracket);
    }
    bodyGroup.add(g);
    const part = addPart(`bumper:${front ? 'f' : 'r'}`, front ? 'Para-choque dianteiro' : 'Para-choque traseiro', 'choques', 3.8, 1.9);
    part.group = g;
    register(part, g);
    bumperParts.push(part);

    // plate is its own part, mounted to the body so it survives a torn bumper
    const platePart = addPart(`plate:${front ? 'f' : 'r'}`, 'Placa', 'detalhes', 0.8, 0.85);
    const plate = new THREE.Mesh(
      new THREE.PlaneGeometry(0.4, 0.13),
      new THREE.MeshStandardMaterial({ map: makePlateTexture(front ? spec.bumpers.plateF : spec.bumpers.plateR, spec.seed + (front ? 1 : 2)), roughness: 0.62 }),
    );
    plate.position.set((front ? bd.frontX : bd.rearX) + dir * 0.145, bd.y - 0.02, 0);
    plate.rotation.y = dir * Math.PI / 2;
    bodyGroup.add(plate);
    platePart.group = plate;
    register(platePart, plate);
    return part;
  }
  buildBumper(true);
  buildBumper(false);

  /* =====================================================================
     LIGHTS + GRILLE
     ===================================================================== */
  const lightParts = [];
  function buildLight(front, zs) {
    const dir = front ? -1 : 1;
    const ld = spec.lights;
    const g = new THREE.Group();
    const housing = new THREE.Mesh(new RoundedBoxGeometry(0.09, 0.21, width * 0.34, 2, 0.03), trimMat);
    housing.position.x = dir * 0.01;
    g.add(housing);
    const reflector = new THREE.Mesh(new RoundedBoxGeometry(0.035, 0.16, width * 0.29, 2, 0.02), chromeMat);
    reflector.position.x = -dir * 0.005;
    g.add(reflector);
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: front ? 0xe8f1f3 : 0x8d1111,
      metalness: 0.08, roughness: 0.055, clearcoat: 1, clearcoatRoughness: 0.02,
      transparent: true, opacity: front ? 0.48 : 0.66, envMapIntensity: 2.1,
      depthWrite: false, side: THREE.DoubleSide,
      emissive: front ? 0xfff0cd : 0x3a0000, emissiveIntensity: front ? 0.24 : 0.4,
    });
    const lens = new THREE.Mesh(new RoundedBoxGeometry(0.05, 0.18, width * 0.31, 2, 0.035), glassMat);
    lens.position.x = dir * 0.055;
    g.add(lens);
    for (let i = 0; i < 2; i++) {
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.043, 10, 7), new THREE.MeshStandardMaterial({
        color: 0xf2ecd8, roughness: 0.2, metalness: 0.15,
        emissive: front ? 0xffe9b8 : 0x520400, emissiveIntensity: front ? 0.4 : 0.2,
      }));
      bulb.scale.set(0.45, 1, 1);
      bulb.position.set(-dir * 0.02, 0, (i - 0.5) * 0.15);
      g.add(bulb);
    }
    g.position.set(front ? ld.frontX : ld.rearX, front ? ld.frontY : ld.rearY, zs * ld.z);
    bodyGroup.add(g);
    const part = addPart(`light:${front ? 'f' : 'r'}:${zs > 0 ? 'l' : 'r'}`, front ? 'Farol' : 'Lanterna', 'luzes', 2.1, 1.0);
    part.lens = lens;
    part.lightGroup = g;
    part.glassMat = glassMat;
    register(part, lens);
    lightParts.push(part);
    return part;
  }
  for (const front of [true, false]) for (const zs of [-1, 1]) buildLight(front, zs);

  const grilleGroup = new THREE.Group();
  {
    const gd = spec.grille;
    const base = new THREE.Mesh(new RoundedBoxGeometry(0.09, gd.h, gd.w, 2, 0.025), trimMat);
    base.position.set(gd.x, gd.y, 0);
    grilleGroup.add(base);
    const slats = 4;
    for (let i = 0; i < slats; i++) {
      const slat = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.012, gd.w * 0.86), chromeMat);
      slat.position.set(gd.x - 0.055, gd.y - gd.h * 0.3 + i * (gd.h * 0.2), 0);
      grilleGroup.add(slat);
    }
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.045, 0.007, 6, 16), chromeMat);
    ring.position.set(gd.x - 0.058, gd.y, 0);
    ring.rotation.y = Math.PI / 2;
    grilleGroup.add(ring);
    bodyGroup.add(grilleGroup);
  }
  const grillePart = addPart('grille', 'Grade', 'grade', 3.5, 1.2);
  grillePart.group = grilleGroup;
  register(grillePart, grilleGroup);

  /* =====================================================================
     MIRRORS
     ===================================================================== */
  const mirrorParts = [];
  for (const zs of [-1, 1]) {
    const g = new THREE.Group();
    const housing = new THREE.Mesh(new RoundedBoxGeometry(0.16, 0.09, 0.12, 2, 0.033), paintPlain);
    g.add(housing);
    const glass = new THREE.Mesh(new THREE.PlaneGeometry(0.125, 0.068), new THREE.MeshPhysicalMaterial({
      color: 0xc0cbd2, metalness: 1, roughness: 0.04, envMapIntensity: 1.8, side: THREE.DoubleSide,
    }));
    glass.position.z = zs * 0.062;
    if (zs < 0) glass.rotation.y = Math.PI;
    g.add(glass);
    const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.026, 0.11, 6), trimMat);
    stalk.rotation.x = Math.PI / 2;
    stalk.position.z = -zs * 0.1;
    g.add(stalk);
    g.position.set(spec.glass.windshield[1] - 0.5, spec.beltY + 0.03, zs * (halfW + 0.08));
    g.rotation.y = zs * -0.14;
    bodyGroup.add(g);
    const part = addPart(`mirror:${zs > 0 ? 'l' : 'r'}`, 'Retrovisor', 'retrovisores', 1.7, 0.9);
    part.group = g;
    register(part, g);
    mirrorParts.push(part);
  }

  /* =====================================================================
     WHEELS
     ===================================================================== */
  const w = spec.wheel;
  const trackHalf = halfW - w.width * 0.24;
  for (const front of [true, false]) {
    for (const zs of [-1, 1]) {
      const x = front ? w.frontAxle : w.rearAxle;
      const pivot = new THREE.Group();
      pivot.position.set(x, w.radius, zs * trackHalf);
      pivot.rotation.order = 'YXZ';
      const spin = new THREE.Group();
      pivot.add(spin);
      const tire = new THREE.Mesh(new THREE.CylinderGeometry(w.radius, w.radius, w.width, low ? 16 : 24, 1), rubberMat);
      tire.rotation.x = Math.PI / 2;
      tire.castShadow = true;
      spin.add(tire);
      for (const s of [-1, 1]) {
        const shoulder = new THREE.Mesh(new THREE.TorusGeometry(w.radius * 0.9, w.width * 0.16, 6, low ? 14 : 22), rubberMat);
        shoulder.position.z = s * w.width * 0.44;
        spin.add(shoulder);
      }
      const rim = new THREE.Mesh(new THREE.CylinderGeometry(w.radius * 0.63, w.radius * 0.63, w.width * 1.01, low ? 12 : 20), new THREE.MeshPhysicalMaterial({
        color: w.rim, metalness: 0.95, roughness: 0.25, envMapIntensity: 1.2,
      }));
      rim.rotation.x = Math.PI / 2;
      spin.add(rim);
      const disc = new THREE.Mesh(new THREE.CylinderGeometry(w.radius * 0.56, w.radius * 0.56, 0.035, 16), darkMetalMat);
      disc.rotation.x = Math.PI / 2;
      disc.position.z = -zs * w.width * 0.15;
      spin.add(disc);
      for (let i = 0; i < w.spokes; i++) {
        const a = (i / w.spokes) * Math.PI * 2;
        const spoke = new THREE.Mesh(new THREE.BoxGeometry(w.radius * 0.52, 0.032, w.width * 0.37), chromeMat);
        spoke.position.set(Math.cos(a) * w.radius * 0.31, Math.sin(a) * w.radius * 0.31, zs * w.width * 0.22);
        spoke.rotation.z = a;
        spin.add(spoke);
      }
      const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.058, w.width * 0.5, 12), chromeMat);
      hub.rotation.x = Math.PI / 2;
      spin.add(hub);
      root.add(pivot);
      // caliper stays on the car
      const caliper = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.16, 0.05), new THREE.MeshStandardMaterial({ color: 0x5a0e0e, roughness: 0.6, metalness: 0.35 }));
      caliper.position.set(x + 0.04, w.radius + 0.08, zs * (trackHalf + 0.03));
      bodyGroup.add(caliper);

      const part = addPart(`wheel:${front ? 'f' : 'r'}:${zs > 0 ? 'l' : 'r'}`, 'Roda', 'rodas', 3.9, 1.35);
      part.group = pivot;
      part.wheelX = x;
      part.wheelZ = zs;
      part.spinGroup = spin;
      register(part, pivot);
      wheels.push({ pivot, spin, front, part });
    }
  }

  /* =====================================================================
     INTERIOR
     ===================================================================== */
  const sx = spec.seats;
  {
    const dash = new THREE.Mesh(new RoundedBoxGeometry(0.36, 0.15, width * 0.8, 2, 0.04), interiorMat);
    dash.position.set(-Math.abs(spec.windshieldX || -0.55) + 0.08, spec.beltY - 0.06, 0);
    dash.position.x = spec.glass.windshield[0] + 0.24;
    bodyGroup.add(dash);
    const cluster = new THREE.Mesh(new RoundedBoxGeometry(0.07, 0.075, 0.36, 2, 0.015), trimMat);
    cluster.position.set(spec.glass.windshield[0] + 0.38, spec.beltY + 0.02, width * 0.18);
    cluster.rotation.z = 0.18;
    bodyGroup.add(cluster);
    const wheel = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.015, 6, 18), trimMat);
    wheel.rotation.y = Math.PI / 2;
    wheel.rotation.z = 0.18;
    wheel.position.set(spec.glass.windshield[0] + 0.31, spec.beltY - 0.06, width * 0.21);
    bodyGroup.add(wheel);
    for (const zs of [-1, 1]) {
      const base = new THREE.Mesh(new RoundedBoxGeometry(0.45, 0.13, 0.4, 2, 0.035), seatMat);
      base.position.set(sx.frontX, spec.beltY - 0.32, zs * width * 0.22);
      bodyGroup.add(base);
      const back = new THREE.Mesh(new RoundedBoxGeometry(0.14, 0.48, 0.4, 2, 0.045), seatMat);
      back.position.set(sx.frontX + 0.17, spec.beltY - 0.08, zs * width * 0.22);
      back.rotation.z = -0.16;
      bodyGroup.add(back);
      const head = new THREE.Mesh(new RoundedBoxGeometry(0.09, 0.13, 0.22, 2, 0.03), seatMat);
      head.position.set(sx.frontX + 0.22, spec.beltY + 0.2, zs * width * 0.22);
      bodyGroup.add(head);
    }
    if (spec.style !== 'sports') {
      const bench = new THREE.Mesh(new RoundedBoxGeometry(0.42, 0.3, width * 0.72, 2, 0.05), seatMat);
      bench.position.set(sx.rearX, spec.beltY - 0.36, 0);
      bodyGroup.add(bench);
      const back = new THREE.Mesh(new RoundedBoxGeometry(0.14, 0.4, width * 0.72, 2, 0.04), seatMat);
      back.position.set(sx.rearX + 0.2, spec.beltY - 0.14, 0);
      back.rotation.z = 0.16;
      bodyGroup.add(back);
    }
    for (const zs of [-1, 1]) {
      const card = new THREE.Mesh(new THREE.BoxGeometry(spec.length * 0.38, 0.36, 0.025), interiorMat);
      card.position.set(0.1, spec.beltY - 0.36, zs * (halfW - 0.06));
      bodyGroup.add(card);
    }
    const consoleBox = new THREE.Mesh(new RoundedBoxGeometry(0.38, 0.1, 0.19, 2, 0.03), interiorMat);
    consoleBox.position.set(sx.frontX + 0.06, spec.beltY - 0.40, 0);
    bodyGroup.add(consoleBox);
    const lever = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.12, 6), chromeMat);
    lever.position.set(sx.frontX + 0.15, spec.beltY - 0.33, 0);
    lever.rotation.z = 0.3;
    bodyGroup.add(lever);
    // rear shelf
    if (spec.style === 'hatch' || spec.style === 'suv' || spec.style === 'sports') {
      const shelf = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.02, width * 0.66), interiorMat);
      shelf.position.set(spec.glass.rear[0] - 0.35, spec.beltY - 0.14, 0);
      bodyGroup.add(shelf);
    }
  }

  /* =====================================================================
     GLASS
     ===================================================================== */
  const glassParts = [];
  function makeQuadGeometry(corners) {
    const g = new THREE.BufferGeometry();
    const pos = new Float32Array(18);
    const uv = new Float32Array(12);
    const idx = [0, 1, 2, 0, 2, 3];
    const uvs = [[0, 0], [1, 0], [1, 1], [0, 1]];
    for (let i = 0; i < 6; i++) {
      const c = corners[idx[i]];
      pos[i * 3] = c[0]; pos[i * 3 + 1] = c[1]; pos[i * 3 + 2] = c[2];
      uv[i * 2] = uvs[idx[i]][0]; uv[i * 2 + 1] = uvs[idx[i]][1];
    }
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    g.computeVertexNormals();
    return g;
  }

  function makeGlassPane({ id, label, corners, maxHp }) {
    const w = 256;
    const h = 224;
    const canvas = makeCanvas(w, h);
    const ctx = canvas.getContext('2d');
    const base = { w, h, ctx, canvas, cracks: [] };
    paintGlassBase(ctx, w, h, spec.glass.tint);
    const tex = textureFromCanvas(canvas, { wrap: THREE.ClampToEdgeWrapping });
    const mat = new THREE.MeshPhysicalMaterial({
      map: tex, color: 0xffffff, metalness: 0.24, roughness: 0.06,
      clearcoat: 1, clearcoatRoughness: 0.02, envMapIntensity: 2.0,
      side: THREE.DoubleSide,
    });
    const geo = makeQuadGeometry(corners);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.renderOrder = 3;
    bodyGroup.add(mesh);
    // dark cabin behind the pane, so a shattered window reads as an opening
    const centroid = corners.reduce((a, c) => [a[0] + c[0] / 4, a[1] + c[1] / 4, a[2] + c[2] / 4], [0, 0, 0]);
    const underCorners = corners.map((c) => [
      centroid[0] + (c[0] - centroid[0]) * 1.02,
      centroid[1] + (c[1] - centroid[1]) * 1.02,
      centroid[2] + (c[2] - centroid[2]) * 0.955,
    ]);
    const under = new THREE.Mesh(makeQuadGeometry(underCorners), new THREE.MeshStandardMaterial({
      color: 0x050607, roughness: 0.96, metalness: 0, side: THREE.DoubleSide,
    }));
    under.renderOrder = 1;
    bodyGroup.add(under);
    let frame = null;
    if (id === 'glass:windshield' || id === 'glass:rear') {
      const frameCorners = corners.map((c) => [
        centroid[0] + (c[0] - centroid[0]) * 1.035,
        centroid[1] + (c[1] - centroid[1]) * 1.055,
        centroid[2] + (c[2] - centroid[2]) * 0.972,
      ]);
      frame = new THREE.Mesh(makeQuadGeometry(frameCorners), trimMat);
      frame.renderOrder = 2;
      bodyGroup.add(frame);
    }
    const part = addPart(id, label, 'vidros', 2.15, maxHp);
    part.pane = { ...base, tex, mesh, frame, under, broken: false };
    register(part, mesh);
    glassParts.push(part);
    return part;
  }

  const g = spec.glass;
  const zSide = shellHalf + 0.008;
  const zTop = zSide * 0.935;
  makeGlassPane({
    id: 'glass:windshield', label: 'Para-brisa', maxHp: 1.75,
    corners: [
      [g.windshield[0], g.beltY, -g.windshield[2]],
      [g.windshield[0], g.beltY, g.windshield[2]],
      [g.windshield[1], g.roofY, g.windshield[3]],
      [g.windshield[1], g.roofY, -g.windshield[3]],
    ],
  });
  makeGlassPane({
    id: 'glass:rear', label: 'Vidro traseiro', maxHp: 1.55,
    corners: [
      [g.rear[0], g.beltY, -g.rear[2]],
      [g.rear[0], g.beltY, g.rear[2]],
      [g.rear[1], g.roofY, g.rear[3]],
      [g.rear[1], g.roofY, -g.rear[3]],
    ],
  });
  for (const sideSign of [-1, 1]) {
    g.sides.forEach((s, i) => {
      makeGlassPane({
        id: `glass:${i < 2 ? 'f' : 'r'}:${sideSign > 0 ? 'l' : 'r'}`,
        label: 'Vidro lateral', maxHp: 1.15,
        corners: [
          [s.a[0], s.a[2], sideSign * zSide],
          [s.a[1], s.a[2], sideSign * zSide],
          [s.b[1], s.a[3], sideSign * zTop],
          [s.b[0], s.a[3], sideSign * zTop],
        ],
      });
    });
  }

  /* =====================================================================
     OIL LEAK
     ===================================================================== */
  const leakMat = new THREE.MeshStandardMaterial({
    map: makeOilTexture(), transparent: true, roughness: 0.25, metalness: 0.55,
    opacity: 0, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3,
  });
  const leakMesh = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 1.2), leakMat);
  leakMesh.rotation.x = -Math.PI / 2;
  leakMesh.position.set(-0.7, 0.002, 0.1);
  leakMesh.renderOrder = 2;
  root.add(leakMesh);

  /* =====================================================================
     DAMAGE DECALS + GLASS CRACKING
     ===================================================================== */
  const scratchMats = [];
  for (let i = 0; i < 4; i++) scratchMats.push(makeScratchMaterial(i + 1 + spec.seed));
  const holeMats = [makeHoleMaterial(spec.seed + 2), makeHoleMaterial(spec.seed + 5)];
  const decals = [];
  const MAX_DECALS = 34;
  function addDentDecal(localPoint, localNormal, size, heavy) {
    const pool = heavy && Math.random() < 0.55 ? holeMats : scratchMats;
    const mat = pool[Math.floor(Math.random() * pool.length)];
    const m = new THREE.Mesh(new THREE.PlaneGeometry(size, size * (0.7 + Math.random() * 0.5)), mat);
    m.position.copy(localPoint).addScaledVector(localNormal, 0.006);
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), localNormal.clone().normalize());
    const spin = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), Math.random() * Math.PI * 2);
    m.quaternion.copy(q).multiply(spin);
    m.renderOrder = 2;
    bodyGroup.add(m);
    decals.push(m);
    while (decals.length > MAX_DECALS) {
      const old = decals.shift();
      old.geometry.dispose();
      bodyGroup.remove(old);
    }
  }

  function paneUV(part, worldPoint) {
    const pane = part.pane;
    const local = pane.mesh.worldToLocal(worldPoint.clone());
    const bbox = pane.bbox || (pane.bbox = new THREE.Box3().setFromBufferAttribute(pane.mesh.geometry.attributes.position));
    const u = clamp((local.x - bbox.min.x) / (bbox.max.x - bbox.min.x || 1));
    const v = clamp((local.y - bbox.min.y) / (bbox.max.y - bbox.min.y || 1));
    return [u, v];
  }
  function crackGlass(part, worldPoint, power) {
    const pane = part.pane;
    const [u, v] = paneUV(part, worldPoint);
    drawCrackWeb(pane.ctx, pane.w, pane.h, u * pane.w, v * pane.h, 0.7 + power * 0.8, 1 + Math.floor(power * 2));
    pane.tex.needsUpdate = true;
  }
  function shatterGlass(part, worldPoint) {
    const pane = part.pane;
    if (pane.broken) return;
    pane.broken = true;
    pane.mesh.updateWorldMatrix(true, false);
    const bbox = new THREE.Box3().setFromBufferAttribute(pane.mesh.geometry.attributes.position);
    const centerLocal = bbox.getCenter(new THREE.Vector3());
    const centerWorld = pane.mesh.localToWorld(centerLocal.clone());
    const quat = pane.mesh.getWorldQuaternion(new THREE.Quaternion());
    const ww = bbox.max.x - bbox.min.x;
    const hh = bbox.max.y - bbox.min.y;
    if (fx) fx.glassShatter(centerWorld, quat, ww, hh, spec.glass.tint, 20 + Math.floor(part.weight * 2));
    pane.mesh.visible = false;
    if (pane.frame) pane.frame.visible = false;
    unregister(part);
    if (audio) audio.glassShatter(0.75 + Math.random() * 0.3);
    if (fx) fx.dust(centerWorld, 0.42, 4);
  }

  /* =====================================================================
     HIT / DESTRUCTION
     ===================================================================== */
  const tmpV = new THREE.Vector3();
  const tmpV2 = new THREE.Vector3();

  function normalWorld(hit) {
    if (hit.worldNormal) return hit.worldNormal.clone().normalize();
    if (hit.face) {
      const n = hit.face.normal.clone().applyMatrix3(tmpM3.getNormalMatrix(hit.object.matrixWorld)).normalize();
      if (n.lengthSq() < 0.1) return new THREE.Vector3(0, 1, 0);
      return n;
    }
    return new THREE.Vector3(0, 1, 0);
  }

  function detachPart(part, worldPoint, normal, power, extraVel = null) {
    if (!part.group || part.destroyed) return;
    const dir = worldPoint.clone().sub(root.position).setY(0);
    if (dir.lengthSq() < 0.001) dir.set(0, 0, 1);
    dir.normalize();
    const vel = dir.multiplyScalar(0.7 + power * 0.9)
      .add(new THREE.Vector3((Math.random() - 0.5) * 1.4, 1.4 + Math.random() * 1.7, (Math.random() - 0.5) * 1.4));
    if (extraVel) vel.add(extraVel);
    const spin = new THREE.Vector3(
      (Math.random() - 0.5) * 8, (Math.random() - 0.5) * 8, (Math.random() - 0.5) * 8,
    );
    spawnDebris(part.group, vel, spin);
    part.group.visible = false;
    unregister(part);
    if (audio) audio.partClang(0.5 + power * 0.45);
    if (fx) {
      fx.sparks(worldPoint, normal || new THREE.Vector3(0, 1, 0), 6, 0.6);
      fx.dust(worldPoint, 0.7, 5);
    }
  }

  function damageWheel(part, power, worldPoint, normal) {
    part.hp = Math.max(0, part.hp - power);
    if (audio) audio.metalHit(0.65, 0.5);
    if (fx) {
      fx.sparks(worldPoint, normal || new THREE.Vector3(0, 1, 0), 8, 0.6);
      fx.dust(worldPoint, 0.4, 3);
    }
    if (part.hp <= 0 && !part.destroyed) {
      const vel = new THREE.Vector3(part.wheelZ > 0 ? 0.55 : -0.55, 1.5 + Math.random(), 0.3);
      detachPart(part, worldPoint, normal, 1.15, vel);
      missingWheels.push(part);
      if (audio) audio.wheelOff();
      if (fx) fx.dust(worldPoint, 1.0, 8);
      return true;
    }
    return false;
  }

  function applyBodyHit(worldPoint, worldNormal, worldRayDir, power) {
    bodyGroup.updateWorldMatrix(true, false);
    const localPoint = bodyGroup.worldToLocal(worldPoint.clone());
    const qInv = bodyGroup.getWorldQuaternion(worldQuatInv).invert();
    const normalLocal = worldNormal.clone().applyQuaternion(qInv).normalize();
    const rayLocal = worldRayDir.clone().applyQuaternion(qInv).normalize();
    const inward = normalLocal.clone().multiplyScalar(-1);
    const dentDir = inward.multiplyScalar(0.62).add(rayLocal.clone().multiplyScalar(0.55)).normalize();
    const radius = 0.25 + power * 0.12;
    const depth = 0.042 + power * 0.052;
    const rimR = radius * 1.55;
    const geo = bodyMesh.geometry;
    const pos = geo.attributes.position;
    const col = geo.attributes.color;
    const pa = pos.array;
    const ca = col.array;
    const nr = rimR * rimR;
    let touched = 0;
    for (let i = 0; i < pos.count; i++) {
      const ix = i * 3;
      const dx = pa[ix] - localPoint.x;
      const dy = pa[ix + 1] - localPoint.y;
      const dz = pa[ix + 2] - localPoint.z;
      const d2 = dx * dx + dy * dy + dz * dz;
      if (d2 > nr) continue;
      const d = Math.sqrt(d2);
      if (d < radius) {
        const f = Math.pow(1 - d / radius, 1.7);
        pa[ix] += dentDir.x * depth * f;
        pa[ix + 1] += dentDir.y * depth * f;
        pa[ix + 2] += dentDir.z * depth * f;
        const k = 1 - f * 0.34;
        ca[ix] *= k;
        ca[ix + 1] *= k * 0.99;
        ca[ix + 2] *= k * 0.97;
        touched++;
      } else {
        const f = Math.pow(1 - (d - radius) / (rimR - radius), 1.6);
        pa[ix] -= dentDir.x * depth * 0.18 * f;
        pa[ix + 1] -= dentDir.y * depth * 0.18 * f;
        pa[ix + 2] -= dentDir.z * depth * 0.18 * f;
      }
    }
    pos.needsUpdate = true;
    col.needsUpdate = true;
    toCreasedNormals(geo, 0.58);
    geo.attributes.normal.needsUpdate = true;
    if (touched > 0) {
      const health = clamp(bodyPart.hp / bodyPart.maxHp, 0, 1);
      const heavy = Math.random() < 0.12 + (1 - health) * 0.42;
      const size = 0.18 + power * 0.14 + Math.random() * 0.12;
      addDentDecal(localPoint, normalLocal, size, heavy);
      if (power > 1.1 && Math.random() < 0.35) addDentDecal(localPoint, normalLocal, size * 0.55, true);
    }
  }

  function applyHit(hit, power, rayDir) {
    const part = hit.object?.userData?.part;
    if (!part) return null;
    const worldPoint = hit.point.clone();
    const worldNormal = normalWorld(hit);
    const before = damageSum;
    let destroyedNow = false;
    const kind = part.kind;

    if (part === bodyPart) {
      applyBodyHit(worldPoint, worldNormal, rayDir, power);
      if (part.hp > 0) part.hp = Math.max(0, part.hp - power * 15.5);
      if (part.hp <= 0 && !part.destroyed) {
        part.destroyed = true;
        destroyedCount++;
        destroyedNow = true;
        if (fx) {
          fx.dust(worldPoint, 1.5, 12);
          fx.sparks(worldPoint, worldNormal, 22, 1.2);
        }
        if (audio) audio.crash();
      }
      if (audio) audio.metalHit(power, 1);
      if (fx) {
        fx.sparks(worldPoint, worldNormal, 7 + Math.round(power * 10), 0.65 + power * 0.5);
        fx.chips(worldPoint, worldNormal, 7 + Math.round(power * 8), new THREE.Color(spec.paint).getHex());
        fx.dust(worldPoint, 0.24 + power * 0.2, 3);
        fx.flash(worldPoint, power * 0.6);
      }
      susV -= 0.5 * power;
      const lp = bodyGroup.worldToLocal(worldPoint.clone());
      tiltVX += (Math.random() - 0.5) * power * 0.45;
      tiltVZ += lp.x > 0 ? -power * 0.1 : power * 0.1;
      updatePartProgress(part);
    } else if (kind === 'glass') {
      if (!part.pane.broken) {
        part.hp -= power;
        crackGlass(part, worldPoint, power);
        if (audio) audio.glassCrack(power);
        if (fx) {
          fx.chips(worldPoint, worldNormal, 4, 0xbcd3de);
          fx.glassDust(worldPoint, worldNormal, 6);
        }
        if (part.hp <= 0 && !part.destroyed) {
          part.destroyed = true;
          destroyedNow = true;
          destroyedCount++;
          shatterGlass(part, worldPoint);
        }
        updatePartProgress(part);
      }
    } else if (kind === 'light') {
      if (part.hp > 0) part.hp -= power;
      if (audio) audio.glassCrack(0.7 * power);
      if (fx) fx.sparks(worldPoint, worldNormal, 4, 0.4);
      if (part.hp <= 0 && !part.destroyed) {
        part.destroyed = true;
        destroyedNow = true;
        destroyedCount++;
        part.lens.visible = false;
        unregister(part);
        const wp = part.lens.getWorldPosition(new THREE.Vector3());
        if (fx) fx.glassShatter(wp, part.lens.getWorldQuaternion(new THREE.Quaternion()), 0.4, 0.2, part.id.includes('f') ? 0xdce8eb : 0x9a1010, 16);
        if (audio) audio.glassShatter(0.55);
        part.lightGroup.traverse((o) => {
          if (o.isMesh && o !== part.lens && o.material?.emissive !== undefined) {
            o.material = o.material.clone();
            o.material.emissiveIntensity = 0;
            o.material.color.multiplyScalar(0.35);
          }
        });
      }
      updatePartProgress(part);
    } else if (kind === 'bumper') {
      part.hp = Math.max(0, part.hp - power);
      if (audio) audio.metalHit(0.55, 0.4);
      if (fx) fx.sparks(worldPoint, worldNormal, 5, 0.45);
      if (part.hp <= 0 && !part.destroyed) {
        part.destroyed = true;
        destroyedNow = true;
        destroyedCount++;
        detachPart(part, worldPoint, worldNormal, 0.85);
      }
      updatePartProgress(part);
    } else if (kind === 'wheel') {
      if (!part.destroyed && damageWheel(part, power, worldPoint, worldNormal)) {
        part.destroyed = true;
        destroyedNow = true;
        destroyedCount++;
        susV -= 0.8;
      }
      updatePartProgress(part);
    } else if (kind === 'mirror') {
      part.hp -= power;
      if (audio) audio.metalHit(0.4, 0.3);
      if (part.hp <= 0 && !part.destroyed) {
        part.destroyed = true;
        destroyedNow = true;
        destroyedCount++;
        detachPart(part, worldPoint, worldNormal, 0.55);
        if (fx) fx.chips(worldPoint, worldNormal, 6, 0xaebfca);
        if (audio) audio.glassShatter(0.25);
      }
      updatePartProgress(part);
    } else if (kind === 'grille') {
      part.hp -= power;
      if (audio) audio.metalHit(0.6, 0.5);
      if (part.hp <= 0 && !part.destroyed) {
        part.destroyed = true;
        destroyedNow = true;
        destroyedCount++;
        detachPart(part, worldPoint, worldNormal, 0.55);
      }
      updatePartProgress(part);
    } else if (kind === 'antenna') {
      part.hp -= power;
      if (part.hp <= 0 && !part.destroyed) {
        part.destroyed = true;
        destroyedNow = true;
        destroyedCount++;
        detachPart(part, worldPoint, worldNormal, 0.35);
        if (audio) audio.snap();
      }
      updatePartProgress(part);
    } else if (kind === 'plate') {
      part.hp -= power;
      if (audio) audio.metalHit(0.3, 0.2);
      if (part.hp <= 0 && !part.destroyed) {
        part.destroyed = true;
        destroyedNow = true;
        destroyedCount++;
        if (part.group?.isMesh) {
          spawnDebris(part.group, new THREE.Vector3((Math.random() - 0.5) * 1.4, 1.5, (Math.random() - 0.5) * 1.4), new THREE.Vector3(4, 4, 4));
          part.group.visible = false;
        }
        unregister(part);
        if (audio) audio.snap();
      }
      updatePartProgress(part);
    } else {
      part.hp -= power;
      if (audio) audio.metalHit(0.45, 0.4);
      if (part.hp <= 0 && !part.destroyed) {
        part.destroyed = true;
        destroyedNow = true;
        destroyedCount++;
        if (part.group) detachPart(part, worldPoint, worldNormal, 0.5);
        else unregister(part);
      }
      updatePartProgress(part);
    }

    return {
      part, label: part.label, kind, power,
      impact: worldPoint, normal: worldNormal,
      destroyedNow, damageBefore: before, damageAfter: damageSum,
      damage: damageSum, isBody: part === bodyPart, special: null,
    };
  }

  function findPart(id) {
    return partById[id] || null;
  }

  function synthHit(mesh, point, normal) {
    return {
      object: mesh,
      point: point.clone(),
      face: null,
      worldNormal: normal.clone(),
      distance: 0,
    };
  }

  function applyCrash(power, worldPoint, worldDir) {
    if (!worldPoint || !worldDir) return null;
    const before = damageSum;
    const p = worldPoint.clone();
    const outward = worldDir.clone().multiplyScalar(-1).normalize();
    const bodyHit = synthHit(bodyMesh, p, outward);
    const bodyRes = applyHit(bodyHit, power, worldDir);
    const results = bodyRes ? [bodyRes] : [];
    const local = bodyGroup.worldToLocal(worldPoint.clone());
    const front = local.x < -spec.length * 0.22;
    const rear = local.x > spec.length * 0.22;
    const side = local.z >= 0 ? 'l' : 'r';
    const candidates = [];
    const push = (id) => {
      const part = findPart(id);
      if (part && !part.destroyed && !part.pane?.broken) candidates.push(part);
    };
    if (front) {
      push('bumper:f');
      push(`light:f:${side}`);
      push('grille');
      push('plate:f');
    } else if (rear) {
      push('bumper:r');
      push(`light:r:${side}`);
      push('plate:r');
    }
    if (Math.abs(local.z) > spec.width * 0.18) {
      push(`mirror:${side}`);
      push(`glass:f:${side}`);
      push(`glass:r:${side}`);
    }
    if (local.y < spec.bottomY + 0.45) {
      push(`wheel:${front ? 'f' : 'r'}:${side}`);
    }
    if (front || rear) push(`wheel:${front ? 'f' : 'r'}:${local.z >= 0 ? 'l' : 'r'}`);
    const shuffled = candidates
      .map((part) => ({ part, order: Math.random() }))
      .sort((a, b) => a.order - b.order)
      .map((v) => v.part);
    const count = power > 3.4 ? 3 : power > 1.8 ? 2 : 1;
    for (let i = 0; i < Math.min(count, shuffled.length); i++) {
      const part = shuffled[i];
      const mesh = part.meshes.find((m) => m.visible);
      if (!mesh) continue;
      mesh.updateWorldMatrix(true, false);
      const wp = mesh.getWorldPosition(new THREE.Vector3());
      const res = applyHit(synthHit(mesh, wp, outward), power * 0.58, worldDir);
      if (res) results.push(res);
    }
    return {
      results,
      damageBefore: before,
      damageAfter: damageSum,
      destroyed: results.filter((r) => r.destroyedNow).length,
      isBodyRes: bodyRes,
    };
  }

  /* =====================================================================
     UPDATE / API
     ===================================================================== */
  const steamOrigin = new THREE.Vector3();

  function update(time, dt) {
    const bp = bodyPart.progress;
    const targetDrop = -0.028 * missingWheels.length - (bp > 0.99 ? 0.03 : 0);
    susV += (targetDrop - susY) * 52 * dt;
    susV *= Math.exp(-8.2 * dt);
    susY += susV * dt;
    const missL = missingWheels.filter((wheelPart) => wheelPart.wheelZ > 0).length;
    const missR = missingWheels.filter((wheelPart) => wheelPart.wheelZ < 0).length;
    const missF = missingWheels.filter((wheelPart) => wheelPart.wheelX < 0).length;
    const missB = missingWheels.length - missF;
    const targetTiltX = (missL - missR) * 0.035;
    const targetTiltZ = (missF - missB) * 0.024;
    tiltVX += (targetTiltX - tiltX) * 26 * dt;
    tiltVX *= Math.exp(-7 * dt);
    tiltX += tiltVX * dt;
    tiltVZ += (targetTiltZ - tiltZ) * 26 * dt;
    tiltVZ *= Math.exp(-7 * dt);
    tiltZ += tiltVZ * dt;
    bodyGroup.position.y = susY + motion.heave;
    bodyGroup.rotation.x = tiltX + motion.pitch;
    bodyGroup.rotation.z = tiltZ + motion.roll;
    bodyGroup.scale.y = 1 - bp * 0.018;

    if (bp > 0.32 && fx) {
      steamAccum -= dt;
      if (steamAccum <= 0) {
        steamAccum = lerp(0.52, 0.12, clamp((bp - 0.32) / 0.68));
        steamOrigin.set(-spec.length * 0.4 + Math.random() * 0.6, spec.beltY - 0.02, (Math.random() - 0.5) * width * 0.6);
        const p = bodyGroup.localToWorld(steamOrigin.clone());
        fx.steam(p, 0.5 + Math.random() * 0.6);
      }
    }
    if (bp > 0.44) {
      leakProgress = Math.min(1, leakProgress + dt * 0.07);
      leakMat.opacity = leakProgress * 0.8;
      leakMesh.scale.setScalar(0.55 + leakProgress * 0.7);
    }
    creakTimer -= dt;
    if (creakTimer <= 0) {
      creakTimer = 4 + Math.random() * 8;
      if (audio && damageSum > 10) audio.creak();
    }
    if (damageSum > 90 && antennaPart && !antennaPart.destroyed) {
      antennaPart.hp = 0;
      antennaPart.destroyed = true;
      destroyedCount++;
      const wp = antennaPart.group.getWorldPosition(new THREE.Vector3());
      detachPart(antennaPart, wp, new THREE.Vector3(0, 1, 0), 0.4);
      updatePartProgress(antennaPart);
    }
  }

  function setDriveVisuals(steer, spinDelta) {
    for (const wheel of wheels) {
      if (wheel.part.destroyed) continue;
      wheel.pivot.rotation.y = wheel.front ? steer : 0;
      wheel.spin.rotation.z += spinDelta;
    }
  }

  const CATEGORIES = CAR_CATEGORIES;
  function getCategories() {
    return CATEGORIES.map(([cat, label]) => {
      const ps = parts.filter((p) => p.cat === cat);
      const total = ps.reduce((s, p) => s + p.weight, 0) || 1;
      const cur = ps.reduce((s, p) => s + p.progress * p.weight, 0);
      const progress = clamp(cur / total, 0, 1);
      return { id: cat, label, progress, done: progress > 0.995, weight: total };
    });
  }

  const weightTotal = parts.reduce((s, p) => s + p.weight, 0) || 1;
  for (const p of parts) p.weight = (p.weight / weightTotal) * 100;

  return {
    root, bodyGroup, bodyMesh, parts, hitMeshes, wheels, motion,
    info: {
      id: spec.id, label: spec.label, short: spec.short, kind: 'car', style: spec.style,
      length: spec.length, width, height: spec.height,
      wheelBase: Math.abs(spec.wheel.frontAxle - spec.wheel.rearAxle),
      wheelRadius: spec.wheel.radius,
    },
    physics: {
      maxSpeed: spec.stats.maxSpeed, accel: spec.stats.accel, brake: spec.stats.brake,
      grip: spec.stats.grip, steer: spec.stats.steer, mass: spec.stats.mass,
      gears: spec.stats.gears, final: spec.stats.final,
      wheelBase: Math.abs(spec.wheel.frontAxle - spec.wheel.rearAxle),
      wheelRadius: spec.wheel.radius,
    },
    bodyPart,
    antennaPart,
    update,
    applyHit,
    applyCrash,
    findPart,
    setDriveVisuals,
    getCategories,
    get damage() { return damageSum; },
    get destroyedCount() { return destroyedCount; },
    get wheelCount() { return 4 - missingWheels.length; },
    get steerAngle() { return 0; },
    getFocusPoint: () => root.localToWorld(new THREE.Vector3(-0.15, Math.min(0.85, spec.height * 0.45), 0)),
    bodyToWorld: (x, y, z) => bodyGroup.localToWorld(new THREE.Vector3(x, y, z)),
    dispose() {
      root.parent?.remove(root);
      root.traverse((o) => {
        if (o.geometry) o.geometry.dispose();
      });
    },
  };
}

/* =====================================================================
   MOTORCYCLE BUILDER — custom cruiser / trail bike
   ===================================================================== */
function buildMotorcycle({ fx, audio, quality, spec, root }) {
  const rng = mulberry32(spec.seed || 1);
  const R = (a = 0, b = 1) => a + rng() * (b - a);
  const low = !!quality.lowEffects;
  const trail = spec.style === 'trail';
  const bodyGroup = new THREE.Group();
  root.add(bodyGroup);
  const parts = [];
  const partById = {};
  const hitMeshes = [];
  const wheels = [];
  let damageSum = 0;
  let destroyedCount = 0;
  let steamAccum = 0;
  let leakProgress = 0;
  let susY = 0;
  let susV = 0;
  let tiltX = 0;
  let tiltZ = 0;
  let tiltVX = 0;
  let tiltVZ = 0;
  const missingWheels = [];
  const motion = { roll: 0, pitch: 0, heave: 0, lean: 0 };
  const tmpM3 = new THREE.Matrix3();
  const worldQuatInv = new THREE.Quaternion();

  function addPart(id, label, cat, weight, maxHp) {
    const p = {
      id, label, cat, weight, maxHp, hp: maxHp, progress: 0,
      destroyed: false, meshes: [], kind: id.split(':')[0],
    };
    parts.push(p);
    partById[id] = p;
    return p;
  }
  function register(part, object) {
    object.traverse((o) => {
      if (!o.isMesh || part.meshes.includes(o)) return;
      o.userData.part = part;
      part.meshes.push(o);
      hitMeshes.push(o);
    });
  }
  function unregister(part) {
    for (const m of part.meshes) {
      const i = hitMeshes.indexOf(m);
      if (i >= 0) hitMeshes.splice(i, 1);
    }
  }
  function updatePartProgress(part) {
    const p = part.hp <= 0 ? 1 : clamp(1 - part.hp / part.maxHp, 0, 1);
    const delta = (p - part.progress) * part.weight;
    part.progress = p;
    damageSum = clamp(damageSum + delta, 0, 100);
  }
  function cloneForDebris(source) {
    let target;
    if (source.isMesh) {
      target = new THREE.Mesh(source.geometry, source.material);
      target.castShadow = true;
      target.receiveShadow = true;
    } else if (source.isGroup) {
      target = new THREE.Group();
    } else {
      target = new THREE.Object3D();
    }
    target.name = source.name;
    target.position.copy(source.position);
    target.quaternion.copy(source.quaternion);
    target.scale.copy(source.scale);
    target.visible = source.visible;
    for (const child of source.children) target.add(cloneForDebris(child));
    return target;
  }
  function spawnDebris(object, velocity, spin) {
    if (!fx) return;
    object.updateWorldMatrix(true, true);
    const clone = cloneForDebris(object);
    clone.matrix.copy(object.matrixWorld);
    clone.matrix.decompose(clone.position, clone.quaternion, clone.scale);
    clone.matrixAutoUpdate = true;
    fx.addDebris(clone, velocity, spin);
  }

  const paintMat = new THREE.MeshPhysicalMaterial({
    color: spec.paint, metalness: 0.55, roughness: 0.28,
    clearcoat: 1, clearcoatRoughness: 0.06, envMapIntensity: 1.2,
    vertexColors: true, map: makePaintTexture(spec),
  });
  const chromeMat = new THREE.MeshPhysicalMaterial({ color: 0xd8dcdf, metalness: 1, roughness: 0.14, clearcoat: 0.6, envMapIntensity: 1.5 });
  const darkMetalMat = new THREE.MeshStandardMaterial({ color: 0x27292a, roughness: 0.46, metalness: 0.85 });
  const rubberMat = new THREE.MeshStandardMaterial({ color: 0x0d0d0d, roughness: 0.96, metalness: 0.02 });
  const seatMat = new THREE.MeshStandardMaterial({ color: 0x171412, roughness: 0.85 });
  const engineMat = new THREE.MeshStandardMaterial({ color: 0x9aa0a3, roughness: 0.38, metalness: 0.92 });
  const tint = 0x0b1114;

  /* tank + frame shell, one shared deformable mesh */
  const tankShape = new THREE.Shape();
  const tankPts = trail
    ? [[-0.34, 0.56], [0.02, 0.62], [0.30, 0.70], [0.42, 0.84], [0.30, 0.97], [0.00, 1.02], [-0.24, 0.98], [-0.40, 0.80]]
    : [[-0.38, 0.50], [0.02, 0.56], [0.34, 0.66], [0.46, 0.80], [0.34, 0.91], [0.02, 0.93], [-0.28, 0.88], [-0.42, 0.68]];
  tankShape.moveTo(tankPts[0][0], tankPts[0][1]);
  for (let i = 1; i < tankPts.length; i++) tankShape.lineTo(tankPts[i][0], tankPts[i][1]);
  tankShape.closePath();
  let shellGeo = new THREE.ExtrudeGeometry(tankShape, {
    depth: spec.width * 0.92, bevelEnabled: true, bevelThickness: 0.05,
    bevelSize: 0.05, bevelSegments: low ? 2 : 4, curveSegments: 6, steps: 1,
  });
  shellGeo.translate(0, 0, -spec.width * 0.46);
  {
    const pos = shellGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const z = pos.getZ(i);
      const y = pos.getY(i);
      const k = 1 - 0.34 * smoothstep(0.9, 1.0, y);
      pos.setZ(i, z * k);
    }
  }
  const tess = new TessellateModifier(low ? 0.3 : 0.16, low ? 1 : 2);
  shellGeo = tess.modify(shellGeo);
  shellGeo = toCreasedNormals(shellGeo, 0.6);
  {
    const count = shellGeo.attributes.position.count;
    shellGeo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(count * 3).fill(1), 3));
    shellGeo.setAttribute('uv2', shellGeo.attributes.uv.clone());
  }
  const shellMesh = new THREE.Mesh(shellGeo, paintMat);
  shellMesh.castShadow = true;
  shellMesh.receiveShadow = true;
  shellMesh.frustumCulled = false;
  bodyGroup.add(shellMesh);
  const bodyPart = addPart('body:frame', 'Quadro / tanque', 'lataria', 36, low ? 150 : 190);
  register(bodyPart, shellMesh);

  /* frame tubes, engine, swingarm */
  const frame = new THREE.Group();
  bodyGroup.add(frame);
  const tube = (x1, y1, x2, y2, r = 0.033, mat = darkMetalMat) => {
    const len = Math.hypot(x2 - x1, y2 - y1);
    const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 8), mat);
    m.position.set((x1 + x2) / 2, (y1 + y2) / 2, 0);
    m.rotation.z = Math.atan2(x2 - x1, y2 - y1);
    frame.add(m);
    return m;
  };
  tube(-0.52, 0.88, -0.62, 0.46);
  tube(0.54, 0.5, 0.62, 0.9);
  tube(-0.56, 0.44, 0.58, 0.44, 0.04);
  tube(0.58, 0.46, 0.72, 0.72, 0.028);
  const engine = new THREE.Mesh(new RoundedBoxGeometry(trail ? 0.3 : 0.44, 0.32, spec.width * 0.62, 3, 0.05), engineMat);
  engine.position.set(-0.08, 0.44, 0);
  bodyGroup.add(engine);
  for (let i = 0; i < 4; i++) {
    const fin = new THREE.Mesh(new THREE.BoxGeometry(trail ? 0.24 : 0.34, 0.012, spec.width * 0.68), chromeMat);
    fin.position.set(-0.08, 0.34 + i * 0.052, 0);
    bodyGroup.add(fin);
  }
  const enginePart = addPart('engine', 'Motor', 'motor', 6, 2.1);
  enginePart.group = engine;
  register(enginePart, engine);

  /* exhaust pipes */
  const exhaustGroup = new THREE.Group();
  bodyGroup.add(exhaustGroup);
  const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.038, 0.9, 10), chromeMat);
  pipe.rotation.z = Math.PI / 2;
  pipe.position.set(0.2, 0.30, spec.width * 0.3);
  exhaustGroup.add(pipe);
  const tip = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.042, 0.24, 10), chromeMat);
  tip.rotation.z = Math.PI / 2;
  tip.position.set(0.66, 0.34, spec.width * 0.3);
  exhaustGroup.add(tip);
  if (!trail) {
    const pipe2 = pipe.clone();
    pipe2.position.z = -spec.width * 0.3;
    const tip2 = tip.clone();
    tip2.position.z = -spec.width * 0.3;
    exhaustGroup.add(pipe2, tip2);
  }
  // header
  const header = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.03, 0.5, 8), darkMetalMat);
  header.rotation.z = 0.85;
  header.position.set(-0.2, 0.32, 0);
  exhaustGroup.add(header);
  const exhaustPart = addPart('exhaust', 'Escapamento', 'detalhes', 2, 0.95);
  exhaustPart.group = exhaustGroup;
  register(exhaustPart, exhaustGroup);

  /* seat */
  const seat = new THREE.Mesh(new RoundedBoxGeometry(0.52, 0.1, spec.width * 0.5, 3, 0.035), seatMat);
  seat.position.set(0.34, 0.9, 0);
  seat.rotation.z = -0.06;
  bodyGroup.add(seat);

  /* forks + handlebar */
  const handleGroup = new THREE.Group();
  bodyGroup.add(handleGroup);
  for (const zs of [-1, 1]) {
    const fork = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.032, 0.72, 8), chromeMat);
    fork.position.set(-0.68, 0.7, zs * 0.075);
    fork.rotation.z = -0.42;
    handleGroup.add(fork);
  }
  const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, spec.width + 0.12, 8), chromeMat);
  bar.rotation.x = Math.PI / 2;
  bar.position.set(-0.47, 1.02, 0);
  handleGroup.add(bar);
  const gripL = bar.clone(); gripL.scale.setScalar(0.985);
  for (const zs of [-1, 1]) {
    const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.12, 8), rubberMat);
    grip.rotation.x = Math.PI / 2;
    grip.position.set(-0.47, 1.02, zs * (spec.width * 0.5 + 0.05));
    handleGroup.add(grip);
  }
  const headlightGroup = new THREE.Group();
  const bucket = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.09, 0.12, 14), chromeMat);
  bucket.rotation.z = Math.PI / 2;
  headlightGroup.add(bucket);
  const lensMat = new THREE.MeshPhysicalMaterial({
    color: 0xe8f1f3, metalness: 0.1, roughness: 0.05, transparent: true,
    opacity: 0.55, envMapIntensity: 2, emissive: 0xfff0cd, emissiveIntensity: 0.25,
    clearcoat: 1,
  });
  const lens = new THREE.Mesh(new THREE.CircleGeometry(0.085, 18), lensMat);
  lens.rotation.y = -Math.PI / 2;
  lens.position.x = -0.13;
  headlightGroup.add(lens);
  headlightGroup.position.set(-0.74, 0.86, 0);
  bodyGroup.add(headlightGroup);
  const headPart = addPart('light:f', 'Farol', 'luzes', 2.2, 0.9);
  headPart.lens = lens;
  headPart.glassMat = lensMat;
  headPart.lightGroup = headlightGroup;
  register(headPart, lens);

  /* tail light */
  const tailGroup = new THREE.Group();
  const tailLensMat = new THREE.MeshPhysicalMaterial({
    color: 0x9c1010, metalness: 0.1, roughness: 0.08, transparent: true,
    opacity: 0.8, emissive: 0x3a0000, emissiveIntensity: 0.6,
  });
  const tailLens = new THREE.Mesh(new RoundedBoxGeometry(0.07, 0.06, 0.14, 2, 0.02), tailLensMat);
  tailGroup.add(tailLens);
  tailGroup.position.set(0.78, 0.88, 0);
  bodyGroup.add(tailGroup);
  const tailPart = addPart('light:r', 'Lanterna', 'luzes', 1.4, 0.7);
  tailPart.lens = tailLens;
  tailPart.glassMat = tailLensMat;
  tailPart.lightGroup = tailGroup;
  register(tailPart, tailLens);

  /* fenders */
  for (const front of [true, false]) {
    const x = front ? spec.wheel.frontAxle : spec.wheel.rearAxle;
    const fender = new THREE.Mesh(new THREE.TorusGeometry(spec.wheel.radius * 1.06, 0.045, 6, 20, Math.PI * 0.9), paintMat);
    fender.rotation.set(0, 0, front ? -Math.PI * 0.18 : Math.PI * 0.62);
    fender.position.set(x, spec.wheel.radius + 0.02, 0);
    fender.scale.z = 1.7;
    bodyGroup.add(fender);
  }

  /* wheels */
  for (const front of [true, false]) {
    const w = spec.wheel;
    const x = front ? w.frontAxle : w.rearAxle;
    const pivot = new THREE.Group();
    pivot.position.set(x, w.radius, 0);
    const spin = new THREE.Group();
    pivot.add(spin);
    const tire = new THREE.Mesh(new THREE.TorusGeometry(w.radius * 0.78, w.radius * 0.25, 10, low ? 18 : 30), rubberMat);
    tire.rotation.y = Math.PI / 2;
    tire.castShadow = true;
    spin.add(tire);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(w.radius * 0.62, 0.022, 6, low ? 16 : 26), chromeMat);
    rim.rotation.y = Math.PI / 2;
    spin.add(rim);
    for (let i = 0; i < w.spokes; i++) {
      const a = (i / w.spokes) * Math.PI * 2;
      const spoke = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, w.radius * 1.2, 5), chromeMat);
      spoke.position.set(0, Math.cos(a) * w.radius * 0.3, Math.sin(a) * w.radius * 0.3);
      spoke.rotation.x = -a + Math.PI / 2;
      spin.add(spoke);
    }
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.1, 10), darkMetalMat);
    hub.rotation.z = Math.PI / 2;
    spin.add(hub);
    const disc = new THREE.Mesh(new THREE.TorusGeometry(w.radius * 0.5, 0.016, 5, 18), darkMetalMat);
    disc.rotation.y = Math.PI / 2;
    disc.position.x = 0.02;
    spin.add(disc);
    root.add(pivot);
    const part = addPart(`wheel:${front ? 'f' : 'r'}`, 'Roda', 'rodas', 9, 1.5);
    part.group = pivot;
    part.wheelX = x;
    part.wheelZ = 1;
    part.spinGroup = spin;
    register(part, pivot);
    wheels.push({ pivot, spin, front, part });
  }

  /* oil leak */
  const leakMat = new THREE.MeshStandardMaterial({
    map: makeOilTexture(), transparent: true, roughness: 0.25, metalness: 0.55,
    opacity: 0, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3,
  });
  const leakMesh = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 0.8), leakMat);
  leakMesh.rotation.x = -Math.PI / 2;
  leakMesh.position.set(0, 0.002, 0);
  leakMesh.renderOrder = 2;
  root.add(leakMesh);

  const scratchMats = [];
  for (let i = 0; i < 3; i++) scratchMats.push(makeScratchMaterial(i + 31 + spec.seed));
  const holeMats = [makeHoleMaterial(spec.seed + 9)];
  const decals = [];
  function addDentDecal(localPoint, localNormal, size, heavy) {
    const pool = heavy ? holeMats : scratchMats;
    const mat = pool[Math.floor(Math.random() * pool.length)];
    const m = new THREE.Mesh(new THREE.PlaneGeometry(size, size * (0.7 + Math.random() * 0.5)), mat);
    m.position.copy(localPoint).addScaledVector(localNormal, 0.006);
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), localNormal.clone().normalize());
    m.quaternion.copy(q);
    m.renderOrder = 2;
    bodyGroup.add(m);
    decals.push(m);
    while (decals.length > 18) {
      const old = decals.shift();
      old.geometry.dispose();
      bodyGroup.remove(old);
    }
  }

  const tmpV2 = new THREE.Vector3();
  function normalWorld(hit) {
    if (hit.worldNormal) return hit.worldNormal.clone().normalize();
    if (hit.face) {
      return hit.face.normal.clone().applyMatrix3(tmpM3.getNormalMatrix(hit.object.matrixWorld)).normalize();
    }
    return new THREE.Vector3(0, 1, 0);
  }

  function detachPart(part, worldPoint, normal, power, extraVel = null) {
    if (!part.group || part.destroyed) return;
    const dir = worldPoint.clone().sub(root.position).setY(0);
    if (dir.lengthSq() < 0.001) dir.set(0, 0, 1);
    dir.normalize();
    const vel = dir.multiplyScalar(0.6 + power * 0.8)
      .add(new THREE.Vector3((Math.random() - 0.5) * 1.4, 1.5 + Math.random() * 1.6, (Math.random() - 0.5) * 1.4));
    if (extraVel) vel.add(extraVel);
    const spin = new THREE.Vector3((Math.random() - 0.5) * 10, (Math.random() - 0.5) * 10, (Math.random() - 0.5) * 10);
    spawnDebris(part.group, vel, spin);
    part.group.visible = false;
    unregister(part);
    if (audio) audio.partClang(0.5 + power * 0.4);
    if (fx) {
      fx.sparks(worldPoint, normal || new THREE.Vector3(0, 1, 0), 6, 0.6);
      fx.dust(worldPoint, 0.6, 4);
    }
  }

  function applyBodyHit(worldPoint, worldNormal, worldRayDir, power) {
    bodyGroup.updateWorldMatrix(true, false);
    const localPoint = bodyGroup.worldToLocal(worldPoint.clone());
    const qInv = bodyGroup.getWorldQuaternion(worldQuatInv).invert();
    const normalLocal = worldNormal.clone().applyQuaternion(qInv).normalize();
    const rayLocal = worldRayDir.clone().applyQuaternion(qInv).normalize();
    const dentDir = normalLocal.clone().multiplyScalar(-0.6).add(rayLocal.clone().multiplyScalar(0.5)).normalize();
    const radius = 0.22 + power * 0.1;
    const depth = 0.04 + power * 0.05;
    const rimR = radius * 1.55;
    const geo = shellMesh.geometry;
    const pos = geo.attributes.position;
    const col = geo.attributes.color;
    const pa = pos.array;
    const ca = col.array;
    const nr = rimR * rimR;
    let touched = 0;
    for (let i = 0; i < pos.count; i++) {
      const ix = i * 3;
      const dx = pa[ix] - localPoint.x;
      const dy = pa[ix + 1] - localPoint.y;
      const dz = pa[ix + 2] - localPoint.z;
      const d2 = dx * dx + dy * dy + dz * dz;
      if (d2 > nr) continue;
      const d = Math.sqrt(d2);
      if (d < radius) {
        const f = Math.pow(1 - d / radius, 1.7);
        pa[ix] += dentDir.x * depth * f;
        pa[ix + 1] += dentDir.y * depth * f;
        pa[ix + 2] += dentDir.z * depth * f;
        const k = 1 - f * 0.34;
        ca[ix] *= k; ca[ix + 1] *= k * 0.99; ca[ix + 2] *= k * 0.97;
        touched++;
      }
    }
    pos.needsUpdate = true;
    col.needsUpdate = true;
    toCreasedNormals(geo, 0.6);
    geo.attributes.normal.needsUpdate = true;
    if (touched > 0) {
      addDentDecal(localPoint, normalLocal, 0.16 + power * 0.12 + Math.random() * 0.1, power > 1.1);
    }
  }

  function applyHit(hit, power, rayDir) {
    const part = hit.object?.userData?.part;
    if (!part) return null;
    const worldPoint = hit.point.clone();
    const worldNormal = normalWorld(hit);
    const before = damageSum;
    let destroyedNow = false;
    const kind = part.kind;
    if (part === bodyPart) {
      applyBodyHit(worldPoint, worldNormal, rayDir, power);
      if (part.hp > 0) part.hp = Math.max(0, part.hp - power * 16);
      if (part.hp <= 0 && !part.destroyed) {
        part.destroyed = true; destroyedCount++; destroyedNow = true;
        if (audio) audio.crash();
        if (fx) { fx.dust(worldPoint, 1.3, 9); fx.sparks(worldPoint, worldNormal, 16, 1); }
      }
      if (audio) audio.metalHit(power, 1);
      if (fx) {
        fx.sparks(worldPoint, worldNormal, 6 + Math.round(power * 9), 0.6 + power * 0.4);
        fx.chips(worldPoint, worldNormal, 6 + Math.round(power * 6), new THREE.Color(spec.paint).getHex());
        fx.dust(worldPoint, 0.2 + power * 0.16, 3);
      }
      susV -= 0.45 * power;
      tiltVX += (Math.random() - 0.5) * power * 0.5;
      updatePartProgress(part);
    } else if (kind === 'wheel') {
      if (!part.destroyed) {
        part.hp = Math.max(0, part.hp - power);
        if (fx) fx.sparks(worldPoint, worldNormal, 7, 0.5);
        if (part.hp <= 0) {
          part.destroyed = true; destroyedNow = true;
          destroyedCount++;
          detachPart(part, worldPoint, worldNormal, 1);
          missingWheels.push(part);
          if (audio) audio.wheelOff();
        }
        updatePartProgress(part);
      }
    } else if (kind === 'light') {
      part.hp -= power;
      if (audio) audio.glassCrack(0.6 * power);
      if (part.hp <= 0 && !part.destroyed) {
        part.destroyed = true; destroyedNow = true; destroyedCount++;
        part.lens.visible = false;
        unregister(part);
        if (fx) {
          const wp = part.lens.getWorldPosition(new THREE.Vector3());
          fx.glassShatter(wp, part.lens.getWorldQuaternion(new THREE.Quaternion()), 0.26, 0.2, 0xe9f1f2, 14);
        }
        if (audio) audio.glassShatter(0.5);
        part.lightGroup.traverse((o) => {
          if (o.isMesh && o !== part.lens) {
            o.material = o.material.clone();
            if (o.material.emissive) o.material.emissiveIntensity = 0;
            o.material.color?.multiplyScalar(0.4);
          }
        });
      }
      updatePartProgress(part);
    } else {
      part.hp -= power;
      if (audio) audio.metalHit(0.5, 0.4);
      if (part.hp <= 0 && !part.destroyed) {
        part.destroyed = true; destroyedNow = true; destroyedCount++;
        detachPart(part, worldPoint, worldNormal, 0.6);
      }
      updatePartProgress(part);
    }
    return {
      part, label: part.label, kind, power,
      impact: worldPoint, normal: worldNormal,
      destroyedNow, damageBefore: before, damageAfter: damageSum,
      damage: damageSum, isBody: part === bodyPart, special: null,
    };
  }

  function findPart(id) { return partById[id] || null; }
  function synthHit(mesh, point, normal) {
    return { object: mesh, point: point.clone(), face: null, worldNormal: normal.clone(), distance: 0 };
  }

  function applyCrash(power, worldPoint, worldDir) {
    if (!worldPoint || !worldDir) return null;
    const before = damageSum;
    const p = worldPoint.clone();
    const outward = worldDir.clone().multiplyScalar(-1).normalize();
    const bodyRes = applyHit(synthHit(shellMesh, p, outward), power, worldDir);
    const results = bodyRes ? [bodyRes] : [];
    const local = bodyGroup.worldToLocal(worldPoint.clone());
    const front = local.x < -0.2;
    const candidates = [];
    const push = (id) => {
      const part = findPart(id);
      if (part && !part.destroyed) candidates.push(part);
    };
    if (front) { push('light:f'); push('exhaust'); }
    else push('light:r');
    push(`wheel:${front ? 'f' : 'r'}`);
    push('engine');
    for (let i = 0; i < Math.min(power > 2.4 ? 2 : 1, candidates.length); i++) {
      const part = candidates[i];
      const mesh = part.meshes.find((m) => m.visible);
      if (!mesh) continue;
      mesh.updateWorldMatrix(true, false);
      const wp = mesh.getWorldPosition(new THREE.Vector3());
      const res = applyHit(synthHit(mesh, wp, outward), power * 0.6, worldDir);
      if (res) results.push(res);
    }
    return {
      results, damageBefore: before, damageAfter: damageSum,
      destroyed: results.filter((r) => r.destroyedNow).length, isBodyRes: bodyRes,
    };
  }

  function update(time, dt) {
    const bp = bodyPart.progress;
    const targetDrop = -0.03 * missingWheels.length;
    susV += (targetDrop - susY) * 46 * dt;
    susV *= Math.exp(-8 * dt);
    susY += susV * dt;
    const targetTiltX = missingWheels.length ? (missingWheels[0].wheelX < 0 ? 0.09 : -0.09) : 0;
    tiltVX += (targetTiltX - tiltX) * 24 * dt;
    tiltVX *= Math.exp(-7 * dt);
    tiltX += tiltVX * dt;
    const missL = missingWheels.filter((w) => w.wheelZ > 0).length;
    const targetTiltZ = 0;
    tiltVZ += (targetTiltZ - tiltZ) * 24 * dt;
    tiltVZ *= Math.exp(-7 * dt);
    tiltZ += tiltVZ * dt;
    bodyGroup.position.y = susY + motion.heave;
    bodyGroup.rotation.x = tiltX + motion.pitch;
    bodyGroup.rotation.z = tiltZ + motion.roll;
    bodyGroup.scale.y = 1 - bp * 0.02;
    if (bp > 0.3 && fx) {
      steamAccum -= dt;
      if (steamAccum <= 0) {
        steamAccum = lerp(0.5, 0.13, clamp((bp - 0.3) / 0.7));
        const p = bodyGroup.localToWorld(new THREE.Vector3(-0.05 + Math.random() * 0.3, 0.65, (Math.random() - 0.5) * 0.3));
        fx.steam(p, 0.45 + Math.random() * 0.5);
      }
    }
    if (bp > 0.46) {
      leakProgress = Math.min(1, leakProgress + dt * 0.08);
      leakMat.opacity = leakProgress * 0.8;
      leakMesh.scale.setScalar(0.6 + leakProgress * 0.8);
    }
  }

  function setDriveVisuals(steer, spinDelta) {
    for (const wheel of wheels) {
      if (wheel.part.destroyed) continue;
      wheel.pivot.rotation.y = wheel.front ? steer * 0.8 : 0;
      wheel.spin.rotation.x += spinDelta;
    }
  }

  function getCategories() {
    return BIKE_CATEGORIES.map(([cat, label]) => {
      const ps = parts.filter((p) => p.cat === cat);
      const total = ps.reduce((s, p) => s + p.weight, 0) || 1;
      const cur = ps.reduce((s, p) => s + p.progress * p.weight, 0);
      const progress = clamp(cur / total, 0, 1);
      return { id: cat, label, progress, done: progress > 0.995, weight: total };
    });
  }

  const weightTotal = parts.reduce((s, p) => s + p.weight, 0) || 1;
  for (const p of parts) p.weight = (p.weight / weightTotal) * 100;

  return {
    root, bodyGroup, bodyMesh: shellMesh, parts, hitMeshes, wheels, motion,
    info: {
      id: spec.id, label: spec.label, short: spec.short, kind: 'motorcycle', style: spec.style,
      length: spec.length, width: spec.width, height: spec.height,
      wheelBase: Math.abs(spec.wheel.frontAxle - spec.wheel.rearAxle),
      wheelRadius: spec.wheel.radius,
    },
    physics: {
      maxSpeed: spec.stats.maxSpeed, accel: spec.stats.accel, brake: spec.stats.brake,
      grip: spec.stats.grip, steer: spec.stats.steer, mass: spec.stats.mass,
      gears: spec.stats.gears, final: spec.stats.final,
      wheelBase: Math.abs(spec.wheel.frontAxle - spec.wheel.rearAxle),
      wheelRadius: spec.wheel.radius,
    },
    bodyPart,
    antennaPart: null,
    update,
    applyHit,
    applyCrash,
    findPart,
    setDriveVisuals,
    getCategories,
    get damage() { return damageSum; },
    get destroyedCount() { return destroyedCount; },
    get wheelCount() { return 2 - missingWheels.length; },
    getFocusPoint: () => root.localToWorld(new THREE.Vector3(0, spec.height * 0.55, 0)),
    bodyToWorld: (x, y, z) => bodyGroup.localToWorld(new THREE.Vector3(x, y, z)),
    dispose() {
      root.parent?.remove(root);
      root.traverse((o) => {
        if (o.geometry) o.geometry.dispose();
      });
    },
  };
}

/* =====================================================================
   PROCEDURAL TEXTURES / HELPERS
   ===================================================================== */
function makePaintTexture(spec) {
  const size = 256;
  const c = makeCanvas(size, size);
  const ctx = c.getContext('2d');
  const col = new THREE.Color(spec.paint);
  ctx.fillStyle = `#${col.getHexString()}`;
  ctx.fillRect(0, 0, size, size);
  const noise = makeNoise2D(spec.seed + 17);
  const img = ctx.getImageData(0, 0, size, size);
  const d = img.data;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const i = (y * size + x) * 4;
      const n = noise.fbm(x / size * 7, y / size * 7, 3, 2, 0.5);
      const dust = Math.max(0, noise.fbm(x / size * 2.2 + 4, y / size * 2.2, 2, 2, 0.6) - 0.56) * 1.5;
      const k = 0.94 + n * 0.08;
      d[i] = clamp(d[i] * k + dust * 32, 0, 255);
      d[i + 1] = clamp(d[i + 1] * k + dust * 27, 0, 255);
      d[i + 2] = clamp(d[i + 2] * k + dust * 22, 0, 255);
    }
  }
  ctx.putImageData(img, 0, 0);
  // faint clear-coat scratches
  ctx.globalAlpha = 0.1;
  ctx.strokeStyle = '#ffffff';
  for (let i = 0; i < 90; i++) {
    const x = spec.seed % 37 + i * 2.7;
    ctx.beginPath();
    ctx.moveTo(x % size, (i * 31) % size);
    ctx.lineTo((x + 30) % size, (i * 31 + 6) % size);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  return textureFromCanvas(c, { repeat: false });
}

function paintGlassBase(ctx, w, h, tint) {
  const col = new THREE.Color(tint);
  const g = ctx.createLinearGradient(0, 0, w, h);
  g.addColorStop(0, `#${col.clone().multiplyScalar(1.7).getHexString()}`);
  g.addColorStop(0.42, `#${col.clone().multiplyScalar(1.1).getHexString()}`);
  g.addColorStop(1, `#${col.clone().multiplyScalar(2.3).getHexString()}`);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  // reflection streaks
  ctx.globalAlpha = 0.16;
  ctx.fillStyle = '#dcecf4';
  ctx.beginPath();
  ctx.moveTo(w * 0.08, 0);
  ctx.lineTo(w * 0.34, 0);
  ctx.lineTo(w * 0.15, h);
  ctx.lineTo(w * 0.0, h);
  ctx.closePath();
  ctx.fill();
  ctx.globalAlpha = 0.08;
  ctx.beginPath();
  ctx.moveTo(w * 0.55, 0);
  ctx.lineTo(w * 0.72, 0);
  ctx.lineTo(w * 0.5, h);
  ctx.lineTo(w * 0.4, h);
  ctx.closePath();
  ctx.fill();
  ctx.globalAlpha = 1;
  // built-in frame dirt
  const grd = ctx.createLinearGradient(0, h, 0, h * 0.6);
  grd.addColorStop(0, 'rgba(12,10,8,0.5)');
  grd.addColorStop(1, 'rgba(12,10,8,0)');
  ctx.fillStyle = grd;
  ctx.fillRect(0, h * 0.6, w, h * 0.4);
}

function drawCrackWeb(ctx, w, h, cx, cy, power, rings = 2) {
  ctx.save();
  ctx.lineCap = 'round';
  for (let i = 0; i < 10 + Math.floor(power * 8); i++) {
    const a = Math.random() * Math.PI * 2;
    const len = (0.12 + Math.random() * 0.2) * Math.min(w, h) * power;
    ctx.strokeStyle = `rgba(228,242,248,${0.28 + Math.random() * 0.4})`;
    ctx.lineWidth = 0.7 + Math.random() * 1.1;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    let x = cx;
    let y = cy;
    for (let s = 1; s <= 4; s++) {
      x = cx + Math.cos(a) * (len * s) / 4 + (Math.random() - 0.5) * len * 0.22;
      y = cy + Math.sin(a) * (len * s) / 4 + (Math.random() - 0.5) * len * 0.22;
      ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  for (let r = 1; r <= rings; r++) {
    const rad = (0.04 + r * 0.055) * Math.min(w, h) * power;
    ctx.strokeStyle = `rgba(225,240,247,${0.34 - r * 0.07})`;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let i = 0; i <= 26; i++) {
      const a = (i / 26) * Math.PI * 2;
      const rr = rad * (0.85 + Math.random() * 0.3);
      const x = cx + Math.cos(a) * rr;
      const y = cy + Math.sin(a) * rr;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  ctx.restore();
}

function makeOilTexture() {
  const s = 256;
  const c = makeCanvas(s, s);
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, s, s);
  for (let i = 0; i < 9; i++) {
    const x = s * (0.3 + Math.random() * 0.4);
    const y = s * (0.3 + Math.random() * 0.4);
    const r = s * (0.14 + Math.random() * 0.24);
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, 'rgba(8,7,6,0.92)');
    g.addColorStop(0.62, 'rgba(18,15,12,0.76)');
    g.addColorStop(1, 'rgba(20,17,14,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(x, y, r, r * 0.72, Math.random() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalCompositeOperation = 'source-atop';
  for (let i = 0; i < 16; i++) {
    ctx.strokeStyle = `rgba(140,150,150,${0.05 + Math.random() * 0.08})`;
    ctx.lineWidth = 1 + Math.random() * 2;
    ctx.beginPath();
    ctx.moveTo(Math.random() * s, Math.random() * s);
    ctx.bezierCurveTo(Math.random() * s, Math.random() * s, Math.random() * s, Math.random() * s, Math.random() * s, Math.random() * s);
    ctx.stroke();
  }
  return textureFromCanvas(c, { wrap: THREE.ClampToEdgeWrapping });
}

function makeScratchMaterial(seed) {
  const s = 256;
  const c = makeCanvas(s, s);
  const ctx = c.getContext('2d');
  const rng = mulberry32(seed);
  ctx.clearRect(0, 0, s, s);
  ctx.lineCap = 'round';
  for (let i = 0; i < 26; i++) {
    const x = s * 0.2 + rng() * s * 0.6;
    const y = s * 0.2 + rng() * s * 0.6;
    const a = rng() * Math.PI * 2;
    const len = s * (0.08 + rng() * 0.28);
    ctx.strokeStyle = rng() > 0.45
      ? `rgba(212,214,210,${0.1 + rng() * 0.25})`
      : `rgba(20,17,14,${0.2 + rng() * 0.35})`;
    ctx.lineWidth = 0.6 + rng() * 1.8;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.cos(a) * len, y + Math.sin(a) * len * 0.5);
    ctx.stroke();
  }
  const img = ctx.getImageData(0, 0, s, s);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    if (d[i + 3] > 0 && rng() < 0.5) d[i + 3] *= 0.7;
  }
  ctx.putImageData(img, 0, 0);
  const tex = textureFromCanvas(c, { wrap: THREE.ClampToEdgeWrapping });
  return new THREE.MeshStandardMaterial({
    map: tex, transparent: true, depthWrite: false, roughness: 0.72, metalness: 0.4,
    side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2,
  });
}

function makeHoleMaterial(seed) {
  const s = 256;
  const c = makeCanvas(s, s);
  const ctx = c.getContext('2d');
  const rng = mulberry32(seed);
  ctx.clearRect(0, 0, s, s);
  const cx = s * 0.5;
  const cy = s * 0.5;
  ctx.strokeStyle = 'rgba(180,180,174,0.55)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  for (let i = 0; i <= 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    const r = s * (0.2 + rng() * 0.1);
    const x = cx + Math.cos(a) * r;
    const y = cy + Math.sin(a) * r * 0.8;
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.stroke();
  for (let i = 0; i < 20; i++) {
    const a = rng() * Math.PI * 2;
    const r = s * (0.02 + rng() * 0.14);
    ctx.fillStyle = `rgba(12,10,8,${0.5 + rng() * 0.45})`;
    ctx.beginPath();
    ctx.arc(cx + Math.cos(a) * r, cy + Math.sin(a) * r * 0.8, s * (0.008 + rng() * 0.03), 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = textureFromCanvas(c, { wrap: THREE.ClampToEdgeWrapping });
  return new THREE.MeshStandardMaterial({
    map: tex, transparent: true, depthWrite: false, roughness: 0.85, metalness: 0.32,
    side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2,
  });
}
