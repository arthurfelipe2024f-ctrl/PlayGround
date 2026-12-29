import * as THREE from 'three';
import {
  clamp, lerp, smoothstep, fbm, makeRng, distToSegment, yawToDir, TAU,
} from './util.js';
import {
  createTerrainDetailTexture, createGrassTuftTexture, createTentTexture, createWoodTexture,
  createSignTexture, createFlameTexture, createSmokeTexture, createSoftParticleTexture, createBarkTexture,
} from './art.js';
import { createSky } from './sky.js';
import { createObjectiveMarker, createTracerPool, createParticlePool, createMuzzleFlash } from './fx.js';

export const START_POS = { x: -26, z: 18 };
export const CAMP_CENTER = { x: -8.5, z: -42 };
export const CHEST_POS = { x: -12.2, z: -39.6 };
export const STATION_POS = { x: -36, z: -79 };
export const VALLEY_BOUNDS = { minX: -50, maxX: 16, minZ: -88, maxZ: 62 };

export const PATH_POINTS = [
  [-26, 18], [-23.5, 9], [-20.5, -1], [-17.5, -13], [-14.5, -24], [-10.5, -34],
  [-8.5, -40.5], [-13, -50], [-21, -61], [-29, -71], [-36, -79],
];

export function riverCenter(z) {
  return 31 + 7.5 * Math.sin(z * 0.034 + 0.4) + 3.5 * Math.sin(z * 0.083 + 1.1);
}

export function valleyHeight(x, z) {
  const base = 1.7 + fbm(x * 0.028 + 1.7, z * 0.028 - 0.6, 4) * 2.5 + Math.sin(x * 0.06 + 1.2) * 0.32;
  const ridgeT = smoothstep(11, -29, x);
  const ridge = (7.2 + 1.45 * Math.sin(z * 0.04 + 0.8) + (fbm(x * 0.05 + 3.2, z * 0.05 - 1.4, 3) - 0.5) * 2.4) * ridgeT;
  // gentle shoulder on the west of the ridge
  const westShoulder = smoothstep(-28, -50, x) * 1.8;
  const north = smoothstep(-68, -108, z) * 11.0;
  const southDrop = smoothstep(40, 72, z) * 2.0;
  let h = base + ridge + westShoulder + north - southDrop;
  // river valley carve
  const dx = Math.abs(x - riverCenter(z));
  const carve = smoothstep(11.5, 2.4, dx);
  const bed = -1.9 + 0.25 * (fbm(x * 0.22, z * 0.22, 2) - 0.5);
  h = lerp(h, bed, carve);
  const bank = smoothstep(16.5, 9.5, dx) * (1 - carve);
  h = lerp(h, Math.min(h, 1.15 + 0.3 * (fbm(x * 0.12, z * 0.12, 2) - 0.5)), bank * 0.82);
  return h;
}

export function pathDistance(x, z) {
  let best = Infinity;
  for (let i = 0; i < PATH_POINTS.length - 1; i++) {
    const a = PATH_POINTS[i], b = PATH_POINTS[i + 1];
    const d = distToSegment(x, z, a[0], a[1], b[0], b[1]).d;
    if (d < best) best = d;
  }
  return best;
}

function tubeBetween(a, b, radius, mat, radial = 6) {
  const dir = new THREE.Vector3().subVectors(b, a);
  const len = dir.length();
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, len, radial), mat);
  mesh.position.copy(a).addScaledVector(dir, 0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  mesh.castShadow = true;
  return mesh;
}

/* ------------------------------------------------------------------ */
/*  Mountain backdrop                                                  */
/* ------------------------------------------------------------------ */

export function createMountainRange({
  zRidge, width, depth, centerX = -25, peaks, base = 55, detail = 14, seed = 1,
  snowline = 100, segX = 150, segZ = 14, forestLine = 22, hazeRock = '#4f5c6b', warmRock = '#7a746d',
}) {
  const cols = segX + 1, rows = segZ + 1;
  const pos = [], col = [], uv = [], idx = [];
  const rockA = new THREE.Color(hazeRock), rockB = new THREE.Color(warmRock);
  const snow = new THREE.Color('#eef3f7'), snowShade = new THREE.Color('#c6d4e0'), forest = new THREE.Color('#334b3a');
  const tmp = new THREE.Color();
  const heightAt = (x) => {
    let h = base * (0.55 + 0.45 * fbm(x * 0.011 + seed * 3.1, seed * 1.7, 4));
    for (const pk of peaks) {
      const d = (x - pk.x) / pk.w;
      // sharp alpine peak profile with a shoulder
      const g = Math.exp(-Math.pow(Math.abs(d), 1.65) * 1.35);
      h = Math.max(h, pk.h * g + base * 0.35);
      h += pk.h * 0.18 * Math.exp(-Math.pow((x - pk.x - pk.w * 0.28) / (pk.w * 0.42), 2));
    }
    const ridged = 1 - Math.abs(2 * fbm(x * 0.034 + seed, 5.2, 4) - 1);
    h += detail * (ridged - 0.35);
    // soften edges into the horizon
    const edge = smoothstep(width * 0.5, width * 0.36, Math.abs(x - centerX));
    return Math.max(2, h * edge);
  };
  for (let j = 0; j < rows; j++) {
    const v = j / segZ; // 0 ridge, 1 foot
    for (let i = 0; i < cols; i++) {
      const u = i / segX;
      const x = centerX + (u - 0.5) * width;
      const H = heightAt(x);
      const crest = Math.pow(1 - v, 0.92);
      // spur ridges descending the face
      const spur = (fbm(x * 0.055 + seed * 9.1, v * 3.2 + seed, 3) - 0.4) * 20 * Math.sin(Math.PI * v);
      const y = H * crest + spur * (1 - v * 0.5) + (v >= 1 ? -2 : 0);
      const zz = zRidge + depth * v + (fbm(x * 0.02 + seed, v * 2.2, 2) - 0.5) * 10;
      pos.push(x, y, zz);
      uv.push(u, v);
      // colouring
      const n = fbm(x * 0.05 + seed * 4, y * 0.06 + seed, 4);
      const n2 = fbm(x * 0.16 + seed, y * 0.18 - seed, 3);
      tmp.copy(rockA).lerp(rockB, clamp(n * 1.25 - 0.15, 0, 1));
      tmp.multiplyScalar(0.82 + n2 * 0.34);
      const snowEdge = snowline + (n2 - 0.5) * 26 + (n - 0.5) * 14 - Math.max(0, 0.45 - v) * 12;
      const snowT = smoothstep(snowEdge - 5, snowEdge + 10, y) * smoothstep(0.0, 0.05, Math.abs(v - 0.55) < 0.62 ? 1 : 0);
      const c = tmp.clone().lerp(snowT > 0.5 ? snow : snowShade, snowT);
      if (y < forestLine + n * 14) c.lerp(forest, (1 - smoothstep(4, forestLine + n * 14, y)) * 0.78);
      col.push(c.r, c.g, c.b);
    }
  }
  for (let j = 0; j < segZ; j++) {
    for (let i = 0; i < segX; i++) {
      const a = j * cols + i, b = a + 1, c = a + cols, d = c + 1;
      idx.push(a, c, b, b, c, d);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.96, metalness: 0.0 });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.receiveShadow = false;
  mesh.castShadow = false;
  return mesh;
}

/* ------------------------------------------------------------------ */
/*  Water                                                              */
/* ------------------------------------------------------------------ */

