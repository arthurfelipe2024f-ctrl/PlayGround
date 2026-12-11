import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { TessellateModifier } from 'three/addons/modifiers/TessellateModifier.js';
import { toCreasedNormals } from 'three/addons/utils/BufferGeometryUtils.js';
import {
  clamp, smoothstep, lerp, makeCanvas, textureFromCanvas, makeNoise2D,
  makePlateTexture, mulberry32,
} from './util.js';

/* =====================================================================
   CAR — procedural 90s sedan with real-time panel deformation
   ===================================================================== */
export function createCar({ scene, fx, audio, quality = {} }) {
  const root = new THREE.Group();
  root.position.set(0, 0.135, 0);
  root.rotation.y = -0.34;
  scene.add(root);

  const rng = mulberry32(4781);
  const R = (a = 0, b = 1) => a + rng() * (b - a);

  const bodyGroup = new THREE.Group();
  root.add(bodyGroup);

  const hitMeshes = [];
  const parts = [];
  const partById = {};
  let damageSum = 0;
  let destroyedCount = 0;
  let steamTimer = 0;
  let leakMesh = null;
  let leakProgress = 0;
  let lastHitPart = null;

  const worldQuatInv = new THREE.Quaternion();
  const tmpV = new THREE.Vector3();
  const tmpV2 = new THREE.Vector3();

  /* ---------------- paint material ---------------- */
  const paintNoise = makeNoise2D(51);
  const paintCanvas = makeCanvas(256, 256);
  {
    const ctx = paintCanvas.getContext('2d');
    const img = ctx.createImageData(256, 256);
    const d = img.data;
    for (let y = 0; y < 256; y++) {
      for (let x = 0; x < 256; x++) {
        const n = paintNoise.fbm((x / 256) * 5, (y / 256) * 5, 2, 2, 0.5);
        const v = 236 + n * 18;
        const i = (y * 256 + x) * 4;
        d[i] = v; d[i + 1] = v; d[i + 2] = v; d[i + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    const r2 = mulberry32(77);
    for (let i = 0; i < 60; i++) {
      ctx.fillStyle = `rgba(150,138,118,${r2() * 0.06})`;
      ctx.fillRect(r2() * 256, 160 + r2() * 96, r2() * 60 + 8, r2() * 2 + 1);
    }
  }
  const paintMap = textureFromCanvas(paintCanvas, { repeatX: 2, repeatY: 2, anisotropy: 4 });

  const paintMat = new THREE.MeshPhysicalMaterial({
    color: 0x17314c,
    map: paintMap,
    metalness: 0.62,
    roughness: 0.3,
    clearcoat: 1.0,
    clearcoatRoughness: 0.055,
    envMapIntensity: 1.1,
    vertexColors: true,
  });
  const paintMatPlain = paintMat.clone();
  paintMatPlain.vertexColors = false;
  paintMatPlain.map = paintMap;

  const trimMat = new THREE.MeshStandardMaterial({ color: 0x0d0e0f, roughness: 0.62, metalness: 0.25 });
  const rubberMat = new THREE.MeshStandardMaterial({ color: 0x101010, roughness: 0.93, metalness: 0.04 });
  const chromeMat = new THREE.MeshPhysicalMaterial({
    color: 0xd7dadd, metalness: 1.0, roughness: 0.17, clearcoat: 0.6, envMapIntensity: 1.35,
  });
  const darkMetalMat = new THREE.MeshStandardMaterial({ color: 0x2a2b2b, roughness: 0.48, metalness: 0.85, envMapIntensity: 0.8 });
  const wellMat = new THREE.MeshStandardMaterial({ color: 0x0b0b0b, roughness: 0.95, metalness: 0.1 });
  const interiorMat = new THREE.MeshStandardMaterial({ color: 0x1b1917, roughness: 0.88, metalness: 0.02 });
  const seatMat = new THREE.MeshStandardMaterial({ color: 0x2c2620, roughness: 0.75, metalness: 0.03 });
  const amberMat = new THREE.MeshStandardMaterial({
    color: 0x8a4a08, roughness: 0.2, metalness: 0.3, emissive: 0x3a1d00, emissiveIntensity: 0.6,
  });

  /* ---------------- shared small geometries ---------------- */
  const boltGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.012, 6);
  const stemGeo = new THREE.CylinderGeometry(0.008, 0.01, 0.1, 5);

  /* ---------------- helpers ---------------- */
  function addPart(id, label, cat, weight, maxHp) {
    const p = {
      id, label, cat, weight, maxHp, hp: maxHp, progress: 0,
      destroyed: false, meshes: [], kind: id.split(':')[0],
    };
    parts.push(p);
    partById[id] = p;
    return p;
  }

  function register(part, object, recursive = true) {
    object.traverse((o) => {
      if (o.isMesh) {
        o.userData.part = part;
        part.meshes.push(o);
        hitMeshes.push(o);
      }
    });
    if (object.isMesh) {
      object.userData.part = part;
      if (!part.meshes.includes(object)) {
        part.meshes.push(object);
        hitMeshes.push(object);
      }
    }
    void recursive;
  }

  function updatePartProgress(part) {
    const p = part.hp <= 0 ? 1 : clamp(1 - part.hp / part.maxHp, 0, 1);
    const delta = (p - part.progress) * part.weight;
    part.progress = p;
    damageSum = clamp(damageSum + delta, 0, 100);
  }

  function removeMesh(mesh) {
    if (mesh.parent) mesh.parent.remove(mesh);
  }

  // Object3D.clone() serializes userData as JSON, and our meshes point back at
  // their part (which points at the meshes again). Build the debris copy by
  // hand so the circular reference never reaches JSON.stringify.
  function cloneForDebris(source) {
    let target;
    if (source.isMesh) {
      target = new THREE.Mesh(source.geometry, source.material);
      target.castShadow = true;
      target.receiveShadow = true;
    } else if (source.isLine) {
      target = new THREE.Line(source.geometry, source.material);
    } else if (source.isPoints) {
      target = new THREE.Points(source.geometry, source.material);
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
    target.renderOrder = source.renderOrder;
    // Intentionally omit userData: it contains cycles and is not needed once
    // the part has become physics debris.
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

  /* =====================================================================
     BODY SHELL — extruded side profile with wheel arches + tessellation
     ===================================================================== */
  const shape = new THREE.Shape();
  const P = (x, y) => shape.lineTo(x, y);
  shape.moveTo(-2.26, 0.3);
  // bottom, front wheel arch -> rear wheel arch
  const arch = (cx, cy, r, steps = 14) => {
    for (let i = 1; i <= steps; i++) {
      const a = Math.PI - (i / steps) * Math.PI;
      shape.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
    }
  };
  shape.lineTo(-1.87, 0.3);
  arch(-1.43, 0.3, 0.45);
  shape.lineTo(1.02, 0.3);
  arch(1.49, 0.3, 0.45);
  shape.lineTo(2.26, 0.3);
  // rear fascia
  P(2.32, 0.52);
  P(2.3, 0.72);
  P(2.22, 0.88);
  P(2.1, 0.98);
  P(1.78, 1.01);
  // rear window + roof
  P(1.33, 1.2);
  P(0.87, 1.45);
  P(0.3, 1.47);
  P(-0.15, 1.29);
  // windshield + hood
  P(-0.62, 1.02);
  P(-1.24, 0.96);
  P(-1.86, 0.92);
  P(-2.16, 0.84);
  P(-2.28, 0.7);
  P(-2.31, 0.5);
  shape.closePath();

  let bodyGeo = new THREE.ExtrudeGeometry(shape, {
    depth: 1.72,
    bevelEnabled: true,
    bevelThickness: 0.065,
    bevelSize: 0.06,
    bevelSegments: 4,
    curveSegments: 10,
    steps: 1,
  });
  bodyGeo.translate(0, 0, -0.86);
  // tessellate for dent resolution
  const tess = new TessellateModifier(0.11, 2);
  bodyGeo = tess.modify(bodyGeo);
  {
    const pos = bodyGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z = pos.getZ(i);
      let scale = 1;
      scale *= 1 - 0.088 * smoothstep(0.98, 1.47, y);
      scale *= 1 - 0.038 * (1 - smoothstep(0.3, 0.78, y));
      scale *= 1 - 0.055 * smoothstep(1.9, 2.3, Math.abs(x));
      pos.setZ(i, z * scale);
    }
  }
  bodyGeo = toCreasedNormals(bodyGeo, 0.62);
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

  const bodyPart = addPart('body:shell', 'Lataria', 'lataria', 43, 560);
  register(bodyPart, bodyMesh);

  /* wheel wells (block see-through) */
  const wellGeo = new THREE.BoxGeometry(1.0, 0.62, 1.18);
  const aw = new THREE.Mesh(wellGeo, wellMat);
  aw.position.set(-0.86, 0.48, 0);
  bodyGroup.add(aw);
  const wellF = new THREE.Mesh(wellGeo, wellMat);
  wellF.position.set(-1.43, 0.45, 0);
  bodyGroup.add(wellF);
  const wellR = new THREE.Mesh(wellGeo, wellMat);
  wellR.position.set(1.49, 0.45, 0);
  bodyGroup.add(wellR);

  /* underbody + chassis */
  const chassis = new THREE.Mesh(new THREE.BoxGeometry(3.9, 0.14, 1.44), darkMetalMat);
  chassis.position.set(0.05, 0.3, 0);
  bodyGroup.add(chassis);
  const muffler = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.62, 10), darkMetalMat);
  muffler.rotation.z = Math.PI / 2;
  muffler.position.set(1.62, 0.27, 0.32);
  bodyGroup.add(muffler);
  const tailpipe = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.035, 0.34, 8), chromeMat);
  tailpipe.rotation.z = Math.PI / 2;
  tailpipe.position.set(2.14, 0.25, 0.36);
  tailpipe.rotation.y = 0.06;
  bodyGroup.add(tailpipe);

  /* ---------------- decal textures ---------------- */
  const scratchMats = [];
  for (let i = 0; i < 4; i++) scratchMats.push(makeScratchMaterial(i + 1));
  const holeMats = [makeHoleMaterial(1), makeHoleMaterial(2)];
  const decals = [];
  const MAX_DECALS = 46;

  function addDentDecal(localPoint, localNormal, size, heavy) {
    const pool = heavy && Math.random() < 0.55 ? holeMats : scratchMats;
    const mat = pool[Math.floor(Math.random() * pool.length)];
    const geo = new THREE.PlaneGeometry(size, size * (0.7 + Math.random() * 0.5));
    const m = new THREE.Mesh(geo, mat);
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

  /* =====================================================================
     SMALL DETAILS — seams, trim, handles, lights etc.
     ===================================================================== */
  const detailGroup = new THREE.Group();
  bodyGroup.add(detailGroup);

  function addBox(mat, w, h, d, x, y, z, rx = 0, ry = 0, rz = 0, parent = detailGroup) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z);
    m.rotation.set(rx, ry, rz);
    m.castShadow = true;
    parent.add(m);
    return m;
  }

  // door seams
  for (const zs of [-1, 1]) {
    for (const x of [-0.58, 0.53, 1.53]) {
      const seam = addBox(trimMat, 0.008, 0.52, 0.008, x, 0.65, zs * 0.895);
      seam.castShadow = false;
    }
    // beltline chrome
    addBox(chromeMat, 3.55, 0.017, 0.012, 0.15, 0.925, zs * 0.902);
    // rocker trim
    addBox(trimMat, 3.2, 0.07, 0.03, 0.1, 0.345, zs * 0.86);
    // door handles
    const h1 = new THREE.Mesh(new RoundedBoxGeometry(0.14, 0.035, 0.028, 2, 0.01), chromeMat);
    h1.position.set(-0.02, 0.87, zs * 0.915);
    detailGroup.add(h1);
    const h2 = h1.clone();
    h2.position.set(1.04, 0.87, zs * 0.915);
    detailGroup.add(h2);
  }
  // hood + trunk seams (subtle)
  for (const x of [-0.66, 1.84]) {
    for (const zs of [-1, 1]) {
      addBox(trimMat, 0.006, 0.008, 0.64, x, x < 0 ? 0.995 : 1.02, zs * 0.48);
    }
  }
  // side markers
  for (const zs of [-1, 1]) {
    const side = addBox(amberMat, 0.1, 0.028, 0.014, -1.98, 0.79, zs * 0.895);
    side.rotation.y = 0.06;
  }

  // wipers
  addBox(trimMat, 0.018, 0.018, 0.55, -0.62, 1.015, 0.26, 0.12, 0, 0.5);
  addBox(trimMat, 0.018, 0.018, 0.55, -0.6, 1.01, -0.18, 0.12, 0, 0.5);

  // radio antenna
  const antennaGroup = new THREE.Group();
  const antenna = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.007, 0.52, 5), darkMetalMat);
  antenna.position.y = 0.26;
  antennaGroup.add(antenna);
  const antennaBase = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.03, 0.03, 8), trimMat);
  antennaGroup.add(antennaBase);
  antennaGroup.position.set(-1.72, 0.945, 0.7);
  antennaGroup.rotation.z = 0.12;
  antennaGroup.rotation.x = -0.06;
  detailGroup.add(antennaGroup);
  const antennaPart = addPart('antenna', 'Antena', 'detalhes', 1, 1);
  register(antennaPart, antennaGroup);

  // fuel cap
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.018, 14), chromeMat);
  cap.rotation.z = Math.PI / 2;
  cap.position.set(1.86, 0.78, 0.906);
  detailGroup.add(cap);

  /* =====================================================================
     BUMPERS
     ===================================================================== */
  const bumperParts = [];
  function buildBumper(front) {
    const dir = front ? -1 : 1;
    const g = new THREE.Group();
    const skin = new THREE.Mesh(new RoundedBoxGeometry(0.2, 0.26, 1.8, 3, 0.05), paintMatPlain);
    skin.position.set(dir * 0.04, 0.55, 0);
    skin.castShadow = true;
    g.add(skin);
    const lip = new THREE.Mesh(new RoundedBoxGeometry(0.19, 0.09, 1.7, 2, 0.025), trimMat);
    lip.position.set(dir * 0.06, 0.42, 0);
    lip.castShadow = true;
    g.add(lip);
    // small body-coloured end caps; the old long blocks read like add-on crates
    for (const zs of [-1, 1]) {
      const wrap = new THREE.Mesh(new RoundedBoxGeometry(0.2, 0.23, 0.075, 2, 0.03), paintMatPlain);
      wrap.position.set(-dir * 0.015, 0.55, zs * 0.9);
      g.add(wrap);
    }
    g.position.set(dir * 2.35, 0, 0);
    // mounting brackets (stay behind when bumper falls)
    const brackets = new THREE.Group();
    for (const zs of [-1, 1]) {
      const b = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.08, 0.08), darkMetalMat);
      b.position.set(dir * 2.3, 0.47, zs * 0.5);
      brackets.add(b);
    }
    bodyGroup.add(brackets);
    bodyGroup.add(g);

    const platePart = addPart(`plate:${front ? 'f' : 'r'}`, 'Placa', 'detalhes', 1.5, 1.2);
    const plateMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(0.4, 0.13),
      new THREE.MeshStandardMaterial({ map: makePlateTexture(front ? 'SUC 1987' : 'SUC 1987'), roughness: 0.62, metalness: 0.04 }),
    );
    plateMesh.position.set(dir * 0.13, 0.49, 0);
    plateMesh.rotation.y = dir * Math.PI / 2;
    g.add(plateMesh);
    register(platePart, plateMesh);

    const part = addPart(`bumper:${front ? 'f' : 'r'}`, front ? 'Para-choque dianteiro' : 'Para-choque traseiro', 'choques', 3.5, 2.4);
    part.group = g;
    register(part, g);
    bumperParts.push(part);
    return part;
  }
  const bumperF = buildBumper(true);
  const bumperR = buildBumper(false);

  /* =====================================================================
     HEADLIGHTS / TAILLIGHTS / GRILLE
     ===================================================================== */
  function lightHousing(front, zs) {
    const dir = front ? -1 : 1;
    const x = dir * 2.29;
    const y = front ? 0.73 : 0.8;
    const g = new THREE.Group();
    const housing = new THREE.Mesh(new RoundedBoxGeometry(0.09, 0.23, 0.46, 2, 0.03), trimMat);
    housing.position.set(dir * 0.015, 0, 0);
    g.add(housing);
    const reflector = new THREE.Mesh(new RoundedBoxGeometry(0.04, 0.17, 0.38, 2, 0.025), chromeMat);
    reflector.position.set(-dir * 0.008, 0, 0);
    g.add(reflector);
    for (let i = 0; i < 2; i++) {
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.052, 12, 8), new THREE.MeshStandardMaterial({
        color: 0xe8e4d4, roughness: 0.18, metalness: 0.1,
        emissive: front ? 0xfff1d0 : 0x4a0000, emissiveIntensity: front ? 0.22 : 0.3,
      }));
      bulb.scale.set(0.5, 1, 1);
      bulb.position.set(-dir * 0.045, 0, i === 0 ? -0.12 : 0.12);
      g.add(bulb);
    }
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: front ? 0xe9f2f6 : 0x8c0a0a,
      metalness: 0.05, roughness: 0.045, clearcoat: 1, clearcoatRoughness: 0.02,
      transparent: true, opacity: front ? 0.46 : 0.66, envMapIntensity: 2.2,
      depthWrite: false, side: THREE.DoubleSide,
      emissive: front ? 0x1a1a18 : 0x350000, emissiveIntensity: 0.4,
    });
    const lens = new THREE.Mesh(new RoundedBoxGeometry(0.055, 0.19, 0.42, 2, 0.04), glassMat);
    lens.position.set(dir * 0.062, 0, 0);
    g.add(lens);
    g.position.set(x, y, zs * 0.62);
    g.rotation.y = dir * 0.04;
    bodyGroup.add(g);
    return { group: g, lens, glassMat, front };
  }

  const lightParts = [];
  for (const front of [true, false]) {
    for (const zs of [-1, 1]) {
      const L = lightHousing(front, zs);
      const part = addPart(
        `light:${front ? 'f' : 'r'}:${zs > 0 ? 'l' : 'r'}`,
        front ? 'Farol' : 'Lanterna', 'luzes', front ? 2.5 : 2, front ? 1.7 : 1.5,
      );
      part.lens = L.lens;
      part.glassMat = L.glassMat;
      part.lightGroup = L.group;
      part.crackLevel = 0;
      register(part, L.lens);
      lightParts.push(part);
    }
  }

  // grille
  const grille = new THREE.Group();
  {
    const base = new THREE.Mesh(new RoundedBoxGeometry(0.1, 0.17, 0.78, 2, 0.03), trimMat);
    base.position.set(-2.36, 0.695, 0);
    grille.add(base);
    for (let i = 0; i < 4; i++) {
      const slat = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.012, 0.68), chromeMat);
      slat.position.set(-2.418, 0.65 + i * 0.03, 0);
      grille.add(slat);
    }
    const badgeRing = new THREE.Mesh(new THREE.TorusGeometry(0.05, 0.008, 6, 18), chromeMat);
    badgeRing.position.set(-2.424, 0.704, 0);
    badgeRing.rotation.y = Math.PI / 2;
    grille.add(badgeRing);
    const badge = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.012, 16), new THREE.MeshStandardMaterial({
      color: 0x0b0c0d, roughness: 0.35, metalness: 0.4,
    }));
    badge.rotation.z = Math.PI / 2;
    badge.position.set(-2.42, 0.704, 0);
    grille.add(badge);
    bodyGroup.add(grille);
  }
  const grillePart = addPart('grille', 'Grade', 'grade', 4, 2.1);
  grillePart.group = grille;
  register(grillePart, grille);

  /* =====================================================================
     MIRRORS
     ===================================================================== */
  const mirrorParts = [];
  for (const zs of [-1, 1]) {
    const g = new THREE.Group();
    const housing = new THREE.Mesh(new RoundedBoxGeometry(0.16, 0.1, 0.13, 2, 0.035), paintMatPlain);
    g.add(housing);
    const glass = new THREE.Mesh(new THREE.PlaneGeometry(0.13, 0.075), new THREE.MeshPhysicalMaterial({
      color: 0xbfc8cf, metalness: 1, roughness: 0.05, envMapIntensity: 1.8, side: THREE.DoubleSide,
    }));
    glass.position.set(0, 0, zs * 0.066);
    glass.rotation.y = zs > 0 ? 0 : Math.PI;
    g.add(glass);
    const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.03, 0.12, 6), trimMat);
    stalk.rotation.x = Math.PI / 2;
    stalk.position.set(0.02, -0.01, -zs * 0.1);
    g.add(stalk);
    g.position.set(-0.46, 1.01, zs * 0.95);
    g.rotation.y = zs * -0.16;
    g.rotation.z = zs * -0.05;
    bodyGroup.add(g);
    const part = addPart(`mirror:${zs > 0 ? 'l' : 'r'}`, 'Retrovisor', 'retrovisores', 1.5, 1.1);
    part.group = g;
    register(part, g);
    mirrorParts.push(part);
  }

  /* =====================================================================
     GLASS PANES
     ===================================================================== */
  const glassParts = [];

  function makeQuadGeometry(corners) {
    // corners: [bottom-left, bottom-right, top-right, top-left]
    const g = new THREE.BufferGeometry();
    const pos = new Float32Array(18);
    const uv = new Float32Array(12);
    const idx = [0, 1, 2, 0, 2, 3];
    for (let i = 0; i < 6; i++) {
      const c = corners[idx[i]];
      pos[i * 3] = c[0]; pos[i * 3 + 1] = c[1]; pos[i * 3 + 2] = c[2];
    }
    const uvs = [[0, 0], [1, 0], [1, 1], [0, 1]];
    for (let i = 0; i < 6; i++) {
      const u = uvs[idx[i]];
      uv[i * 2] = u[0]; uv[i * 2 + 1] = u[1];
    }
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    g.computeVertexNormals();
    return g;
  }

  function makeGlassPane({ id, label, corners, side = 1, weight, maxHp, tint = 0x0b1118 }) {
    const w = 384;
    const h = 320;
    const canvas = makeCanvas(w, h);
    const ctx = canvas.getContext('2d');
    const base = { w, h, ctx, canvas, cracks: [] };
    paintGlassBase(ctx, w, h, tint);
    const tex = textureFromCanvas(canvas, { wrap: THREE.ClampToEdgeWrapping });
    const mat = new THREE.MeshPhysicalMaterial({
      map: tex, color: 0xffffff, metalness: 0.28, roughness: 0.055,
      clearcoat: 1, clearcoatRoughness: 0.02, envMapIntensity: 2.1,
      side: THREE.DoubleSide,
    });
    const geo = makeQuadGeometry(corners);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.castShadow = false;
    mesh.receiveShadow = false;
    mesh.renderOrder = 3;

    // black rubber frame slightly bigger, behind glass
    const centroid = corners.reduce((a, c) => [a[0] + c[0] / 4, a[1] + c[1] / 4, a[2] + c[2] / 4], [0, 0, 0]);
    const frameCorners = corners.map((c) => {
      const p = [c[0], c[1], c[2]];
      p[0] = centroid[0] + (p[0] - centroid[0]) * 1.045;
      p[1] = centroid[1] + (p[1] - centroid[1]) * 1.09;
      p[2] = centroid[2] + (p[2] - centroid[2]) * 0.972;
      return p;
    });
    const frame = new THREE.Mesh(makeQuadGeometry(frameCorners), trimMat);
    frame.renderOrder = 2;
    bodyGroup.add(frame);
    bodyGroup.add(mesh);

    const part = addPart(id, label, 'vidros', weight, maxHp);
    part.pane = { ...base, tex, mesh, side, frame, broken: false, tint };
    register(part, mesh);
    glassParts.push(part);
    return part;
  }

  // windshield
  makeGlassPane({
    id: 'glass:windshield', label: 'Para-brisa', weight: 6, maxHp: 3.1,
    corners: [
      [-0.69, 1.015, -0.745], [-0.69, 1.015, 0.745],
      [0.235, 1.452, 0.635], [0.235, 1.452, -0.635],
    ],
  });
  // rear window
  makeGlassPane({
    id: 'glass:rear', label: 'Vidro traseiro', weight: 5, maxHp: 2.9,
    corners: [
      [1.76, 1.035, -0.735], [1.76, 1.035, 0.735],
      [0.915, 1.455, 0.63], [0.915, 1.455, -0.63],
    ],
  });
  // side windows
  for (const side of [-1, 1]) {
    makeGlassPane({
      id: `glass:f:${side > 0 ? 'l' : 'r'}`, label: 'Vidro lateral', weight: 2.25, maxHp: 2.4, side,
      corners: [
        [-0.53, 1.03, side * 0.902], [0.4, 1.03, side * 0.902],
        [0.265, 1.40, side * 0.874], [-0.09, 1.40, side * 0.874],
      ],
    });
    makeGlassPane({
      id: `glass:r:${side > 0 ? 'l' : 'r'}`, label: 'Vidro lateral', weight: 2.25, maxHp: 2.4, side,
      corners: [
        [0.52, 1.03, side * 0.902], [1.52, 1.03, side * 0.902],
        [1.115, 1.40, side * 0.874], [0.385, 1.40, side * 0.874],
      ],
    });
  }

  /* =====================================================================
     WHEELS
     ===================================================================== */
  const wheelParts = [];
  const tireGeo = new THREE.TorusGeometry(0.255, 0.1, 16, 30);
  const rimGeo = new THREE.CylinderGeometry(0.205, 0.205, 0.14, 24);
  const discGeo = new THREE.CylinderGeometry(0.168, 0.168, 0.022, 22);

  function buildWheel(x, zs) {
    const g = new THREE.Group();
    const tire = new THREE.Mesh(tireGeo, rubberMat);
    tire.castShadow = true;
    tire.receiveShadow = true;
    g.add(tire);

    const rim = new THREE.Mesh(rimGeo, chromeMat);
    rim.rotation.x = Math.PI / 2;
    rim.position.z = zs * 0.04;
    rim.castShadow = true;
    g.add(rim);

    const dish = new THREE.Mesh(new THREE.CylinderGeometry(0.185, 0.185, 0.05, 24), darkMetalMat);
    dish.rotation.x = Math.PI / 2;
    dish.position.z = zs * 0.065;
    g.add(dish);

    for (let i = 0; i < 5; i++) {
      const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.048, 0.34, 0.03), chromeMat);
      spoke.position.z = zs * 0.1;
      spoke.rotation.z = (i / 5) * Math.PI * 2;
      g.add(spoke);
    }
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.062, 0.04, 16), chromeMat);
    hub.rotation.x = Math.PI / 2;
    hub.position.z = zs * 0.12;
    g.add(hub);
    const badge = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.006, 12), new THREE.MeshStandardMaterial({ color: 0x101820, roughness: 0.4, metalness: 0.6 }));
    badge.rotation.x = Math.PI / 2;
    badge.position.z = zs * 0.142;
    g.add(badge);
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2 + 0.4;
      const bolt = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.02, 6), darkMetalMat);
      bolt.rotation.x = Math.PI / 2;
      bolt.position.set(Math.cos(a) * 0.135, Math.sin(a) * 0.135, zs * 0.13);
      g.add(bolt);
    }

    g.position.set(x, 0.35, zs * 0.78);
    // brakes stay with the car
    const disc = new THREE.Mesh(discGeo, darkMetalMat);
    disc.rotation.x = Math.PI / 2;
    disc.position.set(x, 0.35, zs * 0.72);
    bodyGroup.add(disc);
    const caliper = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.17, 0.055), new THREE.MeshStandardMaterial({
      color: 0x5a0d0d, roughness: 0.55, metalness: 0.4,
    }));
    caliper.position.set(x + 0.05, 0.42, zs * 0.72);
    bodyGroup.add(caliper);
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.06, 0.08), darkMetalMat);
    arm.position.set(x, 0.32, zs * 0.62);
    arm.rotation.y = 0.2;
    bodyGroup.add(arm);

    root.add(g);
    return g;
  }

  const wheelSpecs = [
    [-1.43, 1], [-1.43, -1], [1.49, 1], [1.49, -1],
  ];
  for (const [x, zs] of wheelSpecs) {
    const g = buildWheel(x, zs);
    const part = addPart(`wheel:${x}:${zs}`, 'Roda', 'rodas', 2.5, 2.5);
    part.group = g;
    part.wheelX = x;
    part.wheelZ = zs;
    register(part, g);
    wheelParts.push(part);
  }

  /* =====================================================================
     INTERIOR (visible through broken glass)
     ===================================================================== */
  {
    const dash = new THREE.Mesh(new RoundedBoxGeometry(0.42, 0.16, 1.5, 2, 0.04), interiorMat);
    dash.position.set(-0.52, 1.03, 0);
    bodyGroup.add(dash);
    const cluster = new THREE.Mesh(new RoundedBoxGeometry(0.08, 0.09, 0.38, 2, 0.02), trimMat);
    cluster.position.set(-0.32, 1.09, 0.42);
    cluster.rotation.z = 0.2;
    bodyGroup.add(cluster);
    const wheel = new THREE.Mesh(new THREE.TorusGeometry(0.155, 0.016, 6, 20), trimMat);
    wheel.rotation.y = Math.PI / 2;
    wheel.rotation.z = 0.15;
    wheel.position.set(-0.29, 1.0, 0.43);
    bodyGroup.add(wheel);
    const column = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.04, 0.26, 8), trimMat);
    column.rotation.z = 1.0;
    column.position.set(-0.39, 0.95, 0.43);
    bodyGroup.add(column);

    for (const zs of [-1, 1]) {
      const base = new THREE.Mesh(new RoundedBoxGeometry(0.48, 0.14, 0.44, 2, 0.04), seatMat);
      base.position.set(0.02, 0.7, zs * 0.42);
      bodyGroup.add(base);
      const back = new THREE.Mesh(new RoundedBoxGeometry(0.15, 0.52, 0.44, 2, 0.05), seatMat);
      back.position.set(0.19, 0.94, zs * 0.42);
      back.rotation.z = -0.15;
      bodyGroup.add(back);
      const head = new THREE.Mesh(new RoundedBoxGeometry(0.1, 0.14, 0.24, 2, 0.04), seatMat);
      head.position.set(0.24, 1.23, zs * 0.42);
      bodyGroup.add(head);
    }
    const bench = new THREE.Mesh(new RoundedBoxGeometry(0.5, 0.34, 1.42, 2, 0.06), seatMat);
    bench.position.set(1.03, 0.77, 0);
    bodyGroup.add(bench);
    const benchBack = new THREE.Mesh(new RoundedBoxGeometry(0.16, 0.5, 1.42, 2, 0.05), seatMat);
    benchBack.position.set(1.24, 0.98, 0);
    benchBack.rotation.z = 0.18;
    bodyGroup.add(benchBack);
    const consoleBox = new THREE.Mesh(new RoundedBoxGeometry(0.5, 0.12, 0.2, 2, 0.03), interiorMat);
    consoleBox.position.set(-0.04, 0.78, 0);
    bodyGroup.add(consoleBox);
    const lever = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.13, 6), chromeMat);
    lever.position.set(0.08, 0.86, 0);
    lever.rotation.z = 0.3;
    bodyGroup.add(lever);
    for (const zs of [-1, 1]) {
      const doorCard = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.45, 0.03), interiorMat);
      doorCard.position.set(0.4, 0.68, zs * 0.83);
      bodyGroup.add(doorCard);
    }
    const dashTop = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.02, 1.4), interiorMat);
    dashTop.position.set(-0.4, 1.21, 0);
    bodyGroup.add(dashTop);
  }

  /* =====================================================================
     OIL LEAK
     ===================================================================== */
  const leakTex = makeOilTexture();
  const leakMat = new THREE.MeshStandardMaterial({
    map: leakTex, transparent: true, roughness: 0.25, metalness: 0.55,
    opacity: 0, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3,
    envMapIntensity: 0.6,
  });
  leakMesh = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 1.35), leakMat);
  leakMesh.rotation.x = -Math.PI / 2;
  leakMesh.position.set(-1.1, 0.013, 0.15);
  leakMesh.renderOrder = 2;
  root.add(leakMesh);

  /* =====================================================================
     GLASS CRACKING
     ===================================================================== */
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
    const ctx = pane.ctx;
    drawCrackWeb(ctx, pane.w, pane.h, u * pane.w, v * pane.h, 0.7 + power * 0.8, 1 + Math.floor(power * 2));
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
    const w = bbox.max.x - bbox.min.x;
    const h = bbox.max.y - bbox.min.y;
    if (fx) fx.glassShatter(centerWorld, quat, w, h, part.pane.tint, 26 + Math.floor(part.weight * 4));
    pane.mesh.visible = false;
    unregister(part);
    if (audio) audio.glassShatter(0.8 + Math.random() * 0.3);
    if (fx) fx.dust(centerWorld, 0.5, 5);
  }

  /* =====================================================================
     APPLY HIT
     ===================================================================== */
  const missingWheels = [];
  const tmpM3 = new THREE.Matrix3();
  let steamAccum = 0;
  let creakTimer = 0;
  let susY = 0;
  let susV = 0;
  let tiltX = 0;
  let tiltZ = 0;
  let tiltVX = 0;
  let tiltVZ = 0;

  function normalWorld(hit) {
    if (hit.face) {
      const n = hit.face.normal.clone().applyMatrix3(tmpM3.getNormalMatrix(hit.object.matrixWorld)).normalize();
      if (n.lengthSq() < 0.1) return new THREE.Vector3(0, 1, 0);
      return n;
    }
    return new THREE.Vector3(0, 1, 0);
  }

  function forceDestroy(part) {
    if (part.destroyed) return;
    part.hp = 0;
    part.destroyed = true;
    destroyedCount++;
    updatePartProgress(part);
    unregister(part);
  }

  function applyHit(hit, power, rayDir) {
    const part = hit.object.userData.part;
    if (!part) return null;
    const worldPoint = hit.point.clone();
    const worldNormal = normalWorld(hit);
    const before = damageSum;
    let destroyedNow = false;
    const kind = part.kind;
    let special = null;

    if (part === bodyPart) {
      applyBodyHit(worldPoint, worldNormal, rayDir, power);
      if (part.hp > 0) part.hp = Math.max(0, part.hp - power * 15.5);
      if (part.hp <= 0 && !part.destroyed) {
        part.destroyed = true;
        destroyedCount++;
        destroyedNow = true;
        if (fx) {
          fx.dust(worldPoint, 1.6, 14);
          fx.sparks(worldPoint, worldNormal, 26, 1.2);
        }
        if (audio) audio.crash();
      }
      if (audio) audio.metalHit(power, 1);
      if (fx) {
        fx.sparks(worldPoint, worldNormal, 8 + Math.round(power * 12), 0.7 + power * 0.5);
        fx.chips(worldPoint, worldNormal, 8 + Math.round(power * 10), 0x1c3c5a);
        fx.dust(worldPoint, 0.26 + power * 0.22, 3);
        fx.flash(worldPoint, power * 0.7);
      }
      // body springs / wobble
      susV -= 0.55 * power;
      const lp = bodyGroup.worldToLocal(worldPoint.clone());
      tiltVX += (Math.random() - 0.5) * power * 0.5;
      tiltVZ += lp.x > 0 ? -power * 0.12 : power * 0.12;
      updatePartProgress(part);
    } else if (kind === 'glass') {
      if (!part.pane.broken) {
        part.hp -= power;
        crackGlass(part, worldPoint, power);
        if (audio) audio.glassCrack(power);
        if (fx) {
          fx.chips(worldPoint, worldNormal, 5, 0xbcd3de);
          fx.glassDust(worldPoint, worldNormal, 8);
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
      if (part.crackLevel === 0) {
        addLightCrack(part);
      }
      part.crackLevel = Math.min(1, part.crackLevel + 0.55);
      if (audio) audio.glassCrack(0.8 * power);
      if (fx) fx.sparks(worldPoint, worldNormal, 5, 0.4);
      if (part.hp <= 0 && !part.destroyed) {
        part.destroyed = true;
        destroyedNow = true;
        destroyedCount++;
        part.lens.visible = false;
        unregister(part);
        const wp = part.lens.getWorldPosition(new THREE.Vector3());
        if (fx) fx.glassShatter(wp, part.lens.getWorldQuaternion(new THREE.Quaternion()), 0.45, 0.22, part.id.includes('f') ? 0xdfe9ec : 0x8c0a0a, 20);
        if (audio) audio.glassShatter(0.6);
        if (fx) fx.dust(wp, 0.4, 4);
        if (part.lightGroup) part.lightGroup.traverse((o) => {
          if (o.isMesh && o.material && o.material.emissive !== undefined && o !== part.lens) {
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
      if (fx) fx.sparks(worldPoint, worldNormal, 6, 0.5);
      if (part.hp <= 0 && !part.destroyed) {
        part.destroyed = true;
        destroyedNow = true;
        destroyedCount++;
        detachPart(part, worldPoint, worldNormal, 0.8);
        // plate rides with the bumper
        const plate = partById[`plate:${part.id.endsWith('f') ? 'f' : 'r'}`];
        if (plate && !plate.destroyed) {
          plate.destroyed = true;
          plate.hp = 0;
          destroyedCount++;
          updatePartProgress(plate);
          unregister(plate);
          special = 'plate';
        }
      }
      updatePartProgress(part);
    } else if (kind === 'wheel') {
      const destroyed = damageWheel(part, power, worldPoint, worldNormal);
      if (destroyed) {
        part.destroyed = true;
        destroyedNow = true;
        destroyedCount++;
        susV -= 0.9;
      }
      updatePartProgress(part);
    } else if (kind === 'mirror') {
      part.hp -= power;
      if (audio) audio.metalHit(0.4, 0.3);
      if (part.hp <= 0 && !part.destroyed) {
        part.destroyed = true;
        destroyedNow = true;
        destroyedCount++;
        detachPart(part, worldPoint, worldNormal, 0.5);
        if (fx) fx.chips(worldPoint, worldNormal, 8, 0xaebfca);
        if (audio) audio.glassShatter(0.3);
      }
      updatePartProgress(part);
    } else if (kind === 'grille') {
      part.hp -= power;
      if (audio) audio.metalHit(0.6, 0.5);
      if (part.hp <= 0 && !part.destroyed) {
        part.destroyed = true;
        destroyedNow = true;
        destroyedCount++;
        detachPart(part, worldPoint, worldNormal, 0.6);
      }
      updatePartProgress(part);
    } else if (kind === 'antenna') {
      part.hp -= power;
      if (part.hp <= 0 && !part.destroyed) {
        part.destroyed = true;
        destroyedNow = true;
        destroyedCount++;
        spawnDebris(antennaGroup, new THREE.Vector3((Math.random() - 0.5) * 2, 2.2, 1.2), new THREE.Vector3(4, 8, 3));
        antennaGroup.visible = false;
        unregister(part);
        if (audio) audio.snap();
      }
      updatePartProgress(part);
    } else if (kind === 'plate') {
      part.hp -= power;
      for (const m of part.meshes) {
        m.rotation.z += (Math.random() - 0.5) * 0.4;
        m.position.x += (Math.random() - 0.5) * 0.02;
      }
      if (audio) audio.metalHit(0.3, 0.25);
      if (part.hp <= 0 && !part.destroyed) {
        part.destroyed = true;
        destroyedNow = true;
        destroyedCount++;
        const m = part.meshes[0];
        if (m) {
          spawnDebris(m, new THREE.Vector3((Math.random() - 0.5) * 1.6, 1.7, (Math.random() - 0.5) * 1.6), new THREE.Vector3(5, 5, 5));
          m.visible = false;
        }
        unregister(part);
        if (audio) audio.snap();
      }
      updatePartProgress(part);
    }

    lastHitPart = part;
    const res = {
      part, label: part.label, kind, power,
      impact: worldPoint, normal: worldNormal,
      destroyedNow, damageBefore: before, damageAfter: damageSum,
      damage: damageSum, special, isBody: part === bodyPart,
    };
    return res;
  }

  function addLightCrack(part) {
    if (part.crackPlane) return;
    const tex = makeLightCrackTexture();
    const mat = new THREE.MeshBasicMaterial({
      map: tex, transparent: true, opacity: 0.8, depthWrite: false,
      side: THREE.DoubleSide, blending: THREE.NormalBlending,
    });
    const plane = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.16), mat);
    plane.rotation.y = part.lens.position.x < 0 ? -Math.PI / 2 : Math.PI / 2;
    const isFront = part.lens.position.x < 0;
    plane.position.set(isFront ? -0.085 : 0.085, 0, 0);
    part.lens.parent.add(plane);
    part.crackPlane = plane;
  }

  function unregister(part) {
    for (const m of part.meshes) {
      const i = hitMeshes.indexOf(m);
      if (i >= 0) hitMeshes.splice(i, 1);
    }
  }

  function detachPart(part, worldPoint, normal, power, extraVel = new THREE.Vector3()) {
    if (!part.group) return;
    const dir = new THREE.Vector3().copy(worldPoint).sub(root.position).setY(0).normalize();
    const vel = dir.multiplyScalar(0.8 + power * 0.8)
      .add(extraVel)
      .add(new THREE.Vector3((Math.random() - 0.5) * 1.6, 1.2 + Math.random() * 1.8, (Math.random() - 0.5) * 1.6));
    const spin = new THREE.Vector3(
      (Math.random() - 0.5) * 9, (Math.random() - 0.5) * 9, (Math.random() - 0.5) * 9,
    );
    spawnDebris(part.group, vel, spin);
    part.group.visible = false;
    unregister(part);
    if (audio) audio.partClang(0.6 + power * 0.5);
    if (fx) {
      fx.sparks(worldPoint, normal || new THREE.Vector3(0, 1, 0), 8, 0.7);
      fx.dust(worldPoint, 0.8, 6);
    }
  }

  function damageWheel(part, power, worldPoint, normal) {
    const p = part;
    p.hp = Math.max(0, p.hp - power);
    if (audio) audio.metalHit(0.7, 0.5);
    if (fx) {
      fx.sparks(worldPoint, normal || new THREE.Vector3(0, 1, 0), 10, 0.6);
      fx.dust(worldPoint, 0.45, 4);
    }
    if (p.hp <= 0 && !p.destroyed) {
      const vel = new THREE.Vector3(
        (part.wheelZ > 0 ? 1 : -1) * 0.6,
        1.9 + Math.random() * 1.1,
        0,
      );
      const cloneVel = vel.add(new THREE.Vector3((Math.random() - 0.5) * 1.2, 0, (Math.random() - 0.5) * 1.2));
      detachPart(part, worldPoint, normal, 1.2, cloneVel);
      missingWheels.push(part);
      if (audio) audio.wheelOff();
      if (fx) fx.dust(worldPoint, 1.1, 10);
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
    const radius = 0.26 + power * 0.12;
    const depth = 0.038 + power * 0.05;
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
        pa[ix] -= dentDir.x * depth * 0.2 * f;
        pa[ix + 1] -= dentDir.y * depth * 0.2 * f;
        pa[ix + 2] -= dentDir.z * depth * 0.2 * f;
      }
    }
    pos.needsUpdate = true;
    col.needsUpdate = true;
    toCreasedNormals(geo, 0.62);
    geo.attributes.normal.needsUpdate = true;

    if (touched > 0) {
      // Rubber, rust and torn paint layered over the fresh dent.
      const health = clamp(bodyPart.hp / bodyPart.maxHp, 0, 1);
      const heavy = Math.random() < 0.13 + (1 - health) * 0.42;
      const size = 0.2 + power * 0.14 + Math.random() * 0.12;
      addDentDecal(localPoint, normalLocal, size, heavy);
      if (power > 1.12 && Math.random() < 0.35) {
        addDentDecal(localPoint, normalLocal, size * 0.55, true);
      }
    }
  }

  /* =====================================================================
     UPDATE / API
     ===================================================================== */
  function update(time, dt) {
    const bp = bodyPart.progress;

    // suspension spring + wheel loss drop
    const targetDrop = -0.032 * missingWheels.length - (bp > 0.99 ? 0.035 : 0);
    susV += (targetDrop - susY) * 52 * dt;
    susV *= Math.exp(-8.2 * dt);
    susY += susV * dt;
    bodyGroup.position.y = susY;

    const missL = missingWheels.filter((w) => w.wheelZ > 0).length;
    const missR = missingWheels.filter((w) => w.wheelZ < 0).length;
    const missF = missingWheels.filter((w) => w.wheelX < 0).length;
    const missB = missingWheels.length - missF;
    const targetTiltX = (missL - missR) * 0.036;
    const targetTiltZ = (missF - missB) * 0.026;
    tiltVX += (targetTiltX - tiltX) * 26 * dt;
    tiltVX *= Math.exp(-7 * dt);
    tiltX += tiltVX * dt;
    tiltVZ += (targetTiltZ - tiltZ) * 26 * dt;
    tiltVZ *= Math.exp(-7 * dt);
    tiltZ += tiltVZ * dt;
    bodyGroup.rotation.x = tiltX;
    bodyGroup.rotation.z = tiltZ;
    bodyGroup.scale.y = 1 - bp * 0.022;

    // steam out of the crumpled hood
    if (bp > 0.34 && fx) {
      steamAccum -= dt;
      if (steamAccum <= 0) {
        steamAccum = lerp(0.55, 0.13, clamp((bp - 0.34) / 0.66));
        const p = bodyGroup.localToWorld(new THREE.Vector3(
          -1.95 + Math.random() * 0.75, 0.99 + Math.random() * 0.05, (Math.random() - 0.5) * 1.15,
        ));
        fx.steam(p, 0.55 + Math.random() * 0.65);
      }
    }
    if (bp > 0.46) {
      leakProgress = Math.min(1, leakProgress + dt * 0.075);
      leakMat.opacity = leakProgress * 0.82;
      leakMesh.scale.setScalar(0.5 + leakProgress * 0.75);
    }

    // occasional metal creak
    creakTimer -= dt;
    if (creakTimer <= 0) {
      creakTimer = 4 + Math.random() * 8;
      if (audio && damageSum > 12) audio.creak();
    }

    // antenna gives up at heavy damage
    if (damageSum > 88 && !antennaPart.destroyed) {
      antennaPart.hp = 0;
      antennaPart.destroyed = true;
      destroyedCount++;
      spawnDebris(antennaGroup, new THREE.Vector3((Math.random() - 0.5) * 2, 2.2, 1.2), new THREE.Vector3(4, 8, 3));
      antennaGroup.visible = false;
      unregister(antennaPart);
      updatePartProgress(antennaPart);
      if (audio) audio.snap();
    }
  }

  const CATEGORIES = [
    ['lataria', 'Lataria'],
    ['vidros', 'Vidros'],
    ['luzes', 'Faróis e lanternas'],
    ['choques', 'Para-choques'],
    ['rodas', 'Rodas'],
    ['retrovisores', 'Retrovisores'],
    ['grade', 'Grade'],
    ['detalhes', 'Detalhes'],
  ];

  function getCategories() {
    return CATEGORIES.map(([cat, label]) => {
      const ps = parts.filter((p) => p.cat === cat);
      const total = ps.reduce((s, p) => s + p.weight, 0) || 1;
      const cur = ps.reduce((s, p) => s + p.progress * p.weight, 0);
      const progress = clamp(cur / total, 0, 1);
      return { id: cat, label, progress, done: progress > 0.995, weight: total };
    });
  }

  function getDamage() {
    return damageSum;
  }

  function isWrecked() {
    return damageSum >= 99.85;
  }

  function resetStats() {
    damageSum = 0;
    for (const p of parts) {
      p.hp = p.maxHp;
      p.progress = 0;
      p.destroyed = false;
    }
  }
  void resetStats;

  function dispose() {
    scene.remove(root);
    root.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
      if (o.material) {
        const mats = Array.isArray(o.material) ? o.material : [o.material];
        for (const m of mats) {
          if (m.map) m.map.dispose();
          m.dispose();
        }
      }
    });
  }

  // expose a few useful bits
  return {
    root,
    bodyGroup,
    bodyMesh,
    parts,
    hitMeshes,
    applyHit,
    update,
    getCategories,
    getDamage,
    isWrecked,
    dispose,
    bodyPart,
    antennaPart,
    get destroyedCount() { return destroyedCount; },
    get wheelCount() { return 4 - missingWheels.length; },
    bodyToWorld: (x, y, z) => bodyGroup.localToWorld(new THREE.Vector3(x, y, z)),
    getFocusPoint: () => root.localToWorld(new THREE.Vector3(-0.2, 0.8, 0)),
  };
}

