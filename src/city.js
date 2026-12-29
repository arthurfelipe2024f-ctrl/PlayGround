import * as THREE from 'three';
import { makeRng, TAU } from './util.js';
import {
  createCobbleTexture, createWoodTexture, createSoftParticleTexture, createGlowTexture, createBlanketTexture,
} from './art.js';
import { createSky } from './sky.js';
import {
  createBuilding, createDeciduousTree, createStreetLamp, createUtilityPole, createCrateProp, createBarrelProp,
  createBench, addWire,
} from './citykit.js';
import { createTrolleySystem } from './trolley.js';
import { createSpalding, SPALDING_CORNER } from './spalding.js';
import { createStatue } from './statue.js';
import { createObjectiveMarker, createTracerPool, createParticlePool, createMuzzleFlash } from './fx.js';
import { createMountainRange } from './valley.js';
import { createHorse, updateHorse } from './character.js';

export const CITY_SPAWN = { x: 0, z: 25.4 };
export const CITY_BOUNDS = { minX: -20.2, maxX: 20.2, minZ: -19.0, maxZ: 28.4 };
export const CITY_EXIT = { x: -14.6, z: -17.0 };
export const STATUE_POS = { x: -9.0, z: 13.2 };

/* Enemy outposts around the plaza (world x/z, heading) */
export const CITY_ENEMIES = [
  { x: 7.8, z: 10.6, heading: 2.2, kind: 'gunman', name: 'Pistoleiro Corvo' },
  { x: -14.6, z: 3.6, heading: 1.2, kind: 'gunman', name: 'Vigia Corvo' },
  { x: 13.4, z: -4.6, heading: -1.4, kind: 'scout', name: 'Batedor Corvo' },
  { x: -4.4, z: -6.8, heading: 0.4, kind: 'gunman', name: 'Pistoleiro Corvo' },
  { x: 15.6, z: 12.8, heading: -1.9, kind: 'bruiser', name: 'Capanga Corvo' },
  { x: 5.0, z: -11.4, heading: 0.15, kind: 'boss', name: 'Capitão Silas Corvo' },
];

