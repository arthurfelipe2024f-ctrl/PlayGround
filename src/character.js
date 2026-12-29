import * as THREE from 'three';
import { clamp, lerp, damp, TAU } from './util.js';

/* ------------------------------------------------------------------ */
/*  Material helpers                                                   */
/* ------------------------------------------------------------------ */

function std(color, opts = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness: 0.82, metalness: 0.0, ...opts });
}
function addMesh(parent, geo, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  m.rotation.set(rx, ry, rz);
  m.castShadow = true;
  m.receiveShadow = true;
  parent.add(m);
  return m;
}
function capsule(r, len, mat, radial = 9) {
  return new THREE.Mesh(new THREE.CapsuleGeometry(r, len, 4, radial), mat);
}

/* ------------------------------------------------------------------ */
/*  Cowboy hat                                                         */
/* ------------------------------------------------------------------ */

function buildHat(style, mat, bandMat, accentMat) {
  const g = new THREE.Group();
  if (style === 'cowboy' || style === 'gambler') {
    const brimGeo = new THREE.CylinderGeometry(0.47, 0.51, 0.032, 28, 1);
    const pos = brimGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), z = pos.getZ(i);
      const r = Math.hypot(x, z) || 1;
      const yy = pos.getY(i);
      // outer edge only (rim vertices); keep center flat-ish
      if (r > 0.2) {
        const k = (r - 0.2) / 0.31;
        const sideLift = Math.pow(Math.abs(x) / r, 1.4) * 0.085;
        const frontDip = Math.pow(Math.abs(z) / r, 1.2) * 0.055;
        pos.setY(i, yy + k * k * (sideLift - frontDip));
      }
    }
    brimGeo.computeVertexNormals();
    const brim = addMesh(g, brimGeo, mat, 0, 0.02, 0.015);
    if (style === 'gambler') brim.scale.set(0.92, 1, 0.96);
    else brim.scale.set(1.0, 1, 1.04);
    brim.castShadow = true;
    // crown (lathe)
    const prof = [
      new THREE.Vector2(0.235, 0.015), new THREE.Vector2(0.228, 0.10), new THREE.Vector2(0.208, 0.19),
      new THREE.Vector2(0.16, 0.255), new THREE.Vector2(0.085, 0.28), new THREE.Vector2(0.0, 0.285),
    ];
    const crownGeo = new THREE.LatheGeometry(prof, 22);
    crownGeo.scale(0.92, 1, 1.08);
    addMesh(g, crownGeo, mat, 0, 0.025, 0.015);
    // pinch: two subtle creases using darker small shapes on top (gambler taller)
    if (style === 'gambler') g.scale.set(0.95, 1.12, 1.0);
    const band = addMesh(g, new THREE.CylinderGeometry(0.237, 0.242, 0.055, 22, 1, true), bandMat, 0, 0.07, 0.015);
    band.scale.set(0.92, 1, 1.08);
    const buckle = addMesh(g, new THREE.BoxGeometry(0.055, 0.045, 0.02), accentMat, 0, 0.07, 0.278);
    buckle.castShadow = false;
  } else if (style === 'bowler') {
    addMesh(g, new THREE.CylinderGeometry(0.34, 0.37, 0.028, 24), mat, 0, 0.02, 0.015);
    const dome = new THREE.SphereGeometry(0.215, 18, 10, 0, TAU, 0, Math.PI / 2);
    dome.scale(0.95, 1.22, 1.05);
    addMesh(g, dome, mat, 0, 0.035, 0.015);
    const band = addMesh(g, new THREE.CylinderGeometry(0.206, 0.218, 0.05, 20, 1, true), bandMat, 0, 0.065, 0.015);
    band.scale.set(0.96, 1, 1.04);
  } else if (style === 'top') {
    addMesh(g, new THREE.CylinderGeometry(0.34, 0.37, 0.028, 24), mat, 0, 0.02, 0.015);
    addMesh(g, new THREE.CylinderGeometry(0.2, 0.225, 0.36, 20), mat, 0, 0.2, 0.015);
    addMesh(g, new THREE.CylinderGeometry(0.226, 0.23, 0.055, 20, 1, true), bandMat, 0, 0.075, 0.015);
  } else if (style === 'bonnet') {
    // straw bonnet / ribbon for townsfolk
    const dome = new THREE.SphereGeometry(0.205, 16, 10, 0, TAU, 0, Math.PI * 0.62);
    dome.scale(1.08, 0.95, 1.12);
    addMesh(g, dome, mat, 0, 0.15, -0.025, -0.18, 0, 0);
    const ring = addMesh(g, new THREE.TorusGeometry(0.205, 0.022, 6, 20), accentMat, 0, 0.2, -0.03, Math.PI / 2 - 0.2, 0, 0);
    ring.scale.set(1.02, 1.1, 1);
  } else if (style === 'cap') {
    const dome = new THREE.SphereGeometry(0.2, 16, 8, 0, TAU, 0, Math.PI / 2);
    dome.scale(1.0, 0.72, 1.08);
    addMesh(g, dome, mat, 0, 0.05, 0.01);
    addMesh(g, new THREE.BoxGeometry(0.25, 0.025, 0.19), mat, 0, 0.055, 0.21, 0.15, 0, 0);
  }
  return g;
}

/* ------------------------------------------------------------------ */
/*  Humanoid                                                           */
/* ------------------------------------------------------------------ */