/* =====================================================================
   procedural decal / glass textures
   ===================================================================== */
function makeScratchMaterial(seed) {
  const rng = mulberry32(seed * 91 + 3);
  const S = 256;
  const c = makeCanvas(S, S);
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, S, S);
  const cx = S / 2 + (rng() - 0.5) * 16;
  const cy = S / 2 + (rng() - 0.5) * 16;

  // darkened, scuffed center
  const g = ctx.createRadialGradient(cx, cy, 4, cx, cy, S * 0.34);
  g.addColorStop(0, 'rgba(17,14,12,0.5)');
  g.addColorStop(0.45, 'rgba(25,21,17,0.28)');
  g.addColorStop(1, 'rgba(30,25,20,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, S, S);

  // dark cracks
  for (let i = 0; i < 8; i++) {
    const a = rng() * Math.PI * 2;
    const len = 30 + rng() * 60;
    ctx.strokeStyle = `rgba(12,10,8,${0.35 + rng() * 0.3})`;
    ctx.lineWidth = 1 + rng() * 1.4;
    ctx.beginPath();
    let px = cx;
    let py = cy;
    ctx.moveTo(px, py);
    for (let k = 0; k < 4; k++) {
      px += Math.cos(a + (rng() - 0.5) * 0.7) * (len / 4);
      py += Math.sin(a + (rng() - 0.5) * 0.7) * (len / 4);
      ctx.lineTo(px, py);
    }
    ctx.stroke();
  }
  // bright bare-metal scratches
  for (let i = 0; i < 16; i++) {
    const a = rng() * Math.PI * 2;
    const start = 4 + rng() * 14;
    const len = 12 + rng() * 78;
    ctx.strokeStyle = `rgba(206,200,188,${0.22 + rng() * 0.35})`;
    ctx.lineWidth = 0.7 + rng() * 1.1;
    ctx.beginPath();
    let px = cx + Math.cos(a) * start;
    let py = cy + Math.sin(a) * start;
    ctx.moveTo(px, py);
    for (let k = 0; k < 4; k++) {
      px += Math.cos(a + (rng() - 0.5) * 0.5) * (len / 4);
      py += Math.sin(a + (rng() - 0.5) * 0.5) * (len / 4);
      ctx.lineTo(px, py);
    }
    ctx.stroke();
  }
  // flakes
  for (let i = 0; i < 9; i++) {
    const a = rng() * Math.PI * 2;
    const rr = 8 + rng() * 42;
    const px = cx + Math.cos(a) * rr;
    const py = cy + Math.sin(a) * rr;
    ctx.fillStyle = `rgba(195,190,178,${0.18 + rng() * 0.3})`;
    ctx.beginPath();
    const sz = 2 + rng() * 5;
    ctx.moveTo(px, py);
    for (let k = 0; k < 4; k++) {
      const aa = (k / 4) * Math.PI * 2 + rng();
      ctx.lineTo(px + Math.cos(aa) * sz * (0.5 + rng()), py + Math.sin(aa) * sz * (0.5 + rng()));
    }
    ctx.closePath();
    ctx.fill();
  }
  const tex = textureFromCanvas(c, { wrap: THREE.ClampToEdgeWrapping });
  return new THREE.MeshStandardMaterial({
    map: tex, transparent: true, depthWrite: false, roughness: 0.55, metalness: 0.45,
    side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4,
    envMapIntensity: 0.6,
  });
}