const BUILDINGS = [
  // ---- west row (fronts face +X) ----
  {
    x: -26.2, z: -12.6, w: 9.6, d: 9, h: 12.8, rotY: Math.PI / 2, roofColor: '#46535b',
    front: {
      base: '#c9b28f', trim: '#f2e4c8', accent: '#234f4a', sign: 'BANCO DA FRONTEIRA', sub: 'BANCO DA FRONTEIRA',
      shops: ['BANCO', 'CÂMBIO', 'COFRE'], floors: 2, bays: 3, awning: true,
    },
  },
  {
    x: -26.2, z: -1.6, w: 11.2, d: 9, h: 15.0, rotY: Math.PI / 2, roofColor: '#3f4a52', coattails: true,
    front: {
      base: '#ccb693', trim: '#f4e6cb', accent: '#7c2c22', sign: 'HOTEL SAINT VALE', sub: 'HOTEL SAINT VALE',
      shops: ['HOTEL', 'CIDADES', 'BAR'], floors: 3, bays: 4, awning: true,
    },
  },
  {
    x: -26.2, z: 9.8, w: 10.6, d: 9, h: 12.1, rotY: Math.PI / 2, roofColor: '#434d55',
    front: {
      base: '#bda887', trim: '#ecdfc4', accent: '#5c3a22', sign: 'TABERNA DO COYOTE', sub: 'TABERNA DO COYOTE',
      shops: ['TABERNA', 'WHISKEY', 'JOGOS'], floors: 2, bays: 4, awning: true,
    },
  },
  {
    x: -26.2, z: 21.2, w: 11.0, d: 9, h: 13.4, rotY: Math.PI / 2, roofColor: '#3e4a50',
    front: {
      base: '#cdbb9a', trim: '#f1e5cd', accent: '#38583a', sign: 'ARMAZÉM GERAL', sub: 'ARMAZÉM GERAL',
      shops: ['ARMAZÉM', 'FERRAGENS', 'SELARIA'], floors: 3, bays: 4, awning: true,
    },
  },
  // ---- east row (fronts face -X) ----
  {
    x: 26.2, z: -10.6, w: 10.6, d: 9, h: 13.8, rotY: -Math.PI / 2, roofColor: '#434e56',
    front: {
      base: '#c6b390', trim: '#efe2c7', accent: '#2c4c64', sign: 'CORREIO & JORNAL', sub: 'CORREIO & JORNAL',
      shops: ['CORREIO', 'TELÉGRAFO', 'JORNAL'], floors: 2, bays: 4, awning: true,
    },
  },
  {
    x: 26.2, z: 0.8, w: 12.2, d: 9, h: 15.4, rotY: -Math.PI / 2, roofColor: '#3d4851', coattails: true,
    front: {
      base: '#d1be9d', trim: '#f5e8ce', accent: '#7b2b33', sign: 'CASA BEAULIEU', sub: 'CASA BEAULIEU',
      shops: ['MODAS', 'PERFUMES', 'JOIAS'], floors: 3, bays: 4, awning: true,
    },
  },
  {
    x: 26.2, z: 12.2, w: 10.8, d: 9, h: 12.3, rotY: -Math.PI / 2, roofColor: '#46515a',
    front: {
      base: '#c4af8c', trim: '#eee0c5', accent: '#85581f', sign: 'MERCEARIA DO VALE', sub: 'MERCEARIA DO VALE',
      shops: ['FRUTAS', 'GRÃOS', 'QUEIJOS'], floors: 2, bays: 4, awning: true,
    },
  },
  {
    x: 26.2, z: 23.2, w: 11.4, d: 9, h: 14.0, rotY: -Math.PI / 2, roofColor: '#3f4a52',
    front: {
      base: '#cab795', trim: '#f1e4ca', accent: '#473c66', sign: 'HOSPEDARIA DO SOL', sub: 'HOSPEDARIA DO SOL',
      shops: ['QUARTOS', 'BANHOS', 'CAFÉ'], floors: 3, bays: 4, awning: true,
    },
  },
  // ---- south row (behind spawn, fronts face -Z / north) ----
  {
    x: -10.8, z: 34.0, w: 14.5, d: 9, h: 12.2, rotY: Math.PI, roofColor: '#455057',
    front: {
      base: '#bfaa86', trim: '#eddfc4', accent: '#5a3b25', sign: 'ESTÁBULO REAL', sub: 'ESTÁBULO REAL',
      shops: ['ESTÁBULO', 'FERREIRO', 'SELIM', 'CARROÇAS', 'FENO'], floors: 2, bays: 5, awning: true,
    },
  },
  {
    x: 10.8, z: 34.0, w: 14.5, d: 9, h: 13.4, rotY: Math.PI, roofColor: '#3f4952', coattails: true,
    front: {
      base: '#ccb794', trim: '#f3e5ca', accent: '#6d2330', sign: 'TEATRO ÓPERA', sub: 'TEATRO ÓPERA',
      shops: ['TEATRO', 'BILHETERIA', 'CASSINO', 'BALCÃO', 'CAMARINS'], floors: 3, bays: 5, awning: true,
    },
  },
  // ---- north-west block (front faces +Z / south) ----
  {
    x: -12.2, z: -25.2, w: 15.6, d: 10, h: 15.2, rotY: 0, roofColor: '#45515a',
    front: {
      base: '#cbb896', trim: '#f1e3c8', accent: '#364c3c', sign: 'PREFEITURA DE SAINT VALE', sub: 'PREFEITURA DE SAINT VALE',
      shops: ['PREFEITURA', 'CARTÓRIO', 'DELEGACIA', 'TESOURARIA', 'ARQUIVO'], floors: 3, bays: 5, awning: false,
    },
  },
];

function addWarmHalo(scene, x, y, z, scale = 2.6, color = 0xffc678, opacity = 0.35) {
  const tex = createGlowTexture('rgba(255,225,160,1)', 'rgba(255,160,60,0)');
  const mat = new THREE.SpriteMaterial({ map: tex, color, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false });
  const s = new THREE.Sprite(mat);
  s.position.set(x, y, z);
  s.scale.set(scale, scale, 1);
  scene.add(s);
  return s;
}