export function createHumanoid(config = {}) {
  const {
    skin = '#b9794f', coat = '#3b2b22', pants = '#2c2925', boots = '#261910',
    hat = 'cowboy', hatColor = '#2b211a', hatBand = '#5c351f', hatAccent = '#c39a52',
    shirt = '#c9b68e', poncho = null, ponchoMap = null, bandana = null, scarf = null,
    satchel = 0, gun = true, dress = null, beard = 0, hair = '#2a1d15', glasses = false,
    scale = 0.95, gunmetal = '#23262b', holster = false, apron = null, badge = false,
  } = config;

  const root = new THREE.Group();
  const rig = new THREE.Group();
  rig.scale.setScalar(scale);
  root.add(rig);

  const skinMat = std(skin, { roughness: 0.72 });
  const coatMat = std(coat, { roughness: 0.92 });
  const pantsMat = std(pants, { roughness: 0.95 });
  const bootMat = std(boots, { roughness: 0.62 });
  const shirtMat = std(shirt, { roughness: 0.9 });
  const leatherMat = std('#5a3820', { roughness: 0.6 });
  const darkLeather = std('#2c1b10', { roughness: 0.58 });
  const metalMat = std(gunmetal, { roughness: 0.3, metalness: 0.9 });
  const goldMat = std('#c9a457', { roughness: 0.35, metalness: 0.85 });
  const hatMat = std(hatColor, { roughness: 0.78 });
  const hairMat = std(hair, { roughness: 0.95 });
  const bandMat = std(hatBand, { roughness: 0.6 });

  const parts = {};

  // torso (pivot at waist)
  const torso = new THREE.Group();
  torso.position.y = 0.96;
  rig.add(torso);
  parts.torso = torso;

  const torsoMesh = addMesh(torso, new THREE.CapsuleGeometry(0.2, 0.3, 6, 12), coatMat, 0, 0.28, 0);
  torsoMesh.scale.set(1.16, 1, 0.73);
  // waistcoat / shirt front visible when jacket open
  if (config.vest) {
    const vestMat = std(config.vest, { roughness: 0.85 });
    addMesh(torso, new THREE.CylinderGeometry(0.215, 0.2, 0.42, 12, 1, true), vestMat, 0, 0.27, 0, 0, 0, 0).scale.set(1.02, 1, 0.77);
  }
  // shoulders
  addMesh(torso, new THREE.SphereGeometry(0.135, 10, 8), coatMat, -0.245, 0.49, 0).scale.set(0.95, 0.88, 0.95);
  addMesh(torso, new THREE.SphereGeometry(0.135, 10, 8), coatMat, 0.245, 0.49, 0);

  if (apron) {
    const apronMat = std(apron, { roughness: 0.95 });
    addMesh(torso, new THREE.BoxGeometry(0.27, 0.62, 0.035), apronMat, 0, 0.16, 0.165);
    addMesh(rig, new THREE.BoxGeometry(0.36, 0.55, 0.035), apronMat, 0, 0.58, 0.22);
  }

  // bandana / neckerchief
  if (bandana) {
    const bMat = std(bandana, { roughness: 0.9, side: THREE.DoubleSide });
    const tor = addMesh(torso, new THREE.TorusGeometry(0.125, 0.045, 7, 16), bMat, 0, 0.6, 0.012, Math.PI / 2, 0, 0);
    tor.scale.set(1.08, 1.08, 0.8);
    const kerchief = addMesh(torso, new THREE.ConeGeometry(0.125, 0.22, 3), bMat, 0, 0.52, 0.145, Math.PI, 0.2, 0);
    kerchief.scale.set(1.15, 1, 0.25);
  }
  if (scarf) {
    const sMat = std(scarf, { roughness: 0.95 });
    addMesh(torso, new THREE.TorusGeometry(0.13, 0.042, 7, 16), sMat, 0, 0.6, 0.0, Math.PI / 2, 0, 0);
  }

  // head
  const head = new THREE.Group();
  head.position.set(0, 0.62, 0.012);
  torso.add(head);
  parts.head = head;
  addMesh(head, new THREE.CylinderGeometry(0.066, 0.082, 0.14, 9), skinMat, 0, 0.03, -0.005);
  const skull = addMesh(head, new THREE.SphereGeometry(0.145, 16, 12), skinMat, 0, 0.155, 0.01);
  skull.scale.set(0.9, 1.07, 0.95);
  // nose, ears
  addMesh(head, new THREE.SphereGeometry(0.028, 7, 6), skinMat, 0, 0.145, 0.148);
  addMesh(head, new THREE.SphereGeometry(0.036, 7, 6), skinMat, -0.132, 0.15, 0.0).scale.set(0.55, 1, 0.8);
  addMesh(head, new THREE.SphereGeometry(0.036, 7, 6), skinMat, 0.132, 0.15, 0.0).scale.set(0.55, 1, 0.8);
  // eyes + brows
  const eyeMat = std('#1a120c', { roughness: 0.4 });
  for (const sx of [-1, 1]) {
    addMesh(head, new THREE.SphereGeometry(0.016, 6, 5), eyeMat, sx * 0.052, 0.175, 0.132).castShadow = false;
    addMesh(head, new THREE.BoxGeometry(0.055, 0.012, 0.018), hairMat, sx * 0.053, 0.205, 0.134, 0, 0, sx * -0.12).castShadow = false;
  }
  // hair / beard
  const hairBack = addMesh(head, new THREE.SphereGeometry(0.15, 12, 8, 0, TAU, 0, Math.PI * 0.62), hairMat, 0, 0.165, -0.012, -0.12, 0, 0);
  hairBack.scale.set(0.94, 1.08, 0.98);
  if (beard > 0) {
    const beardMat = std(beard === 2 ? '#b9b0a2' : hair, { roughness: 0.95 });
    const jaw = addMesh(head, new THREE.SphereGeometry(0.13, 12, 8), beardMat, 0, 0.085, 0.035);
    jaw.scale.set(0.94, beard === 2 ? 0.95 : 0.72, 0.88);
    if (beard === 2) {
      addMesh(head, new THREE.ConeGeometry(0.085, 0.24, 9), beardMat, 0, -0.055, 0.075, -0.12, 0, 0);
      addMesh(head, new THREE.BoxGeometry(0.13, 0.03, 0.04), beardMat, 0, 0.128, 0.13, 0.1, 0, 0);
    }
  }
  if (glasses) {
    for (const sx of [-1, 1]) {
      addMesh(head, new THREE.TorusGeometry(0.036, 0.007, 5, 12), goldMat, sx * 0.052, 0.175, 0.146).castShadow = false;
    }
    addMesh(head, new THREE.BoxGeometry(0.035, 0.008, 0.008), goldMat, 0, 0.178, 0.148).castShadow = false;
  }
  // hat
  if (hat && hat !== 'none') {
    const hatGroup = buildHat(hat, hatMat, bandMat, goldMat);
    hatGroup.position.y = 0.25;
    head.add(hatGroup);
    parts.hat = hatGroup;
  }

  // poncho (iconic draped cloth)
  if (poncho) {
    const ponchoMat = std(poncho, { roughness: 0.98, side: THREE.DoubleSide, map: ponchoMap });
    const profile = [
      new THREE.Vector2(0.20, 0.605), new THREE.Vector2(0.29, 0.53), new THREE.Vector2(0.405, 0.35),
      new THREE.Vector2(0.50, 0.14), new THREE.Vector2(0.56, -0.02), new THREE.Vector2(0.585, -0.075),
    ];
    const pg = new THREE.LatheGeometry(profile, 26);
    const pos = pg.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
      const ang = Math.atan2(x, z);
      const hem = clamp((0.2 - y) / 0.28, 0, 1);
      const r = Math.hypot(x, z);
      const wave = Math.sin(ang * 7 + 0.4) * 0.035 + Math.sin(ang * 3 - 0.8) * 0.02;
      const k = 1 + (wave * hem) / Math.max(r, 0.01);
      pos.setX(i, x * k);
      pos.setZ(i, z * k * 1.06);
      pos.setY(i, y + Math.sin(ang * 5 + 1.1) * 0.022 * hem);
    }
    pg.computeVertexNormals();
    const pm = addMesh(torso, pg, ponchoMat, 0, 0.0, 0);
    parts.poncho = pm;
  }

  // satchel
  if (satchel) {
    const bagMat = std(satchel === 2 ? '#8a6a45' : '#6e4b2d', { roughness: 0.8 });
    addMesh(torso, new THREE.BoxGeometry(0.25, 0.23, 0.11), bagMat, -0.235, 0.14, 0.02, 0, 0.25, 0.05);
    addMesh(torso, new THREE.BoxGeometry(0.26, 0.11, 0.125), bagMat, -0.24, 0.205, 0.03, 0, 0.25, 0.05);
    addMesh(torso, new THREE.BoxGeometry(0.045, 0.04, 0.02), goldMat, -0.268, 0.16, 0.092, 0, 0.25, 0);
    // cross strap
    addMesh(torso, new THREE.BoxGeometry(0.052, 0.82, 0.025), darkLeather, -0.02, 0.33, 0.156, 0, 0, -0.55);
    addMesh(torso, new THREE.BoxGeometry(0.052, 0.82, 0.025), darkLeather, -0.02, 0.33, -0.158, 0, 0, 0.55);
  }

  // belt + holster
  if (holster || gun) {
    const belt = addMesh(rig, new THREE.TorusGeometry(0.205, 0.034, 7, 20), darkLeather, 0, 1.0, 0, Math.PI / 2, 0, 0);
    belt.scale.set(1.0, 0.8, 1.0);
    addMesh(rig, new THREE.BoxGeometry(0.06, 0.055, 0.025), goldMat, 0, 1.0, 0.18);
    if (gun) {
      // cross-draw holster on right hip
      addMesh(rig, new THREE.BoxGeometry(0.075, 0.3, 0.12), darkLeather, 0.245, 0.86, 0.015, 0.08, 0, -0.12);
      addMesh(rig, new THREE.BoxGeometry(0.085, 0.06, 0.13), std('#6a4425', { roughness: 0.6 }), 0.265, 1.0, 0.015, 0.08, 0, -0.12);
    }
  }
  if (badge) {
    addMesh(torso, new THREE.CircleGeometry(0.035, 6), goldMat, 0.075, 0.4, 0.163).castShadow = false;
  }

  // arms
  function makeArm(side) {
    const s = side; // -1 left, +1 right
    const shoulder = new THREE.Group();
    shoulder.position.set(s * 0.268, 0.48, 0);
    torso.add(shoulder);
    const upper = addMesh(shoulder, new THREE.CapsuleGeometry(0.085, 0.21, 5, 9), coatMat, 0, -0.145, 0);
    upper.scale.set(1, 1, 0.92);
    const elbow = new THREE.Group();
    elbow.position.set(0, -0.32, 0);
    shoulder.add(elbow);
    addMesh(elbow, new THREE.CapsuleGeometry(0.07, 0.2, 5, 9), coatMat, 0, -0.135, 0);
    // cuff
    addMesh(elbow, new THREE.CylinderGeometry(0.077, 0.077, 0.055, 9), shirtMat, 0, -0.262, 0);
    // hand
    addMesh(elbow, new THREE.SphereGeometry(0.074, 9, 7), skinMat, 0, -0.345, 0.005).scale.set(0.92, 1.08, 0.92);
    return { shoulder, elbow };
  }
  const armL = makeArm(-1);
  const armR = makeArm(1);
  parts.armL = armL.shoulder; parts.foreL = armL.elbow;
  parts.armR = armR.shoulder; parts.foreR = armR.elbow;

  // revolver in right hand
  let muzzle = null;
  if (gun) {
    const gunGroup = new THREE.Group();
    gunGroup.position.set(0, -0.36, 0.03);
    armR.elbow.add(gunGroup);
    parts.gunGroup = gunGroup;
    // frame
    addMesh(gunGroup, new THREE.BoxGeometry(0.042, 0.13, 0.055), metalMat, 0, -0.05, 0.01);
    // cylinder
    addMesh(gunGroup, new THREE.CylinderGeometry(0.057, 0.057, 0.095, 12), metalMat, 0, -0.07, 0.0);
    // barrel
    addMesh(gunGroup, new THREE.CylinderGeometry(0.022, 0.025, 0.25, 9), metalMat, 0, -0.22, 0.0);
    addMesh(gunGroup, new THREE.BoxGeometry(0.018, 0.02, 0.03), metalMat, 0, -0.33, -0.012);
    // wood grip (points back toward body when aiming)
    const grip = addMesh(gunGroup, new THREE.BoxGeometry(0.05, 0.14, 0.06), std('#4a2b17', { roughness: 0.55 }), 0, 0.035, -0.035, -0.28, 0, 0);
    grip.castShadow = true;
    // trigger guard
    addMesh(gunGroup, new THREE.TorusGeometry(0.03, 0.008, 5, 10, Math.PI), metalMat, 0, -0.075, 0.06, 0, 0, Math.PI).castShadow = false;
    muzzle = new THREE.Object3D();
    muzzle.position.set(0, -0.35, 0.0);
    gunGroup.add(muzzle);
    parts.gun = gunGroup;
  }

  // legs
  function makeLeg(side) {
    const s = side;
    const hip = new THREE.Group();
    hip.position.set(s * 0.125, 0.94, 0);
    rig.add(hip);
    addMesh(hip, new THREE.CapsuleGeometry(0.108, 0.29, 5, 9), pantsMat, 0, -0.225, 0).scale.set(1, 1, 0.95);
    const knee = new THREE.Group();
    knee.position.set(0, -0.45, 0);
    hip.add(knee);
    addMesh(knee, new THREE.CapsuleGeometry(0.088, 0.3, 5, 9), pantsMat, 0, -0.2, 0);
    // boot shaft
    addMesh(knee, new THREE.CylinderGeometry(0.1, 0.105, 0.17, 10), bootMat, 0, -0.4, 0);
    // boot foot
    addMesh(knee, new THREE.BoxGeometry(0.18, 0.14, 0.33), bootMat, 0, -0.465, 0.065);
    addMesh(knee, new THREE.SphereGeometry(0.1, 9, 7), bootMat, 0, -0.46, 0.22).scale.set(0.9, 0.72, 1.1);
    // heel
    addMesh(knee, new THREE.BoxGeometry(0.16, 0.06, 0.1), bootMat, 0, -0.525, -0.06);
    // spur
    addMesh(knee, new THREE.TorusGeometry(0.035, 0.008, 5, 10), goldMat, 0, -0.47, -0.12, 0, 0, 0).castShadow = false;
    return { hip, knee };
  }
  const legL = makeLeg(-1);
  const legR = makeLeg(1);
  parts.legL = legL.hip; parts.shinL = legL.knee;
  parts.legR = legR.hip; parts.shinR = legR.knee;

  // long skirt / dress for townsfolk
  if (dress) {
    const dMat = std(dress, { roughness: 0.96, side: THREE.DoubleSide });
    const skirt = addMesh(rig, new THREE.CylinderGeometry(0.19, 0.43, 0.95, 16, 4, true), dMat, 0, 0.49, 0);
    const pos = skirt.geometry.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const y = pos.getY(i);
      if (y < -0.3) {
        const a = Math.atan2(pos.getX(i), pos.getZ(i));
        const r = 1 + Math.sin(a * 8) * 0.045;
        pos.setX(i, pos.getX(i) * r); pos.setZ(i, pos.getZ(i) * r);
      }
    }
    skirt.geometry.computeVertexNormals();
    parts.skirt = skirt;
    parts.legL.visible = false;
    parts.legR.visible = false;
  }

  root.traverse(o => { if (o.isMesh) { o.castShadow = true; } });

  const ch = {
    root, rig, parts, muzzle,
    anim: {
      phase: Math.random() * 6.28, walk: 0, aim: 0, ride: 0, recoil: 0, dead: 0, aimBlend: 0,
      idleOffset: Math.random() * 10, walkRate: 1,
    },
    config,
  };
  return ch;
}