function makeHoleMaterial(seed) {
  const rng = mulberry32(seed * 53 + 17);
  const S = 256;
  const c = makeCanvas(S, S);
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, S, S);
  const cx = S / 2;
  const cy = S / 2;
  // torn bright rim
  ctx.beginPath();
  for (let i = 0; i <= 22; i++) {
    const a = (i / 22) * Math.PI * 2;
    const r = 46 + rng() * 30;
    const x = cx + Math.cos(a) * r;
    const y = cy + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.strokeStyle = 'rgba(190,185,175,0.55)';
  ctx.lineWidth = 3;
  ctx.stroke();
  // dark hole
  ctx.beginPath();
  for (let i = 0; i <= 20; i++) {
    const a = (i / 20) * Math.PI * 2;
    const r = 38 + rng() * 20;
    const x = cx + Math.cos(a) * r;
    const y = cy + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fillStyle = 'rgba(4,4,4,0.92)';
  ctx.fill();
  // jagged crease lines
  for (let i = 0; i < 10; i++) {
    const a = rng() * Math.PI * 2;
    ctx.strokeStyle = `rgba(24,20,16,${0.3 + rng() * 0.4})`;
    ctx.lineWidth = 1 + rng();
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * 48, cy + Math.sin(a) * 48);
    ctx.lineTo(cx + Math.cos(a) * (75 + rng() * 30), cy + Math.sin(a) * (75 + rng() * 30));
    ctx.stroke();
  }
  const tex = textureFromCanvas(c, { wrap: THREE.ClampToEdgeWrapping });
  return new THREE.MeshStandardMaterial({
    map: tex, transparent: true, depthWrite: false, roughness: 0.8, metalness: 0.35,
    side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4,
  });
}