function createWater() {
  const geo = new THREE.PlaneGeometry(130, 330, 1, 1);
  geo.rotateX(-Math.PI / 2);
  const uniforms = { uTime: { value: 0 }, uSunDir: { value: new THREE.Vector3(-0.45, 0.72, 0.38).normalize() } };
  const mat = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: /* glsl */`
      varying vec3 vWorld;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorld = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */`
      precision highp float;
      varying vec3 vWorld;
      uniform float uTime;
      uniform vec3 uSunDir;
      float hash(vec2 p) { p = fract(p * vec2(123.34, 345.45)); p += dot(p, p + 34.345); return fract(p.x * p.y); }
      float noise(vec2 p) {
        vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
      }
      float fbm(vec2 p) {
        float v = 0.0, a = 0.5;
        for (int i = 0; i < 4; i++) { v += a * noise(p); p = p * 2.03 + vec2(13.2, 7.7); a *= 0.5; }
        return v;
      }
      void main() {
        vec2 p = vWorld.xz;
        float t = uTime;
        float w1 = fbm(vec2(p.x * 0.15 + t * 0.10, p.y * 0.19 - t * 0.16));
        float w2 = fbm(vec2(p.x * 0.65 - t * 0.32, p.y * 0.52 + t * 0.22) + w1 * 2.2);
        float w3 = fbm(vec2(p.x * 2.1 + t * 0.5, p.y * 1.8 - t * 0.6));
        vec3 deep = vec3(0.035, 0.155, 0.195);
        vec3 mid = vec3(0.085, 0.33, 0.39);
        vec3 skyRefl = vec3(0.52, 0.72, 0.86);
        vec3 col = mix(deep, mid, smoothstep(0.3, 0.78, w1 * 0.75 + w2 * 0.25));
        vec3 viewDir = normalize(cameraPosition - vWorld);
        float fres = pow(1.0 - max(viewDir.y, 0.0), 2.4);
        col = mix(col, skyRefl, fres * 0.62);
        // soft moving highlights
        float crest = smoothstep(0.58, 0.8, w2) * smoothstep(0.35, 0.7, w3 + 0.15);
        col += vec3(0.42, 0.58, 0.64) * crest * 0.55;
        // sun glitter
        vec3 n = normalize(vec3((w2 - 0.5) * 0.8, 1.0, (w1 - 0.5) * 0.8));
        vec3 h = normalize(uSunDir + viewDir);
        float spec = pow(max(dot(n, h), 0.0), 140.0);
        col += vec3(1.0, 0.92, 0.75) * spec * 1.7;
        // darken under shadows near edges by adding a slight gradient
        gl_FragColor = vec4(col, 1.0);
      }
    `,
    toneMapped: false,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(33, -0.34, -18);
  mesh.renderOrder = 1;
  mesh.frustumCulled = false;
  return { mesh, uniforms };
}

/* ------------------------------------------------------------------ */
/*  Instanced forests & grass                                          */
/* ------------------------------------------------------------------ */

function createInstancedNature(scene, rng) {
  // ----- tree descriptors -----
  const trees = [];
  const nearRiver = (x, z, pad = 13) => Math.abs(x - riverCenter(z)) < pad;
  const clearSpot = (x, z) => {
    if (Math.hypot(x - START_POS.x, z - START_POS.z) < 9.5) return false;
    if (Math.hypot(x - CAMP_CENTER.x, z - CAMP_CENTER.z) < 12.5) return false;
    if (Math.hypot(x - STATION_POS.x, z - STATION_POS.z) < 9.5) return false;
    if (pathDistance(x, z) < 3.4) return false;
    // open meadow downhill from hero toward river
    if (x > -20 && x < 13 && z > -28 && z < 38 && !(x > -17 && x < -11 && z < -20)) return false;
    return true;
  };
  // Framing pines around the ridge & river
  const framing = [
    [-36.5, 25.5, 10.5], [-36.0, 8.5, 8.0], [-32.5, 2.0, 6.8], [-42, 34, 11.5], [-41, 14, 9.0],
    [-4.5, 26, 8.0], [-9.5, 35, 10.0], [3.0, 8.0, 8.5], [-2.5, -9.0, 8.0], [-22.5, -31.0, 8.5],
    [-31, -49, 10], [-42, -62, 10.5], [-27, -70, 8.5], [-13, -68, 9.5], [-43, 4, 8.5], [-47, 42, 12],
  ];
  for (const [x, z, H] of framing) {
    trees.push({ x, z, H, rot: rng() * TAU, tint: rng() });
  }
  // Main playable forest
  let tries = 0;
  while (trees.length < 760 && tries < 6000) {
    tries++;
    const x = -98 + rng() * 124, z = -122 + rng() * 202;
    if (x > 21) continue;
    if (!clearSpot(x, z) || nearRiver(x, z, 13)) continue;
    if (x > -10 && z > -34) continue; // keep the sunny meadow by the river mostly open
    const H = 5.2 + rng() * 6.0 + (fbm(x * 0.05, z * 0.05, 2) - 0.5) * 3.0;
    trees.push({ x, z, H: Math.max(4.2, H), rot: rng() * TAU, tint: rng() });
  }
  // Dense background forest across the northern foothills and east bank
  tries = 0;
  let bgCount = 0;
  while (bgCount < 660 && tries < 7000) {
    tries++;
    const x = -125 + rng() * 250, z = -172 + rng() * 92;
    if (nearRiver(x, z, 11)) continue;
    if (z > -86 && x < 0) continue;
    const H = 6.5 + rng() * 7.5;
    trees.push({ x, z, H, rot: rng() * TAU, tint: rng() });
    bgCount++;
  }
  // a few on the east bank
  tries = 0;
  let eastCount = 0;
  while (eastCount < 150 && tries < 1500) {
    tries++;
    const x = 42 + rng() * 70, z = -110 + rng() * 190;
    if (nearRiver(x, z, 11)) continue;
    trees.push({ x, z, H: 5.5 + rng() * 6.5, rot: rng() * TAU, tint: rng() });
    eastCount++;
  }

  const count = trees.length;
  const dummy = new THREE.Object3D();
  const barkTex = createBarkTexture();
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x7d6652, map: barkTex, roughness: 0.95 });
  const trunk = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.12, 0.2, 1, 6), trunkMat, count);
  trunk.castShadow = true; trunk.receiveShadow = true; trunk.frustumCulled = false;
  trunk.name = 'trunks';
  scene.add(trunk);

  const layers = [
    { yC: 0.36, h: 0.36, r: 0.20, hue: 0.0 },
    { yC: 0.52, h: 0.33, r: 0.165, hue: 0.04 },
    { yC: 0.68, h: 0.29, r: 0.125, hue: 0.07 },
    { yC: 0.84, h: 0.30, r: 0.08, hue: 0.11 },
  ];
  const foliageMats = layers.map((l, li) => new THREE.MeshStandardMaterial({
    color: 0xffffff, roughness: 0.96, metalness: 0, flatShading: true,
    emissive: new THREE.Color(0x0c1407), emissiveIntensity: 0.35,
  }));
  const layerMeshes = layers.map((l, li) => {
    const m = new THREE.InstancedMesh(new THREE.ConeGeometry(1, 1, 8, 1), foliageMats[li], count);
    m.castShadow = true; m.receiveShadow = false; m.frustumCulled = false;
    m.name = 'pines-' + li;
    scene.add(m);
    return m;
  });

  const trunkColor = new THREE.Color();
  const folColor = new THREE.Color();
  const palette = [new THREE.Color('#294a2b'), new THREE.Color('#33572e'), new THREE.Color('#3c6334'), new THREE.Color('#2b4a30'), new THREE.Color('#476b33')];
  const topPalette = [new THREE.Color('#567a3e'), new THREE.Color('#668447'), new THREE.Color('#4c713d')];
  trees.forEach((t, i) => {
    const h = valleyHeight(t.x, t.z);
    if (h < 0.2) { /* trees in low bank still fine */ }
    const trunkH = t.H * 0.30;
    const thick = t.H * 0.24;
    dummy.position.set(t.x, h + trunkH * 0.5, t.z);
    dummy.rotation.set(0, t.rot, 0);
    dummy.scale.set(thick, trunkH, thick);
    dummy.updateMatrix();
    trunk.setMatrixAt(i, dummy.matrix);
    trunkColor.set(0x8a725c).multiplyScalar(0.72 + t.tint * 0.4);
    trunk.setColorAt(i, trunkColor);

    const baseCol = palette[Math.floor(t.tint * palette.length) % palette.length];
    const hasSnow = false;
    for (let li = 0; li < layers.length; li++) {
      const l = layers[li];
      dummy.position.set(t.x + Math.sin(t.rot + li) * t.H * 0.012, h + t.H * l.yC, t.z + Math.cos(t.rot * 1.7 + li) * t.H * 0.012);
      dummy.rotation.set(0, t.rot + li * 0.55, 0);
      const spread = 1 + (t.tint - 0.5) * 0.2;
      dummy.scale.set(t.H * l.r * spread, t.H * l.h, t.H * l.r * spread);
      dummy.updateMatrix();
      layerMeshes[li].setMatrixAt(i, dummy.matrix);
      if (li < 3) {
        folColor.copy(baseCol).lerp(palette[(i + li) % palette.length], 0.35).multiplyScalar(0.86 + t.tint * 0.26 + li * 0.04);
      } else {
        folColor.copy(topPalette[(i + Math.floor(t.tint * 3)) % topPalette.length]).multiplyScalar(0.9 + t.tint * 0.22);
      }
      layerMeshes[li].setColorAt(i, folColor);
    }
  });
  for (const m of [trunk, ...layerMeshes]) {
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
    m.computeBoundingSphere?.();
  }

  // ----- undergrowth bushes -----
  const bushCount = 520;
  const bushMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.98, flatShading: true });
  const bushes = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), bushMat, bushCount);
  bushes.castShadow = false; bushes.receiveShadow = false; bushes.frustumCulled = false;
  const bCol = new THREE.Color();
  let placed = 0; tries = 0;
  while (placed < bushCount && tries < 4000) {
    tries++;
    const x = -75 + rng() * 105, z = -108 + rng() * 180;
    if (Math.abs(x - riverCenter(z)) < 9) continue;
    if (pathDistance(x, z) < 2.0) continue;
    if (Math.hypot(x - START_POS.x, z - START_POS.z) < 4.5) continue;
    const h = valleyHeight(x, z);
    const sx = 0.5 + rng() * 1.1, sy = 0.35 + rng() * 0.65, sz = 0.5 + rng() * 1.1;
    dummy.position.set(x, h + sy * 0.45, z);
    dummy.rotation.set(rng() * 0.4, rng() * TAU, rng() * 0.4);
    dummy.scale.set(sx, sy, sz);
    dummy.updateMatrix();
    bushes.setMatrixAt(placed, dummy.matrix);
    bCol.set(['#34552c', '#416334', '#4c6b38', '#2e4a2b', '#5b793c'][placed % 5]).multiplyScalar(0.8 + rng() * 0.35);
    bushes.setColorAt(placed, bCol);
    placed++;
  }
  bushes.count = placed;
  scene.add(bushes);

  // ----- rocks -----
  const rockCount = 190;
  const rockMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.92, flatShading: true });
  const rocks = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), rockMat, rockCount);
  rocks.castShadow = true; rocks.receiveShadow = true; rocks.frustumCulled = false;
  const dummyR = new THREE.Object3D();
  const rCol = new THREE.Color();
  for (let i = 0; i < rockCount; i++) {
    let x, z, y, s;
    if (i < 44) {
      // river boulders & bank stones
      z = -105 + rng() * 175;
      const off = (rng() - 0.5) * 15;
      x = riverCenter(z) + off;
      s = 0.35 + rng() * 1.35;
      y = Math.max(-0.3, valleyHeight(x, z)) + s * 0.25;
      if (Math.abs(off) < 5.5) y = -0.32 + s * 0.28;
    } else {
      x = -80 + rng() * 110; z = -112 + rng() * 180;
      if (Math.abs(x - riverCenter(z)) < 8) { x += 24; }
      s = 0.3 + Math.pow(rng(), 2.2) * 2.3;
      y = valleyHeight(x, z) + s * 0.3;
    }
    dummyR.position.set(x, y, z);
    dummyR.rotation.set(rng() * TAU, rng() * TAU, rng() * TAU);
    dummyR.scale.set(s * (0.8 + rng() * 0.5), s * (0.55 + rng() * 0.35), s * (0.8 + rng() * 0.6));
    dummyR.updateMatrix();
    rocks.setMatrixAt(i, dummyR.matrix);
    rCol.set(i % 3 === 0 ? '#8d877c' : (i % 3 === 1 ? '#6e6a63' : '#9b9282')).multiplyScalar(0.75 + rng() * 0.4);
    rocks.setColorAt(i, rCol);
  }
  rocks.instanceMatrix.needsUpdate = true; rocks.instanceColor.needsUpdate = true;
  scene.add(rocks);

  // ----- grass tufts (instanced + wind shader) -----
  const grassGeo = (() => {
    const w = 0.62, h = 0.74;
    const pos = [], uv = [], idx = [];
    const angles = [0, Math.PI / 3, (2 * Math.PI) / 3];
    let base = 0;
    for (const a of angles) {
      const cx = Math.cos(a) * w * 0.5, cz = Math.sin(a) * w * 0.5;
      // Each blade quad is emitted twice with opposite winding so both faces
      // keep an upward normal (DoubleSide would flip the normal on back faces
      // and shade half of every tuft black).
      pos.push(-cx, 0, -cz, cx, 0, cz, cx, h, cz, -cx, h, -cz);
      uv.push(0, 0, 1, 0, 1, 1, 0, 1);
      idx.push(base, base + 1, base + 2, base, base + 2, base + 3);
      idx.push(base, base + 2, base + 1, base, base + 3, base + 2);
      base += 4;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    const nrm = new Float32Array(pos.length);
    for (let i = 0; i < pos.length; i += 3) { nrm[i] = 0; nrm[i + 1] = 1; nrm[i + 2] = 0; }
    g.setAttribute('normal', new THREE.BufferAttribute(nrm, 3));
    g.setIndex(idx);
    return g;
  })();
  const grassTex = createGrassTuftTexture();
  const grassUniform = { value: 0 };
  const grassMat = new THREE.MeshLambertMaterial({ map: grassTex, alphaTest: 0.36, side: THREE.FrontSide, transparent: false, color: 0xffffff });
  grassMat.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = grassUniform;
    shader.vertexShader = 'uniform float uTime;\n' + shader.vertexShader;
    shader.vertexShader = shader.vertexShader.replace('#include <begin_vertex>', /* glsl */`
      #include <begin_vertex>
      #ifdef USE_INSTANCING
        float gwp = instanceMatrix[3].x * 0.52 + instanceMatrix[3].z * 0.37;
        float sway = sin(uTime * 1.55 + gwp) * 0.10 + sin(uTime * 3.1 + gwp * 2.0) * 0.035;
        transformed.x += sway * transformed.y;
        transformed.z += sway * 0.45 * transformed.y;
      #endif
    `);
  };
  const grassCount = 7600;
  const grass = new THREE.InstancedMesh(grassGeo, grassMat, grassCount);
  grass.frustumCulled = false;
  grass.receiveShadow = false;
  grass.name = 'grass';
  const dummyG = new THREE.Object3D();
  const gCol = new THREE.Color();
  let gi = 0, gTries = 0;
  // Multipliers over an already-green texture, so keep them light & near-neutral.
  const grassPalette = [new THREE.Color('#d8e0b0'), new THREE.Color('#e8e6b8'), new THREE.Color('#f2e8b4'), new THREE.Color('#c8d8a4'), new THREE.Color('#f0dca0'), new THREE.Color('#b8cf9c')];
  while (gi < grassCount && gTries < 50000) {
    gTries++;
    let x, z;
    if (gi < 4300) {
      // dense hero meadow & trail sides
      x = -45 + rng() * 56; z = -22 + rng() * 72;
    } else {
      x = -52 + rng() * 68; z = -93 + rng() * 152;
    }
    const dxRiver = Math.abs(x - riverCenter(z));
    if (dxRiver < 12.5) continue;
    if (pathDistance(x, z) < 0.9) continue;
    if (Math.hypot(x - CAMP_CENTER.x, z - CAMP_CENTER.z) < 3.2) continue;
    const h = valleyHeight(x, z);
    if (h < 0.5) continue;
    // thin out on steep slopes
    const slope = Math.abs(valleyHeight(x + 0.6, z) - valleyHeight(x - 0.6, z)) + Math.abs(valleyHeight(x, z + 0.6) - valleyHeight(x, z - 0.6));
    if (slope > 1.25) continue;
    const s = 0.62 + rng() * 1.15;
    dummyG.position.set(x, h - 0.03, z);
    dummyG.rotation.set(0, rng() * TAU, 0);
    dummyG.scale.set(s * (0.85 + rng() * 0.35), s * (0.75 + rng() * 0.5), s);
    dummyG.updateMatrix();
    grass.setMatrixAt(gi, dummyG.matrix);
    gCol.copy(grassPalette[Math.floor(rng() * grassPalette.length)]).multiplyScalar(0.86 + rng() * 0.3);
    grass.setColorAt(gi, gCol);
    gi++;
  }
  grass.count = gi;
  grass.instanceMatrix.needsUpdate = true; grass.instanceColor.needsUpdate = true;
  scene.add(grass);

  // ----- wildflowers (tiny instanced blossoms) -----
  const flowerCount = 520;
  const fGeo = new THREE.IcosahedronGeometry(0.05, 0);
  const fMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const flowers = new THREE.InstancedMesh(fGeo, fMat, flowerCount);
  flowers.frustumCulled = false;
  const fCols = [new THREE.Color('#f2d861'), new THREE.Color('#f5f0dc'), new THREE.Color('#d9a441'), new THREE.Color('#c78dbb'), new THREE.Color('#e8b54a')];
  let fi = 0, fTries = 0;
  while (fi < flowerCount && fTries < 5000) {
    fTries++;
    const x = -44 + rng() * 52, z = -55 + rng() * 104;
    if (Math.abs(x - riverCenter(z)) < 13 || pathDistance(x, z) < 1.2) continue;
    const h = valleyHeight(x, z);
    if (h < 0.5) continue;
    dummyG.position.set(x, h + 0.28 + rng() * 0.25, z);
    dummyG.rotation.set(0, rng() * TAU, 0);
    dummyG.scale.setScalar(0.7 + rng() * 1.1);
    dummyG.updateMatrix();
    flowers.setMatrixAt(fi, dummyG.matrix);
    flowers.setColorAt(fi, fCols[fi % fCols.length]);
    fi++;
  }
  flowers.count = fi;
  flowers.instanceMatrix.needsUpdate = true; flowers.instanceColor.needsUpdate = true;
  scene.add(flowers);

  return { trunk, layers: layerMeshes, grass, grassUniform };
}

/* ------------------------------------------------------------------ */
/*  Camp props                                                         */
/* ------------------------------------------------------------------ */

function createTent(tentMat, woodMat, ropeMat) {
  const g = new THREE.Group();
  const W = 1.4, H = 2.15, L = 1.6;
  const verts = [], uvs = [], idx = [];
  const pushQuad = (a, b, c, d, u0, v0, u1, v1) => {
    const base = verts.length / 3;
    verts.push(...a, ...b, ...c, ...d);
    uvs.push(u0, v0, u1, v0, u1, v1, u0, v1);
    idx.push(base, base + 1, base + 2, base, base + 2, base + 3);
  };
  // left slope: ridge front/back and base left front/back
  pushQuad([-W, 0, L], [-W, 0, -L], [0, H, -L], [0, H, L], 0, 0, 1, 1);
  // right slope
  pushQuad([0, H, L], [0, H, -L], [W, 0, -L], [W, 0, L], 0, 1, 1, 0);
  // back wall
  const b0 = verts.length / 3;
  verts.push(-W, 0, -L, W, 0, -L, 0, H, -L);
  uvs.push(0, 0, 1, 0, 0.5, 1);
  idx.push(b0, b0 + 1, b0 + 2);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  const mat = tentMat.clone();
  mat.side = THREE.DoubleSide;
  const mesh = new THREE.Mesh(geo, mat);
  mesh.castShadow = true; mesh.receiveShadow = true;
  g.add(mesh);
  // front dark opening
  const openShape = new THREE.Shape();
  openShape.moveTo(-W * 0.94, 0); openShape.lineTo(W * 0.94, 0); openShape.lineTo(0, H * 0.9); openShape.closePath();
  const holeShape = new THREE.Shape();
  holeShape.moveTo(-W * 0.44, 0); holeShape.lineTo(W * 0.44, 0); holeShape.lineTo(0, H * 0.68); holeShape.closePath();
  openShape.holes.push(holeShape);
  const frontGeo = new THREE.ShapeGeometry(openShape);
  const front = new THREE.Mesh(frontGeo, mat);
  front.position.z = L + 0.005; front.castShadow = true;
  g.add(front);
  const dark = new THREE.Mesh(new THREE.ShapeGeometry(holeShape), new THREE.MeshBasicMaterial({ color: 0x120d09, side: THREE.DoubleSide }));
  dark.position.z = L + 0.002;
  g.add(dark);
  // bedroll visible inside
  const bed = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 1.0, 8), tentMat);
  bed.rotation.z = Math.PI / 2; bed.position.set(0, 0.14, L - 0.55); bed.castShadow = true;
  g.add(bed);
  // ridge pole & ropes & stakes
  g.add(tubeBetween(new THREE.Vector3(0, H, L + 0.12), new THREE.Vector3(0, H, -L - 0.12), 0.035, woodMat));
  for (const s of [-1, 1]) {
    g.add(tubeBetween(new THREE.Vector3(0, H * 0.94, L), new THREE.Vector3(s * 2.2, 0.02, L + 1.65), 0.012, ropeMat, 4));
    g.add(tubeBetween(new THREE.Vector3(0, H * 0.94, -L), new THREE.Vector3(s * 2.2, 0.02, -L - 1.65), 0.012, ropeMat, 4));
    const stake = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.02, 0.32, 5), woodMat);
    stake.position.set(s * 2.2, 0.1, L + 1.65); stake.rotation.x = 0.3; stake.castShadow = true; g.add(stake);
    const stake2 = stake.clone(); stake2.position.z = -L - 1.65; stake2.rotation.x = -0.3; g.add(stake2);
  }
  return g;
}

function createCrate(woodMat, size = 0.8) {
  const g = new THREE.Group();
  const box = new THREE.Mesh(new THREE.BoxGeometry(size, size * 0.85, size), woodMat);
  box.position.y = size * 0.425; box.castShadow = true; box.receiveShadow = true; g.add(box);
  const trimMat = new THREE.MeshStandardMaterial({ color: 0x3a2818, roughness: 0.85 });
  for (const y of [size * 0.08, size * 0.77]) {
    for (const [dx, dz, w, d] of [[0, size / 2 + 0.012, size * 1.02, 0.04], [0, -size / 2 - 0.012, size * 1.02, 0.04], [size / 2 + 0.012, 0, 0.04, size * 1.02], [-size / 2 - 0.012, 0, 0.04, size * 1.02]]) {
      const b = new THREE.Mesh(new THREE.BoxGeometry(w, 0.075, d), trimMat);
      b.position.set(dx, y, dz); g.add(b);
    }
  }
  const diag = new THREE.Mesh(new THREE.BoxGeometry(size * 1.2, 0.07, 0.045), trimMat);
  diag.position.set(0, size * 0.425, size / 2 + 0.015); diag.rotation.z = 0.72; g.add(diag);
  return g;
}

function createBarrel(woodMat, metalMat) {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.95, 12), woodMat);
  body.position.y = 0.475; body.castShadow = true; body.receiveShadow = true; g.add(body);
  const bulge = new THREE.Mesh(new THREE.SphereGeometry(0.37, 12, 8), woodMat);
  bulge.scale.y = 1.1; bulge.position.y = 0.48; bulge.castShadow = true; g.add(bulge);
  for (const y of [0.18, 0.48, 0.78]) {
    const hoop = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.022, 5, 16), metalMat);
    hoop.rotation.x = Math.PI / 2; hoop.position.y = y; g.add(hoop);
  }
  return g;
}

function createWagon(woodMat, darkWood, metalMat, coverMat) {
  const g = new THREE.Group();
  const bed = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.22, 3.8), woodMat);
  bed.position.y = 1.06; bed.castShadow = true; bed.receiveShadow = true; g.add(bed);
  // side planks
  for (const sx of [-1, 1]) {
    for (let k = 0; k < 2; k++) {
      const plank = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.38, 3.7), woodMat);
      plank.position.set(sx * 1.08, 1.28 + k * 0.34, 0); plank.rotation.z = sx * 0.06;
      plank.castShadow = true; g.add(plank);
    }
    for (const zz of [-1.7, -0.6, 0.6, 1.7]) {
      const rib = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.85, 0.09), darkWood);
      rib.position.set(sx * 1.13, 1.46, zz); rib.castShadow = true; g.add(rib);
    }
    // undercarriage rails
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.13, 4.1), darkWood);
    rail.position.set(sx * 0.72, 0.84, 0); rail.castShadow = true; g.add(rail);
  }
  // front/back boards
  for (const zz of [-1.86, 1.86]) {
    const board = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.7, 0.07), woodMat);
    board.position.set(0, 1.45, zz); board.castShadow = true; g.add(board);
  }
  // axles
  for (const zz of [-1.25, 1.22]) {
    const axle = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 2.55, 8), metalMat);
    axle.rotation.z = Math.PI / 2; axle.position.set(0, 0.72, zz); g.add(axle);
  }
  // wheels
  const makeWheel = (radius) => {
    const w = new THREE.Group();
    const rim = new THREE.Mesh(new THREE.TorusGeometry(radius, 0.055, 6, 20), darkWood); w.add(rim);
    const iron = new THREE.Mesh(new THREE.TorusGeometry(radius + 0.045, 0.022, 5, 20), metalMat); w.add(iron);
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.16, 8), darkWood); hub.rotation.x = Math.PI / 2; w.add(hub);
    for (let i = 0; i < 10; i++) {
      const sp = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, radius * 1.92, 5), darkWood);
      sp.rotation.z = (i / 10) * Math.PI; w.add(sp);
    }
    w.traverse(o => { if (o.isMesh) o.castShadow = true; });
    w.rotation.y = Math.PI / 2;
    return w;
  };
  const wheelPositions = [[-1.2, 0.64, -1.28, 0.64], [1.2, 0.64, -1.28, 0.64], [-1.2, 0.58, 1.22, 0.58], [1.2, 0.58, 1.22, 0.58]];
  for (const [x, y, z, r] of wheelPositions) {
    const wh = makeWheel(r); wh.position.set(x, y, z); g.add(wh);
  }
  // canopy hoops + canvas
  for (const zz of [-1.55, -0.55, 0.45, 1.45]) {
    const hoop = new THREE.Mesh(new THREE.TorusGeometry(1.06, 0.035, 6, 18, Math.PI), darkWood);
    hoop.position.set(0, 1.96, zz); hoop.castShadow = true; g.add(hoop);
  }
  const coverGeo = new THREE.CylinderGeometry(1.06, 1.06, 3.15, 18, 1, true, Math.PI / 2, Math.PI);
  coverGeo.rotateX(Math.PI / 2);
  const cover = new THREE.Mesh(coverGeo, coverMat);
  cover.position.set(0, 1.96, 0); cover.castShadow = true; cover.receiveShadow = true;
  g.add(cover);
  // tongue poles
  for (const sx of [-0.45, 0.45]) {
    g.add(tubeBetween(new THREE.Vector3(sx, 0.82, 1.8), new THREE.Vector3(sx * 0.6, 0.55, 4.2), 0.04, darkWood));
  }
  // cargo inside
  const sack = new THREE.Mesh(new THREE.SphereGeometry(0.38, 10, 8), coverMat);
  sack.scale.set(1.0, 0.8, 1.2); sack.position.set(-0.3, 1.55, 0.7); sack.castShadow = true; g.add(sack);
  const sack2 = sack.clone(); sack2.position.set(0.35, 1.5, -0.5); sack2.scale.set(0.9, 0.72, 1.1); g.add(sack2);
  return g;
}

function createChest(woodMat, goldMat, metalMat) {
  const g = new THREE.Group();
  const base = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.5, 0.68), woodMat);
  base.position.y = 0.25; base.castShadow = true; base.receiveShadow = true; g.add(base);
  for (const x of [-0.37, 0.37]) {
    const band = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.53, 0.71), metalMat);
    band.position.set(x, 0.255, 0); g.add(band);
  }
  // gold inside
  const goldGroup = new THREE.Group();
  goldGroup.position.y = 0.5;
  const coinMat = new THREE.MeshStandardMaterial({ color: 0xffca4e, emissive: 0xb87912, emissiveIntensity: 0.55, roughness: 0.25, metalness: 0.9 });
  for (let i = 0; i < 14; i++) {
    const c = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.025, 10), coinMat);
    c.position.set((Math.random() - 0.5) * 0.72, 0.02 + Math.random() * 0.1, (Math.random() - 0.5) * 0.42);
    c.rotation.set(Math.random() * 0.8, Math.random() * 3, Math.random() * 0.8);
    goldGroup.add(c);
  }
  for (let i = 0; i < 4; i++) {
    const nug = new THREE.Mesh(new THREE.DodecahedronGeometry(0.09 + i * 0.012, 0), coinMat);
    nug.position.set(-0.28 + i * 0.18, 0.56 + i * 0.02, 0.1 - (i % 2) * 0.18);
    nug.rotation.set(i, i * 2, i * 0.5);
    goldGroup.add(nug);
  }
  goldGroup.visible = false;
  g.add(goldGroup);
  // lid pivot at back
  const lid = new THREE.Group();
  lid.position.set(0, 0.5, -0.34);
  const lidBox = new THREE.Mesh(new THREE.BoxGeometry(1.07, 0.2, 0.7), woodMat);
  lidBox.position.set(0, 0.08, 0.34); lidBox.castShadow = true; lid.add(lidBox);
  const lidTop = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 1.07, 12, 1, false, 0, Math.PI), woodMat);
  lidTop.rotation.z = Math.PI / 2; lidTop.position.set(0, 0.18, 0.34); lidTop.castShadow = true; lid.add(lidTop);
  for (const x of [-0.37, 0.37]) {
    const band = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.24, 0.73), metalMat);
    band.position.set(x, 0.1, 0.34); lid.add(band);
  }
  const lock = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.16, 0.06), goldMat);
  lock.position.set(0, 0.05, 0.7); lid.add(lock);
  g.add(lid);
  return { group: g, lid, goldGroup, lock };
}

/* ------------------------------------------------------------------ */
/*  Build world                                                        */
/* ------------------------------------------------------------------ */

export function buildValley() {
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0xbfd8ea, 0.00145);
  const camera = new THREE.PerspectiveCamera(56, 1, 0.1, 1600);

  // ---------------- sky & light ----------------
  const sunDir = new THREE.Vector3(-0.48, 0.70, 0.42).normalize();
  const sky = createSky({
    sunDir, coverage: 0.58, wind: 0.0045,
    zenith: '#1a56a8', horizon: '#9ec8ea', haze: '#e8e4d8', sun: '#fff2d0',
    cloudLit: '#fffbf2', cloudShade: '#93a3ba', radius: 1000,
  });
  scene.add(sky.mesh);

  const hemi = new THREE.HemisphereLight(0xc2dcff, 0x6f6045, 1.12);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xfff0d2, 3.25);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.near = 1;
  sun.shadow.camera.far = 190;
  sun.shadow.camera.left = -34; sun.shadow.camera.right = 34;
  sun.shadow.camera.top = 34; sun.shadow.camera.bottom = -34;
  sun.shadow.bias = -0.0007;
  sun.shadow.normalBias = 0.035;
  scene.add(sun);
  scene.add(sun.target);
  const ambient = new THREE.AmbientLight(0x9fb5d6, 0.22);
  scene.add(ambient);

  function setShadowFocus(x, z) {
    const y = valleyHeight(x, z);
    sun.position.set(x + sunDir.x * 75, y + sunDir.y * 75, z + sunDir.z * 75);
    sun.target.position.set(x, y, z);
    sun.target.updateMatrixWorld();
  }

  // ---------------- terrain ----------------
  const SIZE_X = 200, SIZE_Z = 240, SEG_X = 190, SEG_Z = 222;
  const CENTER_X = -20, CENTER_Z = -15;
  const terrainGeo = new THREE.PlaneGeometry(SIZE_X, SIZE_Z, SEG_X, SEG_Z);
  terrainGeo.rotateX(-Math.PI / 2);
  const tPos = terrainGeo.attributes.position;
  for (let i = 0; i < tPos.count; i++) {
    const wx = tPos.getX(i) + CENTER_X;
    const wz = tPos.getZ(i) + CENTER_Z;
    tPos.setX(i, wx);
    tPos.setZ(i, wz);
    tPos.setY(i, valleyHeight(wx, wz));
  }
  terrainGeo.computeVertexNormals();
  const tNor = terrainGeo.attributes.normal;
  const colors = new Float32Array(tPos.count * 3);
  const cGrassA = new THREE.Color('#4f6f2c'), cGrassB = new THREE.Color('#7f8e3d'), cDry = new THREE.Color('#a4985b');
  const cRock = new THREE.Color('#736a5c'), cBank = new THREE.Color('#b4a27d'), cMud = new THREE.Color('#75624a');
  const cAlpine = new THREE.Color('#4e6842'), cSnow = new THREE.Color('#e9eef2'), cDirt = new THREE.Color('#927852'), cDeep = new THREE.Color('#5f5947');
  const col = new THREE.Color();
  for (let i = 0; i < tPos.count; i++) {
    const x = tPos.getX(i), z = tPos.getZ(i), y = tPos.getY(i);
    const ny = tNor.getY(i);
    const slope = 1 - ny;
    const n1 = fbm(x * 0.06 + 2.2, z * 0.06 - 1.4, 3);
    const n2 = fbm(x * 0.21 - 4.1, z * 0.21 + 3.3, 3);
    const n3 = fbm(x * 0.5, z * 0.5, 2);
    col.copy(cGrassA).lerp(cGrassB, clamp(n1 * 1.35 - 0.1, 0, 1));
    // sun-dried golden patches, especially on ridge tops
    const dryT = smoothstep(0.48, 0.78, n2) * 0.75 + smoothstep(6.5, 11.5, y) * 0.3;
    col.lerp(cDry, clamp(dryT, 0, 0.75));
    col.multiplyScalar(0.86 + n3 * 0.3);
    // steep slopes -> exposed rock
    const rockT = smoothstep(0.10, 0.34, slope) * (0.7 + n2 * 0.5);
    col.lerp(cRock, clamp(rockT, 0, 0.92));
    // river banks
    const dx = Math.abs(x - riverCenter(z));
    if (dx < 17) {
      const sandT = smoothstep(15.5, 9.5, dx);
      col.lerp(cBank, sandT * (0.72 + n2 * 0.25));
      const wetT = smoothstep(8.5, 4.2, dx);
      col.lerp(cMud, wetT * 0.86);
      if (y < -0.9) col.copy(cDeep).lerp(cMud, 0.35);
    }
    // path
    const pd = pathDistance(x, z);
    if (pd < 2.1) {
      const pT = smoothstep(2.1, 0.35, pd);
      const dirt = cDirt.clone().multiplyScalar(0.86 + n3 * 0.28);
      col.lerp(dirt, pT * 0.9);
    }
    // northern foothill
    if (z < -80) {
      col.lerp(cAlpine, smoothstep(-80, -110, z) * 0.65);
      const snowT = smoothstep(13.5, 18.5, y + (n2 - 0.5) * 6) * smoothstep(-104, -130, z);
      col.lerp(cSnow, snowT * 0.9);
    }
    colors[i * 3] = col.r; colors[i * 3 + 1] = col.g; colors[i * 3 + 2] = col.b;
  }
  terrainGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  const detailTex = createTerrainDetailTexture();
  const terrainMat = new THREE.MeshStandardMaterial({ vertexColors: true, map: detailTex, roughness: 0.97, metalness: 0 });
  const terrain = new THREE.Mesh(terrainGeo, terrainMat);
  terrain.receiveShadow = true;
  terrain.name = 'terrain';
  scene.add(terrain);

  // ---------------- distant mountains ----------------
  const farRange = createMountainRange({
    zRidge: -360, width: 900, depth: 120, centerX: -30, base: 92, detail: 22, seed: 2.3, snowline: 126,
    peaks: [
      { x: -330, h: 205, w: 75 }, { x: -225, h: 228, w: 62 }, { x: -128, h: 178, w: 58 },
      { x: -40, h: 214, w: 55 }, { x: 52, h: 245, w: 54 }, { x: 152, h: 192, w: 62 },
      { x: 250, h: 225, w: 68 }, { x: 355, h: 188, w: 80 },
    ],
    segX: 170, segZ: 14, forestLine: 0, hazeRock: '#5c6d86', warmRock: '#8f8b8d',
  });
  farRange.position.y = 5;
  scene.add(farRange);

  const midRange = createMountainRange({
    zRidge: -270, width: 640, depth: 95, centerX: -25, base: 62, detail: 17, seed: 5.1, snowline: 88,
    peaks: [
      { x: -250, h: 118, w: 62 }, { x: -158, h: 152, w: 50 }, { x: -76, h: 128, w: 46 },
      { x: 6, h: 142, w: 48 }, { x: 88, h: 125, w: 44 }, { x: 178, h: 150, w: 54 }, { x: 268, h: 115, w: 64 },
    ],
    segX: 150, segZ: 14, forestLine: 30, hazeRock: '#43586a', warmRock: '#73787a',
  });
  midRange.position.y = 3;
  scene.add(midRange);

  const nearRange = createMountainRange({
    zRidge: -198, width: 520, depth: 70, centerX: -25, base: 40, detail: 12, seed: 8.7, snowline: 135,
    peaks: [
      { x: -195, h: 62, w: 58 }, { x: -112, h: 82, w: 46 }, { x: -32, h: 66, w: 44 },
      { x: 44, h: 78, w: 48 }, { x: 124, h: 64, w: 50 }, { x: 208, h: 72, w: 56 },
    ],
    segX: 130, segZ: 10, forestLine: 42, hazeRock: '#36504a', warmRock: '#5b6a5c',
  });
  nearRange.position.y = 2;
  scene.add(nearRange);

  // ---------------- water ----------------
  const water = createWater();
  scene.add(water.mesh);

  // ---------------- nature ----------------
  const rng = makeRng(202512);
  const nature = createInstancedNature(scene, rng);

  // ---------------- camp & station ----------------
  const campGroup = new THREE.Group();
  scene.add(campGroup);
  const tentTex = createTentTexture();
  const tentMat = new THREE.MeshStandardMaterial({ color: 0xffffff, map: tentTex, roughness: 0.96 });
  const woodTex = createWoodTexture('#77522f');
  const woodMat = new THREE.MeshStandardMaterial({ color: 0xd8b58c, map: woodTex, roughness: 0.85 });
  const darkWoodMat = new THREE.MeshStandardMaterial({ color: 0x7a5a3c, map: woodTex, roughness: 0.85 });
  const ropeMat = new THREE.MeshStandardMaterial({ color: 0xb7a17a, roughness: 1 });
  const metalMat = new THREE.MeshStandardMaterial({ color: 0x3d3a36, roughness: 0.45, metalness: 0.75 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xd4a441, roughness: 0.35, metalness: 0.8 });

  const campY = valleyHeight(CAMP_CENTER.x, CAMP_CENTER.z);
  const placeOnGround = (obj, x, z, ry = 0, sink = 0) => {
    obj.position.set(x, valleyHeight(x, z) - sink, z);
    obj.rotation.y = ry;
    campGroup.add(obj);
    return obj;
  };
  const tentA = createTent(tentMat, darkWoodMat, ropeMat);
  placeOnGround(tentA, -13.9, -45.8, 0.52, 0.04);
  tentA.scale.setScalar(1.0);
  const tentB = createTent(tentMat, darkWoodMat, ropeMat);
  placeOnGround(tentB, -4.6, -45.6, -0.55, 0.04);
  tentB.scale.setScalar(0.95);
  const tentC = createTent(tentMat, darkWoodMat, ropeMat);
  placeOnGround(tentC, -15.6, -36.4, 2.62, 0.04);
  tentC.scale.setScalar(0.9);

  // campfire
  const firePos = new THREE.Vector3(-9.3, valleyHeight(-9.3, -41.2), -41.2);
  const fireGroup = new THREE.Group();
  fireGroup.position.copy(firePos);
  campGroup.add(fireGroup);
  const fireRingMat = new THREE.MeshStandardMaterial({ color: 0x6e6a61, roughness: 0.95, flatShading: true });
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * TAU;
    const st = new THREE.Mesh(new THREE.DodecahedronGeometry(0.2 + (i % 3) * 0.035, 0), fireRingMat);
    st.position.set(Math.cos(a) * 0.72, 0.1, Math.sin(a) * 0.72);
    st.rotation.set(i, i * 2, i * 0.5); st.castShadow = true;
    fireGroup.add(st);
  }
  const logMat = new THREE.MeshStandardMaterial({ color: 0x3d2a1b, roughness: 0.92 });
  for (let i = 0; i < 4; i++) {
    const a = i * (Math.PI / 2) + 0.35;
    const log = tubeBetween(new THREE.Vector3(Math.cos(a) * 0.55, 0.14, Math.sin(a) * 0.55), new THREE.Vector3(-Math.cos(a) * 0.3, 0.5, -Math.sin(a) * 0.3), 0.09, logMat);
    fireGroup.add(log);
  }
  const emberMat = new THREE.MeshBasicMaterial({ color: 0xff7a22 });
  const embers = new THREE.Mesh(new THREE.SphereGeometry(0.3, 8, 6), emberMat);
  embers.scale.y = 0.35; embers.position.y = 0.18; fireGroup.add(embers);
  const flameTex = createFlameTexture();
  const flameSprites = [];
  for (let i = 0; i < 3; i++) {
    const m = new THREE.SpriteMaterial({ map: flameTex, color: 0xffffff, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0.95, toneMapped: false });
    const s = new THREE.Sprite(m);
    s.position.set((i - 1) * 0.14, 0.85, (i - 1) * 0.06);
    s.scale.set(1.0, 1.5, 1);
    s.userData.phase = i * 2.1;
    fireGroup.add(s); flameSprites.push(s);
  }
  const fireLight = new THREE.PointLight(0xff8c3a, 14, 18, 2);
  fireLight.position.set(0, 1.1, 0);
  fireGroup.add(fireLight);
  // log seats
  const seatGeo = new THREE.CylinderGeometry(0.24, 0.27, 1.9, 9);
  for (const [ax, az, ry] of [[-8.0, -39.7, 0.6], [-10.6, -42.8, 1.0]]) {
    const seat = new THREE.Mesh(seatGeo, logMat);
    seat.rotation.z = Math.PI / 2; seat.rotation.y = ry;
    seat.position.set(ax, valleyHeight(ax, az) + 0.23, az);
    seat.castShadow = true; seat.receiveShadow = true; campGroup.add(seat);
  }

  // wagon
  const wagon = createWagon(woodMat, darkWoodMat, metalMat, tentMat);
  placeOnGround(wagon, -1.6, -37.2, -1.12, 0.02);

  // chest
  const chest = createChest(woodMat, goldMat, metalMat);
  chest.group.position.set(CHEST_POS.x, valleyHeight(CHEST_POS.x, CHEST_POS.z), CHEST_POS.z);
  chest.group.rotation.y = 0.55;
  campGroup.add(chest.group);
  const chestGlow = new THREE.PointLight(0xffc45a, 4.5, 6, 2);
  chestGlow.position.set(0, 1.0, 0);
  chest.group.add(chestGlow);

  // crates & barrels
  const cratePositions = [[-4.2, -38.7, 0.85, 0.3], [-3.3, -39.5, 0.62, 0.8], [1.0, -35.4, 0.75, 0.2], [-5.6, -43.8, 0.7, 0.5], [-12.7, -47.6, 0.8, 0.35]];
  for (const [x, z, s, ry] of cratePositions) {
    const c = createCrate(woodMat, s); placeOnGround(c, x, z, ry, 0.02);
  }
  const crateTop = createCrate(woodMat, 0.62);
  crateTop.position.set(-4.12, valleyHeight(-4.2, -38.7) + 0.85 * 0.85 - 0.02, -38.7); crateTop.rotation.y = 0.55; campGroup.add(crateTop);
  const barrelPositions = [[-5.6, -37.6, 0.4], [-14.8, -43.4, 1.1], [0.1, -39.9, 0.7], [-10.1, -47.0, 0.2]];
  for (const [x, z, ry] of barrelPositions) {
    const b = createBarrel(woodMat, metalMat); placeOnGround(b, x, z, ry, 0.02);
  }
  // bedrolls / small props
  for (const [x, z, ry] of [[-11.1, -46.6, 0.8], [-3.6, -46.7, -0.4]]) {
    const roll = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 1.0, 9), tentMat);
    roll.rotation.z = Math.PI / 2; roll.rotation.y = ry; roll.position.set(x, valleyHeight(x, z) + 0.15, z);
    roll.castShadow = true; campGroup.add(roll);
  }
  // camp sign at entrance
  {
    const signTex = createSignTexture('ACAMPAMENTO DOS CORVOS', { w: 640, h: 150, bg: '#3a291b', fg: '#e9d3a1', border: '#8d6a3b', borderW: 7 });
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(2.9, 0.68), new THREE.MeshStandardMaterial({ map: signTex, roughness: 0.85 }));
    const sx = -13.6, sz = -31.5;
    const gy = valleyHeight(sx, sz);
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 2.6, 7), darkWoodMat);
    post.position.set(sx, gy + 1.3, sz); post.castShadow = true; campGroup.add(post);
    sign.position.set(sx + 1.25, gy + 2.2, sz); sign.rotation.y = 0.35; sign.castShadow = true; campGroup.add(sign);
  }

  // ---------------- station ----------------
  const stationGroup = new THREE.Group();
  scene.add(stationGroup);
  {
    const sx = STATION_POS.x, sz = STATION_POS.z;
    const gy = valleyHeight(sx, sz);
    const platform = new THREE.Mesh(new THREE.BoxGeometry(6.4, 0.28, 3.8), darkWoodMat);
    platform.position.set(sx, gy + 0.08, sz); platform.rotation.y = 0.35; platform.receiveShadow = true; platform.castShadow = true;
    stationGroup.add(platform);
    // arch sign
    for (const side of [-1, 1]) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.14, 4.0, 8), darkWoodMat);
      post.position.set(sx + side * 1.9, gy + 2.0, sz + 0.6 - side * 0.65); post.castShadow = true; stationGroup.add(post);
    }
    const beam = new THREE.Mesh(new THREE.BoxGeometry(4.5, 0.18, 0.18), darkWoodMat);
    beam.position.set(sx, gy + 4.0, sz + 0.6); beam.rotation.y = 0.33; beam.castShadow = true; stationGroup.add(beam);
    const signTex = createSignTexture('SAINT VALE', { w: 700, h: 180, sub: 'ESTAÇÃO DA FRONTEIRA  ·  12 KM', bg: '#2d2016', fg: '#f0d9a5', border: '#b68d51', borderW: 9 });
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(3.8, 1.0), new THREE.MeshStandardMaterial({ map: signTex, roughness: 0.8 }));
    sign.position.set(sx, gy + 3.35, sz + 0.75); sign.rotation.y = 0.33;
    stationGroup.add(sign);
    // station lamp post
    const lampPost = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 3.0, 7), metalMat);
    const lx = sx + 2.6, lz = sz - 0.5;
    lampPost.position.set(lx, valleyHeight(lx, lz) + 1.5, lz); lampPost.castShadow = true; stationGroup.add(lampPost);
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.06, 0.06), metalMat); arm.position.set(lx - 0.32, gy + 3.05, lz); arm.rotation.y = 0.33; stationGroup.add(arm);
    const lampMat = new THREE.MeshStandardMaterial({ color: 0xffd58c, emissive: 0xffb347, emissiveIntensity: 1.6, roughness: 0.3 });
    const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.34, 0.24), lampMat); lamp.position.set(lx - 0.62, gy + 2.83, lz + 0.2); stationGroup.add(lamp);
    // bench + crates
    const bench = createCrate(woodMat, 0.8); bench.scale.set(2.0, 0.55, 0.7);
    bench.position.set(sx - 1.4, gy + 0.2, sz - 0.4); bench.rotation.y = 0.35; stationGroup.add(bench);
    const stBarrel = createBarrel(woodMat, metalMat); stBarrel.position.set(sx + 1.7, gy + 0.2, sz - 1.0); stationGroup.add(stBarrel);
    const stCrate = createCrate(woodMat, 0.8); stCrate.position.set(sx - 2.3, gy + 0.2, sz + 1.1); stCrate.rotation.y = 0.8; stationGroup.add(stCrate);
    // travel trunk (the gold is loaded here)
    const trunk = createChest(darkWoodMat, goldMat, metalMat); trunk.group.scale.setScalar(0.75);
    trunk.group.position.set(sx - 1.0, gy + 1.0, sz - 0.9); trunk.group.rotation.y = 0.35; trunk.lid.rotation.x = -0.2;
    stationGroup.add(trunk.group);
  }

  // ---------------- fx ----------------
  const marker = createObjectiveMarker();
  scene.add(marker.group);
  const tracers = createTracerPool(scene, 16);
  const particleTex = createSoftParticleTexture(255, 246, 228, 1);
  const particles = createParticlePool(scene, 72, particleTex);
  const muzzleFlash = createMuzzleFlash(scene);
  const smokeTex = createSmokeTexture();

  // floating pollen / dust motes for depth
  const moteCount = 110;
  const moteGeo = new THREE.BufferGeometry();
  const motePos = new Float32Array(moteCount * 3);
  for (let i = 0; i < moteCount; i++) {
    motePos[i * 3] = (rng() - 0.5) * 34; motePos[i * 3 + 1] = rng() * 7; motePos[i * 3 + 2] = (rng() - 0.5) * 30;
  }
  moteGeo.setAttribute('position', new THREE.BufferAttribute(motePos, 3));
  const moteMat = new THREE.PointsMaterial({ map: particleTex, color: 0xffedc2, size: 0.055, transparent: true, opacity: 0.55, depthWrite: false, sizeAttenuation: true, blending: THREE.AdditiveBlending });
  const motes = new THREE.Points(moteGeo, moteMat);
  motes.frustumCulled = false;
  scene.add(motes);

  // ---------------- update ----------------
  let smokeT = 0;
  const tmpV = new THREE.Vector3();
  function update(dt, elapsed, cam, focus) {
    sky.setTime(elapsed);
    if (cam) sky.mesh.position.set(cam.position.x, 0, cam.position.z);
    nature.grassUniform.value = elapsed;
    water.uniforms.uTime.value = elapsed;
    marker.update(dt, elapsed);
    tracers.update(dt);
    particles.update(dt);
    muzzleFlash.update(dt);
    // campfire flame + light flicker
    fireLight.intensity = 12.5 + Math.sin(elapsed * 11.3) * 2.2 + Math.sin(elapsed * 23.7) * 1.3;
    for (const s of flameSprites) {
      const p = s.userData.phase;
      const wob = Math.sin(elapsed * 9 + p) * 0.12;
      s.scale.set(0.9 + Math.sin(elapsed * 7 + p) * 0.14, 1.45 + wob, 1);
      s.position.x = Math.sin(p * 1.7) * 0.1 + Math.sin(elapsed * 5 + p) * 0.03;
      s.material.opacity = 0.82 + Math.sin(elapsed * 13 + p) * 0.14;
    }
    // smoke
    smokeT += dt;
    if (smokeT > 0.15) {
      smokeT = 0;
      tmpV.set(firePos.x + (Math.random() - 0.5) * 0.3, firePos.y + 1.2, firePos.z + (Math.random() - 0.5) * 0.3);
      particles.spawn(tmpV, {
        vel: new THREE.Vector3(0.25 + Math.random() * 0.35, 1.15 + Math.random() * 0.4, -0.15 + Math.random() * 0.4),
        life: 3.4 + Math.random() * 1.4, size: 0.75, color: 0xcfc8bc, opacity: 0.22, grow: 3.2, drag: 0.12, gravity: -0.12,
        // use textured smoke instead of plain soft sprite by overriding below
      });
      const p = particles; // (smoke uses same particle pool; texture is soft, tinted gray)
    }
    if (focus) setShadowFocus(focus.x, focus.z);
    motes.position.set(cam ? cam.position.x : 0, 0, cam ? cam.position.z : 0);
    motes.rotation.y = elapsed * 0.008;
  }

  return {
    scene, camera, sun, hemi, ambient, sky, terrain, nature, water, marker, tracers, particles, muzzleFlash,
    firePos, chest, chestGlow, fireLight, update, setShadowFocus, heightAt: valleyHeight,
    chestOpened: false,
    openChest() {
      this.chestOpened = true;
      chest.lid.rotation.x = -1.18;
      chest.goldGroup.visible = true;
      chestGlow.intensity = 2.2;
    },
    resetChest() {
      this.chestOpened = false;
      chest.lid.rotation.x = 0;
      chest.goldGroup.visible = false;
      chestGlow.intensity = 4.5;
    },
    sunDir,
  };
}