export function triggerRecoil(ch) {
  if (ch) ch.anim.recoil = 1;
}

/**
 * Procedural animation for every humanoid.
 * opts: { speed: 0..1.5 (normalised locomotion), aiming: bool, mounted: bool, gallop: bool, time, dead: bool }
 */
export function updateHumanoid(ch, dt, opts = {}) {
  const a = ch.anim;
  const p = ch.parts;
  const time = opts.time || 0;
  const speed = opts.speed || 0;
  const mounted = !!opts.mounted;
  const aiming = !!opts.aiming;
  const dead = !!opts.dead;

  const targetWalk = clamp(speed, 0, 1.4);
  a.walk = damp(a.walk, targetWalk, 12, dt);
  a.aimBlend = damp(a.aimBlend, aiming ? 1 : 0, 16, dt);
  a.ride = damp(a.ride, mounted ? 1 : 0, 10, dt);
  a.recoil = damp(a.recoil, 0, 14, dt);
  a.dead = damp(a.dead, dead ? 1 : 0, dead ? 7.5 : 14, dt);

  const amp = Math.min(1.15, a.walk);
  if (speed > 0.03 && !mounted && !dead) {
    a.phase += dt * (4.2 + 4.6 * Math.min(1, speed)) * (0.8 + 0.2 * Math.min(1.4, speed));
  }
  const ph = a.phase;
  const sw = Math.sin(ph) * 0.72 * amp;
  const ride = a.ride;
  const aim = a.aimBlend * (1 - dead);
  const recoil = a.recoil;

  // ----- legs -----
  let lx = sw, rx = -sw;
  let lkn = 0.06 + Math.max(0, -Math.sin(ph - 0.35)) * 0.95 * amp;
  let rkn = 0.06 + Math.max(0, -Math.sin(ph + Math.PI - 0.35)) * 0.95 * amp;
  let lz = 0.02, rz = -0.02;
  if (p.legL.visible) {
    const rlx = lerp(lx, -0.78, ride), rrx = lerp(rx, -0.78, ride);
    const rlkn = lerp(lkn, 1.22, ride), rrkn = lerp(rkn, 1.22, ride);
    p.legL.rotation.set(rlx, 0, lerp(lz, -0.66, ride));
    p.legR.rotation.set(rrx, 0, lerp(rz, 0.66, ride));
    p.shinL.rotation.x = rlkn;
    p.shinR.rotation.x = rrkn;
  }

  // ----- torso -----
  const idle = Math.sin(time * 1.45 + a.idleOffset);
  p.torso.rotation.x = 0.07 * amp + 0.115 * ride + 0.02 * Math.sin(ph * 2) * amp - 0.04 * aim + 0.012 * idle * (1 - amp) - 0.02 * aim * ride;
  p.torso.rotation.y = -0.17 * aim + Math.sin(ph) * 0.07 * amp * (1 - aim);
  p.torso.rotation.z = Math.cos(ph) * 0.025 * amp + 0.03 * aim;
  p.torso.position.y = 0.96 + Math.abs(Math.sin(ph)) * 0.018 * amp;

  // ----- head -----
  p.head.rotation.x = -0.04 * ride + 0.04 * aim + Math.sin(time * 0.9 + a.idleOffset) * 0.025 * (1 - amp);
  p.head.rotation.y = Math.sin(time * 0.63 + a.idleOffset + 1.2) * 0.07 * (1 - amp);

  // ----- arms -----
  let alx = -Math.sin(ph) * 0.52 * amp + 0.02;
  let alz = 0.1 + 0.04 * ride;
  let alf = -0.28 - Math.max(0, Math.sin(ph)) * 0.3 * amp;
  let arx = Math.sin(ph) * 0.42 * amp + 0.02;
  let arz = -0.1 - 0.04 * ride;
  let arf = -0.6 - Math.max(0, -Math.sin(ph)) * 0.24 * amp;

  // riding: hands on reins
  alx = lerp(alx, -0.92, ride); arx = lerp(arx, -0.92, ride);
  alz = lerp(alz, 0.24, ride); arz = lerp(arz, -0.24, ride);
  alf = lerp(alf, -0.52, ride); arf = lerp(arf, -0.52, ride);

  // aiming: right arm thrust forward, left supporting
  arx = lerp(arx, -1.46 + recoil * 0.28, aim);
  arz = lerp(arz, -0.06, aim);
  arf = lerp(arf, -0.05 + recoil * 0.12, aim);
  alx = lerp(alx, -1.19 - recoil * 0.18, aim * (1 - ride * 0.55));
  alz = lerp(alz, 0.5, aim * (1 - ride * 0.55));
  alf = lerp(alf, -0.55, aim * (1 - ride * 0.55));

  p.armL.rotation.set(alx, 0, alz);
  p.foreL.rotation.x = alf;
  p.armR.rotation.set(arx, 0, arz);
  p.foreR.rotation.x = arf;

  if (p.poncho) {
    p.poncho.rotation.x = -0.03 * amp - 0.06 * ride + Math.sin(ph * 2) * 0.02 * amp + Math.sin(time * 1.6 + a.idleOffset) * 0.012 * (1 - amp);
    p.poncho.rotation.z = Math.sin(time * 1.1 + a.idleOffset) * 0.018 + Math.sin(ph) * 0.025 * amp;
  }
  if (p.skirt) {
    p.skirt.rotation.z = Math.sin(ph) * 0.03 * amp;
    p.skirt.rotation.x = Math.sin(ph * 2) * 0.015 * amp;
  }

  // ----- root / rig (bob + death) -----
  ch.rig.position.y = Math.abs(Math.sin(ph)) * 0.035 * amp + 0.012 * Math.sin(time * 2.1 + a.idleOffset) * ride;
  ch.rig.rotation.x = -a.dead * Math.PI * 0.5;
  ch.rig.rotation.z = a.dead * 0.1 * Math.sin(a.dead * 2.0);
  ch.rig.position.z = -a.dead * 0.25 * ch.rig.scale.x;
  ch.rig.position.y += a.dead * 0.14;
  if (p.gunGroup) p.gunGroup.visible = a.dead < 0.4;
}