function paintGlassBase(ctx, w, h, tint) {
  const col = new THREE.Color(tint || 0x0b1118);
  const g = ctx.createLinearGradient(0, 0, w * 0.35, h);
  g.addColorStop(0, `#${col.clone().multiplyScalar(1.7).getHexString()}`);
  g.addColorStop(0.42, `#${col.getHexString()}`);
  g.addColorStop(1, '#04070a');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  // reflection streak
  ctx.save();
  ctx.translate(w * 0.2, 0);
  ctx.rotate(-0.3);
  const rg = ctx.createLinearGradient(0, 0, 90, 0);
  rg.addColorStop(0, 'rgba(175,200,220,0)');
  rg.addColorStop(0.5, 'rgba(175,200,220,0.07)');
  rg.addColorStop(1, 'rgba(175,200,220,0)');
  ctx.fillStyle = rg;
  ctx.fillRect(0, -h, 90, h * 2);
  ctx.restore();
  // dark frit edges
  const fd = ctx.createLinearGradient(0, 0, 0, h);
  fd.addColorStop(0, 'rgba(0,0,0,0.75)');
  fd.addColorStop(0.08, 'rgba(0,0,0,0.18)');
  fd.addColorStop(0.92, 'rgba(0,0,0,0.18)');
  fd.addColorStop(1, 'rgba(0,0,0,0.8)');
  ctx.fillStyle = fd;
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = 'rgba(0,0,0,0.4)';
  ctx.fillRect(0, 0, 7, h);
  ctx.fillRect(w - 7, 0, 7, h);
}