export function buildCity() {
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0xc3d6e2, 0.0021);
  const camera = new THREE.PerspectiveCamera(56, 1, 0.1, 1700);
  const colliders = [];

  // ---------------- sky & lights ----------------
  const sunDir = new THREE.Vector3(-0.46, 0.66, 0.52).normalize();
  const sky = createSky({
    sunDir, coverage: 0.56, wind: 0.005,
    zenith: '#1d58a4', horizon: '#a6c7e3', haze: '#ece2d0', sun: '#fff0cb',
    cloudLit: '#fffaf0', cloudShade: '#97a6ba', radius: 1100,
  });
  scene.add(sky.mesh);

  const hemi = new THREE.HemisphereLight(0xc6ddff, 0x7c6a4e, 1.08);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xffeecf, 3.3);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.near = 1;
  sun.shadow.camera.far = 210;
  sun.shadow.camera.left = -42; sun.shadow.camera.right = 42;
  sun.shadow.camera.top = 42; sun.shadow.camera.bottom = -42;
  sun.shadow.bias = -0.0006;
  sun.shadow.normalBias = 0.035;
  scene.add(sun);
  scene.add(sun.target);
  const ambient = new THREE.AmbientLight(0xa3b8d6, 0.24);
  scene.add(ambient);
  function setShadowFocus(x, z) {
    sun.position.set(x + sunDir.x * 90, sunDir.y * 90, z + sunDir.z * 90);
    sun.target.position.set(x, 0, z);
    sun.target.updateMatrixWorld();
  }
  setShadowFocus(0, 4);

  // ---------------- ground ----------------
  const farGround = new THREE.Mesh(
    new THREE.PlaneGeometry(420, 420),
    new THREE.MeshStandardMaterial({ color: 0x77834e, roughness: 1 }),
  );
  farGround.rotation.x = -Math.PI / 2;
  farGround.position.set(0, -0.07, 0);
  farGround.receiveShadow = true;
  scene.add(farGround);

  const cobbleTex = createCobbleTexture();
  cobbleTex.repeat.set(10, 9);
  const plaza = new THREE.Mesh(
    new THREE.PlaneGeometry(88, 72),
    new THREE.MeshStandardMaterial({ map: cobbleTex, color: 0xd8d0c2, roughness: 0.94 }),
  );
  plaza.rotation.x = -Math.PI / 2;
  plaza.position.set(0, 0.0, 3);
  plaza.receiveShadow = true;
  scene.add(plaza);

  // sidewalks (raised stone)
  const walkMat = new THREE.MeshStandardMaterial({ color: 0xbfb29d, roughness: 0.92 });
  const curbMat = new THREE.MeshStandardMaterial({ color: 0x9d9384, roughness: 0.95 });
  function sidewalk(x, z, w, d) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.14, d), walkMat);
    m.position.set(x, 0.07, z); m.receiveShadow = true; m.castShadow = true; scene.add(m);
    return m;
  }
  sidewalk(-20.35, 4.6, 2.5, 47.4);
  sidewalk(20.35, 4.6, 2.5, 47.4);
  sidewalk(0, -19.85, 43.2, 2.1);
  // curbs
  for (const sx of [-1, 1]) {
    const curb = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.19, 47.4), curbMat);
    curb.position.set(sx * 19.05, 0.095, 4.6); curb.receiveShadow = true; scene.add(curb);
  }
  const curbN = new THREE.Mesh(new THREE.BoxGeometry(43.2, 0.19, 0.2), curbMat);
  curbN.position.set(0, 0.095, -18.75); curbN.receiveShadow = true; scene.add(curbN);

  // circular stone apron around the statue
  const apron = new THREE.Mesh(new THREE.CircleGeometry(4.4, 40), new THREE.MeshStandardMaterial({ color: 0xb8ae9d, roughness: 0.9 }));
  apron.rotation.x = -Math.PI / 2; apron.position.set(STATUE_POS.x, 0.028, STATUE_POS.z); apron.receiveShadow = true; scene.add(apron);
  const apronRing = new THREE.Mesh(new THREE.RingGeometry(4.4, 4.72, 44), new THREE.MeshStandardMaterial({ color: 0x8f8676, roughness: 0.92 }));
  apronRing.rotation.x = -Math.PI / 2; apronRing.position.set(STATUE_POS.x, 0.035, STATUE_POS.z); apronRing.receiveShadow = true; scene.add(apronRing);

  // ---------------- hero buildings ----------------
  const spalding = createSpalding();
  scene.add(spalding.group);
  colliders.push({ type: 'circle', x: SPALDING_CORNER.x, z: SPALDING_CORNER.z, r: 3.82 });

  const statue = createStatue();
  statue.position.set(STATUE_POS.x, 0.04, STATUE_POS.z);
  scene.add(statue);
  colliders.push({ type: 'circle', x: STATUE_POS.x, z: STATUE_POS.z, r: 2.15 });

  for (const b of BUILDINGS) {
    const bld = createBuilding(b);
    scene.add(bld);
  }

  // ---------------- trees ----------------
  const treeDefs = [
    [-14.7, 8.2, 1.12, 11], [14.4, 17.0, 1.0, 23], [-16.0, 23.7, 0.94, 37],
    [15.2, -7.4, 1.0, 51], [-6.4, 22.3, 0.86, 67], [9.8, 22.6, 0.84, 79],
  ];
  for (const [x, z, s, seed] of treeDefs) {
    const t = createDeciduousTree(seed, s);
    t.position.set(x, 0, z);
    t.rotation.y = seed * 1.3;
    scene.add(t);
    colliders.push({ type: 'circle', x, z, r: 0.55 * s });
  }
  // background trees outside the plaza
  const bgSpots = [
    [-37, 31, 1.25], [-29, 37, 1.1], [-8, 42, 1.15], [12, 41, 1.2], [30, 35, 1.15],
    [38, 14, 1.3], [40, -12, 1.2], [-39, 12, 1.25], [-40, -8, 1.2], [-34, -36, 1.1],
    [-13, -38, 1.15], [16, -41, 1.2], [36, -34, 1.15], [-42, 38, 1.1], [21, 45, 1.1],
    [-22, 47, 1.2], [44, 32, 1.1], [-48, 22, 1.15],
  ];
  for (let i = 0; i < bgSpots.length; i++) {
    const [x, z, s] = bgSpots[i];
    const t = createDeciduousTree(101 + i * 7, s);
    t.position.set(x, -0.05, z); t.rotation.y = i * 1.7; scene.add(t);
  }

  // ---------------- lamps, poles & wires ----------------
  const lampSpots = [
    [-20.4, -13.4], [-20.4, 1.2], [-20.4, 15.4], [-20.4, 26.9],
    [20.4, -14.8], [20.4, -0.4], [20.4, 12.6], [20.4, 26.9],
  ];
  for (const [x, z] of lampSpots) {
    const lamp = createStreetLamp(1.0);
    lamp.position.set(x, 0.0, z);
    lamp.rotation.y = x < 0 ? 0.0 : Math.PI;
    scene.add(lamp);
    colliders.push({ type: 'circle', x, z, r: 0.38 });
    addWarmHalo(scene, x, 4.1, z, 1.6, 0xffc27a, 0.18);
  }

  const polePosts = [
    [-20.9, 27.6], [-20.9, 6.0], [-20.9, -18.6],
    [20.9, 27.6], [20.9, 6.0], [20.9, -18.6],
  ];
  const poleTops = [];
  for (const [x, z] of polePosts) {
    const p = createUtilityPole(10.4);
    p.position.set(x, 0, z);
    scene.add(p);
    colliders.push({ type: 'circle', x, z, r: 0.36 });
    poleTops.push(new THREE.Vector3(x, 10.4, z));
  }
  for (const offset of [-1.15, 1.15]) {
    addWire(scene, new THREE.Vector3(-20.9 + offset, 10.02, 27.6), new THREE.Vector3(-20.9 + offset, 10.02, 6.0), 1.1);
    addWire(scene, new THREE.Vector3(-20.9 + offset, 10.02, 6.0), new THREE.Vector3(-20.9 + offset, 10.02, -18.6), 1.35);
    addWire(scene, new THREE.Vector3(20.9 + offset, 10.02, 27.6), new THREE.Vector3(20.9 + offset, 10.02, 6.0), 1.1);
    addWire(scene, new THREE.Vector3(20.9 + offset, 10.02, 6.0), new THREE.Vector3(20.9 + offset, 10.02, -18.6), 1.35);
  }
  addWire(scene, new THREE.Vector3(-20.9, 9.25, 6.0), new THREE.Vector3(20.9, 9.25, 6.0), 1.6);
  addWire(scene, new THREE.Vector3(-20.9, 9.25, -18.6), new THREE.Vector3(20.9, 9.25, -18.6), 1.3);

  // ---------------- props ----------------
  const woodTex = createWoodTexture('#6d4a2c');
  // crates & barrels
  const crateSpots = [
    [-18.7, 6.5, 0.95, 0.35], [-18.85, 5.5, 0.62, 0.95], [18.7, 13.6, 0.9, 0.2], [18.9, 14.7, 0.7, 0.75],
    [-18.75, -12.7, 0.85, 0.5], [18.8, -12.1, 0.8, 0.9], [-18.85, 24.6, 0.9, 0.1],
  ];
  for (const [x, z, s, ry] of crateSpots) {
    const c = createCrateProp(s, woodTex);
    c.position.set(x, 0.14, z); c.rotation.y = ry; scene.add(c);
    colliders.push({ type: 'circle', x, z, r: s * 0.62 });
  }
  // stack a small crate on the first one
  {
    const top = createCrateProp(0.58, woodTex);
    top.position.set(-18.55, 0.14 + 0.95 * 0.86, 6.4); top.rotation.y = 0.8; scene.add(top);
  }
  const barrelSpots = [
    [-18.85, 20.4, 0.3], [-18.25, 21.3, 1.1], [18.9, 3.2, 0.4], [18.25, 4.15, 1.0],
    [18.9, -4.9, 0.15], [-18.9, -7.4, 0.65], [18.85, 20.4, 0.8], [-18.9, 13.1, 0.2],
  ];
  for (const [x, z, ry] of barrelSpots) {
    const b = createBarrelProp();
    b.position.set(x, 0.12, z); b.rotation.y = ry; scene.add(b);
    colliders.push({ type: 'circle', x, z, r: 0.48 });
  }
  // benches around the statue
  const benchSpots = [
    [-13.3, 10.5, Math.atan2(4.3, 2.7)], [-4.4, 10.7, Math.atan2(-4.6, 2.5)],
    [-5.1, 17.1, Math.atan2(-3.9, -3.9)], [-12.9, 17.2, Math.atan2(3.9, -4.0)],
  ];
  for (const [x, z, ry] of benchSpots) {
    const b = createBench();
    b.position.set(x, 0.01, z); b.rotation.y = ry; scene.add(b);
    colliders.push({ type: 'circle', x, z, r: 0.95 });
  }
  // water trough + hitch rail near the south-east corner
  let hitchedHorse = null;
  {
    const trough = new THREE.Group();
    const body = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.62, 0.95), new THREE.MeshStandardMaterial({ map: woodTex, color: 0x9b7b57, roughness: 0.9 }));
    body.position.y = 0.42; body.castShadow = true; body.receiveShadow = true; trough.add(body);
    const water = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.05, 0.7), new THREE.MeshStandardMaterial({ color: 0x3f6f80, roughness: 0.15, metalness: 0.4 }));
    water.position.y = 0.7; trough.add(water);
    trough.position.set(15.4, 0.02, 21.5); trough.rotation.y = 0.35; scene.add(trough);
    colliders.push({ type: 'box', minX: 13.9, maxX: 16.9, minZ: 20.6, maxZ: 22.4 });
    // hitched horse
    const horse = createHorse({ blanketMap: createBlanketTexture() });
    horse.root.position.set(12.9, 0.02, 21.6);
    horse.root.scale.setScalar(0.92);
    horse.root.rotation.y = -1.25;
    scene.add(horse.root);
    hitchedHorse = horse;
    colliders.push({ type: 'circle', x: 12.7, z: 21.6, r: 1.1 });
  }

  // ---------------- trolley ----------------
  const trolley = createTrolleySystem(scene);

  // ---------------- distant mountains ----------------
  const northRange = createMountainRange({
    zRidge: -430, width: 1050, depth: 140, centerX: -20, base: 98, detail: 22, seed: 3.7, snowline: 135,
    peaks: [
      { x: -380, h: 210, w: 80 }, { x: -255, h: 248, w: 66 }, { x: -138, h: 190, w: 60 },
      { x: -24, h: 236, w: 58 }, { x: 96, h: 265, w: 58 }, { x: 210, h: 205, w: 64 },
      { x: 330, h: 238, w: 72 }, { x: 430, h: 195, w: 84 },
    ],
    segX: 170, segZ: 14, forestLine: 28, hazeRock: '#5e7089', warmRock: '#8e8b8e',
  });
  northRange.position.y = 8;
  scene.add(northRange);

  const southRange = createMountainRange({
    zRidge: 470, width: 1050, depth: 140, centerX: 20, base: 92, detail: 20, seed: 6.2, snowline: 130,
    peaks: [
      { x: -360, h: 196, w: 82 }, { x: -235, h: 232, w: 66 }, { x: -118, h: 186, w: 60 },
      { x: -4, h: 226, w: 58 }, { x: 112, h: 250, w: 58 }, { x: 226, h: 200, w: 64 },
      { x: 342, h: 232, w: 72 },
    ],
    segX: 160, segZ: 12, forestLine: 26, hazeRock: '#65768c', warmRock: '#92908f',
  });
  southRange.rotation.y = Math.PI;
  southRange.position.y = 8;
  scene.add(southRange);

  // ---------------- fx ----------------
  const marker = createObjectiveMarker();
  scene.add(marker.group);
  const tracers = createTracerPool(scene, 18);
  const particles = createParticlePool(scene, 72, createSoftParticleTexture(255, 246, 228, 1));
  const muzzleFlash = createMuzzleFlash(scene);

  const rng = makeRng(7701);
  const moteCount = 90;
  const moteGeo = new THREE.BufferGeometry();
  const motePos = new Float32Array(moteCount * 3);
  for (let i = 0; i < moteCount; i++) {
    motePos[i * 3] = (rng() - 0.5) * 40; motePos[i * 3 + 1] = 0.6 + rng() * 8; motePos[i * 3 + 2] = (rng() - 0.5) * 44;
  }
  moteGeo.setAttribute('position', new THREE.BufferAttribute(motePos, 3));
  const motes = new THREE.Points(moteGeo, new THREE.PointsMaterial({
    map: createSoftParticleTexture(255, 246, 228, 1), color: 0xffe7b8, size: 0.06, transparent: true,
    opacity: 0.45, depthWrite: false, sizeAttenuation: true, blending: THREE.AdditiveBlending,
  }));
  motes.frustumCulled = false;
  scene.add(motes);

  let elapsedT = 0;
  function update(dt, elapsed, cam, focus) {
    elapsedT = elapsed;
    sky.setTime(elapsed);
    if (cam) sky.mesh.position.set(cam.position.x, 0, cam.position.z);
    trolley.update(dt, elapsed);
    if (hitchedHorse) updateHorse(hitchedHorse, dt, 0, elapsed);
    marker.update(dt, elapsed);
    tracers.update(dt);
    particles.update(dt);
    muzzleFlash.update(dt);
    spalding.update(elapsed);
    if (focus) setShadowFocus(focus.x, focus.z);
    if (cam) {
      motes.position.set(cam.position.x, 0, cam.position.z);
      motes.rotation.y = elapsed * 0.01;
    }
  }

  function dustPuff(pos, count = 6, color = 0xd8c7a6, power = 1) {
    for (let i = 0; i < count; i++) {
      particles.spawn(pos, {
        vel: new THREE.Vector3((Math.random() - 0.5) * 1.6 * power, 0.7 + Math.random() * 1.2 * power, (Math.random() - 0.5) * 1.6 * power),
        life: 0.55 + Math.random() * 0.5, size: 0.28 + Math.random() * 0.3, color, opacity: 0.5, grow: 2.6, drag: 1.8, gravity: 1.2,
      });
    }
  }

  return {
    scene, camera, sun, hemi, ambient, sky, marker, tracers, particles, muzzleFlash, trolley, spalding, statue,
    colliders, bounds: CITY_BOUNDS, spawn: CITY_SPAWN, exitPos: CITY_EXIT, heightAt: () => 0,
    update, dustPuff, setShadowFocus, sunDir,
  };
}