/* ------------------------------------------------------------------ */
/*  Horse                                                              */
/* ------------------------------------------------------------------ */

export function createHorse({ blanketMap = null } = {}) {
  const root = new THREE.Group();
  const rig = new THREE.Group();
  root.add(rig);

  const coatMat = std('#633c22', { roughness: 0.48, metalness: 0.02 });
  const coatDark = std('#33200f', { roughness: 0.62 });
  const maneMat = std('#150e0a', { roughness: 0.82 });
  const hoofMat = std('#181410', { roughness: 0.5 });
  const leatherMat = std('#56341e', { roughness: 0.55 });
  const leatherDark = std('#2b1a10', { roughness: 0.55 });
  const blanketMat = std('#ffffff', { roughness: 0.95, map: blanketMap });
  const metalMat = std('#b89a54', { roughness: 0.35, metalness: 0.85 });
  const creamMat = std('#d8c7a4', { roughness: 0.95 });
  const parts = {};

  // body
  const body = addMesh(rig, new THREE.SphereGeometry(0.62, 22, 16), coatMat, 0, 1.44, 0);
  body.scale.set(0.78, 0.8, 1.72);
  const chest = addMesh(rig, new THREE.SphereGeometry(0.54, 18, 14), coatMat, 0, 1.46, 0.7);
  chest.scale.set(0.82, 0.92, 0.92);
  const rump = addMesh(rig, new THREE.SphereGeometry(0.6, 18, 14), coatMat, 0, 1.48, -0.66);
  rump.scale.set(0.84, 0.86, 0.94);
  // subtle muscle shadows (darker underbelly)
  const belly = addMesh(rig, new THREE.SphereGeometry(0.5, 14, 10), coatDark, 0, 1.2, 0.02);
  belly.scale.set(0.7, 0.55, 1.55);

  // neck
  const neck = new THREE.Group();
  neck.position.set(0, 1.64, 0.78);
  rig.add(neck);
  parts.neck = neck;
  const neckMesh = addMesh(neck, new THREE.CapsuleGeometry(0.235, 0.62, 7, 12), coatMat, 0, 0.35, 0);
  neckMesh.scale.set(0.84, 1, 0.98);
  // mane along the crest of the neck (back side, -Z local)
  const manePositions = [
    [0.0, 0.16, -0.19, 0.24], [0.0, 0.3, -0.2, 0.28], [0.0, 0.45, -0.2, 0.3],
    [0.0, 0.6, -0.185, 0.28], [0.0, 0.74, -0.16, 0.24], [0.0, 0.86, -0.11, 0.22],
  ];
  for (const [mx, my, mz, mlen] of manePositions) {
    const tuft = addMesh(neck, new THREE.ConeGeometry(0.07, mlen, 6), maneMat, mx, my, mz, -0.3, 0, 0);
    tuft.scale.set(0.75, 1, 1.2);
  }
  // head
  const head = new THREE.Group();
  head.position.set(0, 0.79, 0.02);
  head.rotation.x = -0.95;
  neck.add(head);
  parts.head = head;
  const skull = addMesh(head, new THREE.SphereGeometry(0.26, 18, 14), coatMat, 0, 0.0, 0.1);
  skull.scale.set(0.74, 0.92, 1.08);
  const muzzle = addMesh(head, new THREE.CapsuleGeometry(0.15, 0.3, 6, 12), coatMat, 0, -0.065, 0.39, Math.PI / 2, 0, 0);
  muzzle.scale.set(0.82, 1, 0.84);
  const nose = addMesh(head, new THREE.SphereGeometry(0.135, 12, 9), coatDark, 0, -0.075, 0.56);
  nose.scale.set(0.82, 0.8, 0.72);
  // nostrils
  for (const sx of [-1, 1]) addMesh(head, new THREE.SphereGeometry(0.028, 6, 5), std('#070606', { roughness: 0.4 }), sx * 0.062, -0.045, 0.635).castShadow = false;
  // blaze (white mark)
  const blaze = addMesh(head, new THREE.CapsuleGeometry(0.034, 0.3, 4, 7), creamMat, 0, 0.055, 0.36, -0.72, 0, 0);
  blaze.scale.set(0.95, 1, 0.35);
  // eyes
  for (const sx of [-1, 1]) {
    addMesh(head, new THREE.SphereGeometry(0.04, 8, 6), std('#080605', { roughness: 0.25 }), sx * 0.175, 0.055, 0.16).castShadow = false;
    addMesh(head, new THREE.SphereGeometry(0.012, 6, 5), std('#d9cdb6', { roughness: 0.2 }), sx * 0.204, 0.07, 0.175).castShadow = false;
  }
  // ears
  for (const sx of [-1, 1]) {
    addMesh(head, new THREE.ConeGeometry(0.055, 0.19, 7), coatMat, sx * 0.125, 0.27, 0.02, 0.1, 0, sx * -0.22);
  }
  // forelock
  addMesh(head, new THREE.ConeGeometry(0.07, 0.2, 6), maneMat, 0, 0.2, 0.18, 1.05, 0, 0);
  // bridle
  const noseband = addMesh(head, new THREE.TorusGeometry(0.158, 0.019, 6, 20), leatherDark, 0, -0.06, 0.42);
  noseband.scale.set(0.86, 0.92, 1.0);
  const browband = addMesh(head, new THREE.TorusGeometry(0.2, 0.017, 6, 20), leatherDark, 0, 0.07, 0.16, 0.2, 0, 0);
  browband.scale.set(0.86, 1, 1);
  for (const sx of [-1, 1]) {
    addMesh(head, new THREE.BoxGeometry(0.025, 0.045, 0.62), leatherDark, sx * 0.178, 0.0, 0.34, 0.08, 0, 0);
    addMesh(head, new THREE.TorusGeometry(0.036, 0.01, 5, 12), metalMat, sx * 0.192, -0.05, 0.38, 0, Math.PI / 2, 0).castShadow = false;
  }
  // bit
  addMesh(head, new THREE.CylinderGeometry(0.018, 0.018, 0.39, 8), metalMat, 0, -0.12, 0.43, 0, 0, Math.PI / 2).castShadow = false;

  // saddle blanket
  const blanketTop = addMesh(rig, new THREE.BoxGeometry(1.0, 0.05, 1.02), blanketMat, 0, 1.935, 0.02);
  blanketTop.castShadow = true;
  for (const sx of [-1, 1]) {
    const flap = addMesh(rig, new THREE.BoxGeometry(0.035, 0.34, 0.98), blanketMat, sx * 0.505, 1.82, 0.02, 0, 0, sx * -0.13);
    flap.castShadow = true;
  }
  // saddle
  const seat = addMesh(rig, new THREE.SphereGeometry(0.3, 16, 12), leatherMat, 0, 1.975, 0.02);
  seat.scale.set(1.0, 0.33, 1.42);
  const cantle = addMesh(rig, new THREE.BoxGeometry(0.43, 0.2, 0.09), leatherMat, 0, 2.07, -0.4, -0.3, 0, 0);
  cantle.castShadow = true;
  // pommel & horn
  addMesh(rig, new THREE.CylinderGeometry(0.032, 0.05, 0.18, 8), leatherMat, 0, 2.1, 0.42);
  addMesh(rig, new THREE.CylinderGeometry(0.07, 0.085, 0.045, 12), leatherMat, 0, 2.19, 0.44, Math.PI / 2, 0, 0);
  for (const sx of [-1, 1]) {
    const skirt = addMesh(rig, new THREE.BoxGeometry(0.045, 0.3, 0.52), leatherMat, sx * 0.47, 1.86, 0.02, 0, 0, sx * -0.16);
    skirt.castShadow = true;
    // stirrup leather & stirrup
    addMesh(rig, new THREE.BoxGeometry(0.035, 0.46, 0.055), leatherDark, sx * 0.52, 1.7, 0.08, 0, 0, sx * -0.06);
    addMesh(rig, new THREE.TorusGeometry(0.075, 0.02, 6, 14), metalMat, sx * 0.545, 1.43, 0.08, 0, Math.PI / 2, 0);
    // saddle bags
    const bag = addMesh(rig, new THREE.BoxGeometry(0.17, 0.34, 0.44), std('#684324', { roughness: 0.68 }), sx * 0.53, 1.7, -0.34, 0, 0, sx * -0.05);
    bag.castShadow = true;
    addMesh(rig, new THREE.BoxGeometry(0.185, 0.15, 0.45), std('#754925', { roughness: 0.62 }), sx * 0.55, 1.8, -0.34, 0, 0, sx * -0.05);
    addMesh(rig, new THREE.BoxGeometry(0.03, 0.055, 0.05), metalMat, sx * 0.642, 1.75, -0.34);
  }
  // bedroll behind saddle
  const roll = addMesh(rig, new THREE.CylinderGeometry(0.1, 0.1, 0.86, 12), creamMat, 0, 2.05, -0.58, 0, 0, Math.PI / 2);
  roll.castShadow = true;
  for (const sx of [-1, 1]) {
    addMesh(rig, new THREE.TorusGeometry(0.105, 0.018, 5, 14), leatherDark, sx * 0.25, 2.05, -0.58, 0, Math.PI / 2, 0);
  }

  // tail
  const tail = new THREE.Group();
  tail.position.set(0, 1.62, -1.12);
  tail.rotation.x = 0.38;
  rig.add(tail);
  parts.tail = tail;
  addMesh(tail, new THREE.CapsuleGeometry(0.105, 0.28, 5, 9), maneMat, 0, -0.19, 0);
  addMesh(tail, new THREE.CapsuleGeometry(0.092, 0.3, 5, 9), maneMat, 0, -0.48, -0.025);
  addMesh(tail, new THREE.CapsuleGeometry(0.065, 0.32, 5, 9), maneMat, 0, -0.77, -0.07);

  // legs
  const legDefs = [
    { name: 'FL', x: -0.285, y: 1.23, z: 0.66 }, { name: 'FR', x: 0.285, y: 1.23, z: 0.66 },
    { name: 'BL', x: -0.305, y: 1.25, z: -0.68 }, { name: 'BR', x: 0.305, y: 1.25, z: -0.68 },
  ];
  parts.legs = {};
  for (const d of legDefs) {
    const hip = new THREE.Group();
    hip.position.set(d.x, d.y, d.z);
    rig.add(hip);
    addMesh(hip, new THREE.CapsuleGeometry(0.135, 0.36, 5, 10), coatMat, 0, -0.25, 0).scale.set(0.85, 1, 1);
    const knee = new THREE.Group();
    knee.position.set(0, -0.5, 0);
    hip.add(knee);
    addMesh(knee, new THREE.CapsuleGeometry(0.087, 0.36, 5, 9), coatMat, 0, -0.23, 0).scale.set(0.9, 1, 1.05);
    addMesh(knee, new THREE.CylinderGeometry(0.1, 0.12, 0.11, 10), hoofMat, 0, -0.49, 0.012);
    parts.legs[d.name] = { hip, knee, baseY: d.y };
  }

  const horse = {
    root, rig, parts,
    anim: { phase: 0, amp: 0, speed: 0, time: 0, gait: 0 },
  };
  return horse;
}