function drawCrackWeb(ctx, w, h, cx, cy, scale = 1, extra = 1) {
  const rng = mulberry32((cx * 31 + cy * 17 + extra * 91) | 0);
  const branches = 7 + extra * 3;
  const maxR = Math.min(w, h) * (0.28 + 0.2 * scale);
  ctx.save();
  ctx.lineCap = 'round';
  for (let b = 0; b < branches; b++) {
    const a = (b / branches) * Math.PI * 2 + rng() * 0.6;
    let px = cx;
    let py = cy;
    const len = maxR * (0.55 + rng() * 0.65);
    const segs = 5;
    ctx.strokeStyle = `rgba(226,238,245,${0.45 + rng() * 0.35})`;
    ctx.lineWidth = 0.8 + rng() * 1.2;
    ctx.beginPath();
    ctx.moveTo(px, py);
    for (let s = 1; s <= segs; s++) {
      const aa = a + (rng() - 0.5) * 0.5;
      px += Math.cos(aa) * (len / segs);
      py += Math.sin(aa) * (len / segs);
      ctx.lineTo(px, py);
      if (rng() > 0.55) {
        const ba = aa + (rng() > 0.5 ? 0.9 : -0.9);
        ctx.moveTo(px, py);
        ctx.lineTo(px + Math.cos(ba) * (8 + rng() * 22), py + Math.sin(ba) * (8 + rng() * 22));
        ctx.moveTo(px, py);
      }
    }
    ctx.stroke();
    // dark edge for contrast
    ctx.strokeStyle = 'rgba(20,30,36,0.25)';
    ctx.lineWidth = 2.4;
    ctx.stroke();
  }
  // web rings
  for (let r = 0; r < 2; r++) {
    const rr = maxR * (0.22 + r * 0.22);
    ctx.strokeStyle = 'rgba(220,232,240,0.34)';
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    const n = 11;
    for (let i = 0; i <= n; i++) {
      const aa = (i / n) * Math.PI * 2;
      const rad = rr * (0.75 + rng() * 0.45);
      const x = cx + Math.cos(aa) * rad;
      const y = cy + Math.sin(aa) * rad;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  // glints
  for (let i = 0; i < 26; i++) {
    const a = rng() * Math.PI * 2;
    const rr = rng() * maxR;
    ctx.fillStyle = `rgba(240,248,252,${0.3 + rng() * 0.5})`;
    const sx = cx + Math.cos(a) * rr;
    const sy = cy + Math.sin(a) * rr;
    ctx.fillRect(sx, sy, 1 + rng() * 2, 1 + rng() * 2);
  }
  ctx.restore();
}

let lightCrackCache = null;
function makeLightCrackTexture() {
  if (lightCrackCache) return lightCrackCache;
  const c = makeCanvas(256, 128);
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 256, 128);
  drawCrackWeb(ctx, 256, 128, 120 + Math.random() * 20, 56 + Math.random() * 16, 1.4, 2);
  lightCrackCache = textureFromCanvas(c, { wrap: THREE.ClampToEdgeWrapping });
  return lightCrackCache;
}

function makeOilTexture() {
  const S = 256;
  const c = makeCanvas(S, S);
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, S, S);
  const rng = mulberry32(88);
  for (let i = 0; i < 24; i++) {
    const x = S / 2 + (rng() - 0.5) * 120;
    const y = S / 2 + (rng() - 0.5) * 120;
    const r = 20 + rng() * 55;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, 'rgba(8,8,9,0.55)');
    g.addColorStop(0.6, 'rgba(12,11,10,0.3)');
    g.addColorStop(1, 'rgba(12,11,10,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, S, S);
  }
  return textureFromCanvas(c, { wrap: THREE.ClampToEdgeWrapping });
}