/** speed01: 0 idle → 1 walk-ish → 2 full gallop. */
export function updateHorse(horse, dt, speed01 = 0, time = 0) {
  const a = horse.anim;
  const p = horse.parts;
  a.speed = damp(a.speed, speed01, 6, dt);
  const s = a.speed;
  const amp = clamp(s, 0, 1.25);
  a.time = time;
  if (s > 0.02) a.phase += dt * (3.0 + s * 9.6);
  const ph = a.phase;
  const L = p.legs;
  // gallop phases: front pair, hind pair offset
  const swing = 0.78 * Math.min(1, amp);
  const legPose = (leg, phaseOff, isHind) => {
    const a1 = Math.sin(ph + phaseOff);
    const lift = Math.max(0, Math.cos(ph + phaseOff + (isHind ? 0.3 : -0.15)));
    leg.hip.rotation.x = a1 * swing * (isHind ? 0.9 : 1.0) - 0.02 * amp;
    leg.knee.rotation.x = 0.08 + lift * (isHind ? 1.45 : 1.15) * Math.min(1, amp * 1.15);
  };
  legPose(L.FL, 0.0, false);
  legPose(L.FR, 0.55, false);
  legPose(L.BL, Math.PI, true);
  legPose(L.BR, Math.PI + 0.62, true);

  // body bob & suspension
  p.neck.rotation.x = 0.06 + Math.sin(ph * 2 + 0.8) * 0.09 * Math.min(1, amp) + Math.sin(time * 1.1) * 0.025 * (1 - Math.min(1, amp));
  p.head.rotation.x = -0.95 + Math.sin(time * 1.3 + 0.4) * 0.05 * (1 - Math.min(1, amp)) + Math.sin(ph * 2) * 0.06 * Math.min(1, amp);
  p.head.rotation.z = Math.sin(time * 0.8) * 0.025;
  p.tail.rotation.x = 0.38 + Math.sin(ph * 2 + 0.5) * 0.22 * Math.min(1, amp);
  p.tail.rotation.z = Math.sin(time * 1.7) * 0.22 + Math.sin(ph) * 0.12 * Math.min(1, amp);
  horse.rig.position.y = Math.abs(Math.sin(ph + 0.4)) * 0.075 * Math.min(1, amp) - 0.02 * Math.min(1, amp);
  horse.rig.position.z = Math.sin(ph + 0.2) * 0.045 * Math.min(1, amp);
  horse.rig.rotation.x = Math.sin(ph + 1.1) * 0.035 * Math.min(1, amp);
  horse.rig.rotation.z = Math.sin(ph * 0.5) * 0.018 * Math.min(1, amp);
}

/* ------------------------------------------------------------------ */
/*  Health bar sprite                                                  */
/* ------------------------------------------------------------------ */

export function createHealthBar() {
  const W = 128, H = 36;
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const ctx = c.getContext('2d');
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.SpriteMaterial({ map: tex, depthTest: false, depthWrite: false, transparent: true, toneMapped: false });
  const sprite = new THREE.Sprite(mat);
  sprite.scale.set(1.25, 0.34, 1);
  sprite.renderOrder = 30;
  sprite.visible = false;
  let lastName = '';
  function update(ratio, name = '', boss = false) {
    const key = ratio.toFixed(2) + '|' + name + '|' + boss;
    if (key === lastName) return;
    lastName = key;
    ctx.clearRect(0, 0, W, H);
    const pad = 3;
    const y0 = 13;
    const bh = H - y0 - pad;
    ctx.fillStyle = 'rgba(12,9,7,0.82)';
    ctx.fillRect(pad, y0, W - pad * 2, bh);
    ctx.strokeStyle = boss ? '#d8a34a' : 'rgba(236,215,176,0.9)';
    ctx.lineWidth = boss ? 2.5 : 1.6;
    ctx.strokeRect(pad, y0, W - pad * 2, bh);
    const bw = W - pad * 2 - 4;
    const fillW = Math.max(0, bw * clamp(ratio, 0, 1));
    const g = ctx.createLinearGradient(pad + 2, 0, pad + 2 + bw, 0);
    if (boss) { g.addColorStop(0, '#c4422d'); g.addColorStop(1, '#f0a23e'); }
    else { g.addColorStop(0, '#b83226'); g.addColorStop(0.6, '#db5a37'); g.addColorStop(1, '#f0a04b'); }
    ctx.fillStyle = g;
    ctx.fillRect(pad + 2, y0 + 2, fillW, bh - 4);
    ctx.fillStyle = 'rgba(255,255,255,0.22)';
    ctx.fillRect(pad + 2, y0 + 2, fillW, 3);
    if (name) {
      ctx.font = '600 12px Oswald, Arial Narrow, sans-serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
      ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(10,8,6,0.9)';
      ctx.strokeText(name, W / 2, 12);
      ctx.fillStyle = boss ? '#f3d18a' : '#f1e4cb';
      ctx.fillText(name, W / 2, 12);
    }
    tex.needsUpdate = true;
  }
  return { sprite, update };
}
