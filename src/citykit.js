import * as THREE from 'three';
import { makeRng, TAU } from './util.js';
import { createFacadeTexture, createSignTexture, createWoodTexture, createBarkTexture } from './art.js';

export function tubeBetween(a, b, radius, mat, radial = 6) {
  const dir = new THREE.Vector3().subVectors(b, a);
  const len = dir.length();
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, len, radial), mat);
  mesh.position.copy(a).addScaledVector(dir, 0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
  mesh.castShadow = true;
  return mesh;
}

export function frustumGeometry(wb, db, wt, dt, h) {
  const hb = [new THREE.Vector3(-wb / 2, 0, -db / 2), new THREE.Vector3(wb / 2, 0, -db / 2), new THREE.Vector3(wb / 2, 0, db / 2), new THREE.Vector3(-wb / 2, 0, db / 2)];
  const ht = [new THREE.Vector3(-wt / 2, h, -dt / 2), new THREE.Vector3(wt / 2, h, -dt / 2), new THREE.Vector3(wt / 2, h, dt / 2), new THREE.Vector3(-wt / 2, h, dt / 2)];
  const pos = [], uv = [], idx = [];
  const face = (a, b, c, d, u0, v0, u1, v1) => {
    const base = pos.length / 3;
    pos.push(...a.toArray(), ...b.toArray(), ...c.toArray(), ...d.toArray());
    uv.push(u0, v0, u1, v0, u1, v1, u0, v1);
    idx.push(base, base + 1, base + 2, base, base + 2, base + 3);
  };
  face(hb[3], hb[2], ht[2], ht[3], 0, 0, 1, 1); // front
  face(hb[2], hb[1], ht[1], ht[2], 0, 0, 1, 1); // right
  face(hb[1], hb[0], ht[0], ht[1], 0, 0, 1, 1); // back
  face(hb[0], hb[3], ht[3], ht[0], 0, 0, 1, 1); // left
  face(ht[0], ht[3], ht[2], ht[1], 0, 0, 1, 1); // top
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}

/* ------------------------------------------------------------------ */
/*  Generic city building                                              */
/* ------------------------------------------------------------------ */

export function createBuilding({
  x, z, w, d, h, rotY = 0, front, side = null, plain = '#b6a286', roofColor = '#48525a',
  roofH = 2.8, roofInset = 0.78, cornice = true, baseColor = '#d8ccb6', coattails = false,
}) {
  const group = new THREE.Group();
  group.position.set(x, 0, z);
  group.rotation.y = rotY;

  const fMat = new THREE.MeshStandardMaterial({ map: createFacadeTexture(front), roughness: 0.88, metalness: 0.0 });
  const sOpts = side || { ...front, sign: '', sub: '', shops: [], width: 512, height: 640 };
  const sMat = new THREE.MeshStandardMaterial({ map: createFacadeTexture({ ...sOpts, sign: sOpts.sign ?? '', shops: sOpts.shops ?? [], width: sOpts.width || 512, height: sOpts.height || 640 }), roughness: 0.88 });
  const plainMat = new THREE.MeshStandardMaterial({ color: plain, roughness: 0.9 });
  const roofMat = new THREE.MeshStandardMaterial({ color: roofColor, roughness: 0.78, metalness: 0.05 });
  const trimMat = new THREE.MeshStandardMaterial({ color: (front.trim || '#e9dcc4'), roughness: 0.82 });

  // core box with facade only on the front
  const core = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), [plainMat, plainMat, plainMat, plainMat, fMat, plainMat]);
  core.position.y = h / 2;
  core.castShadow = true; core.receiveShadow = true;
  group.add(core);
  // both sides as facade too (nice from side streets)
  const sideR = new THREE.Mesh(new THREE.PlaneGeometry(d, h), sMat);
  sideR.position.set(w / 2 + 0.012, h / 2, 0); sideR.rotation.y = Math.PI / 2;
  sideR.receiveShadow = true; group.add(sideR);
  const sideL = new THREE.Mesh(new THREE.PlaneGeometry(d, h), sMat.clone());
  sideL.position.set(-w / 2 - 0.012, h / 2, 0); sideL.rotation.y = -Math.PI / 2;
  sideL.receiveShadow = true; group.add(sideL);

  // cornices
  if (cornice) {
    const cTop = new THREE.Mesh(new THREE.BoxGeometry(w + 0.8, 0.55, d + 0.8), trimMat);
    cTop.position.y = h - 0.15; cTop.castShadow = true; group.add(cTop);
    const cMid = new THREE.Mesh(new THREE.BoxGeometry(w + 0.35, 0.26, d + 0.35), trimMat);
    cMid.position.y = h * 0.73; cMid.castShadow = true; group.add(cMid);
    const cLow = new THREE.Mesh(new THREE.BoxGeometry(w + 0.3, 0.22, d + 0.3), trimMat);
    cLow.position.y = h * 0.215; cLow.castShadow = true; group.add(cLow);
  }
  // mansard roof
  const roof = new THREE.Mesh(frustumGeometry(w + 0.4, d + 0.4, (w + 0.4) * roofInset, (d + 0.4) * (roofInset - 0.08), roofH), roofMat);
  roof.position.y = h + 0.1;
  roof.castShadow = true; roof.receiveShadow = true;
  group.add(roof);
  const ridge = new THREE.Mesh(new THREE.BoxGeometry((w + 0.4) * roofInset + 0.25, 0.2, (d + 0.4) * (roofInset - 0.08) + 0.25), roofMat);
  ridge.position.y = h + 0.1 + roofH;
  group.add(ridge);
  // roof cresting ornament along front edge
  const crest = new THREE.Mesh(new THREE.BoxGeometry(w + 0.45, 0.28, 0.12), roofMat);
  crest.position.set(0, h + 0.38, (d + 0.42) / 2 - 0.05);
  group.add(crest);

  // chimneys
  const rng = makeRng(Math.abs(Math.round(x * 13 + z * 7)) + 3);
  const nCh = 1 + Math.floor(rng() * 2);
  for (let i = 0; i < nCh; i++) {
    const ch = new THREE.Mesh(new THREE.BoxGeometry(0.75, 1.7, 0.75), new THREE.MeshStandardMaterial({ color: '#8f6a55', roughness: 0.9 }));
    ch.position.set((i === 0 ? -1 : 1) * (w * 0.28 + rng() * 1.5), h + roofH * 0.55, -d * 0.12 + (rng() - 0.5) * d * 0.3);
    ch.castShadow = true; group.add(ch);
    const cap = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.16, 0.95), new THREE.MeshStandardMaterial({ color: '#655b54', roughness: 0.85 }));
    cap.position.copy(ch.position); cap.position.y += 0.9; group.add(cap);
  }
  // hero-like vertical signs/banners flanking the facade on some buildings
  if (coattails && front.sign) {
    const bannerTex = createSignTexture(front.sign.split(' ')[0], { w: 192, h: 512, bg: '#7c241d', fg: '#f1dcb2', border: '#cba45e', borderW: 8, family: 'Rye, Georgia, serif' });
    for (const sx of [-1, 1]) {
      const ban = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 2.9), new THREE.MeshStandardMaterial({ map: bannerTex, roughness: 0.8, side: THREE.DoubleSide }));
      ban.position.set(sx * (w / 2 - 1.1), h * 0.68, d / 2 + 0.28);
      group.add(ban);
    }
  }
  group.userData = { w, d, h, roofH };
  return group;
}

/* ------------------------------------------------------------------ */
/*  Deciduous trees                                                    */
/* ------------------------------------------------------------------ */

export function createDeciduousTree(seed = 1, scale = 1) {
  const rng = makeRng(seed * 131 + 7);
  const g = new THREE.Group();
  const bark = createBarkTexture();
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x8f7a63, map: bark, roughness: 0.95 });
  const trunkH = (3.0 + rng() * 0.8) * scale;
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.2 * scale, 0.34 * scale, trunkH, 9), trunkMat);
  trunk.position.y = trunkH / 2; trunk.castShadow = true; trunk.receiveShadow = true; g.add(trunk);
  // roots flare
  const root = new THREE.Mesh(new THREE.CylinderGeometry(0.34 * scale, 0.52 * scale, 0.35, 9), trunkMat);
  root.position.y = 0.16 * scale; root.castShadow = true; g.add(root);
  // branches
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * TAU + rng() * 0.6;
    const len = (1.5 + rng() * 1.0) * scale;
    const br = tubeBetween(
      new THREE.Vector3(Math.cos(a) * 0.12 * scale, trunkH * (0.74 + i * 0.04), Math.sin(a) * 0.12 * scale),
      new THREE.Vector3(Math.cos(a) * len, trunkH + (0.7 + rng() * 0.6) * scale, Math.sin(a) * len),
      0.095 * scale, trunkMat, 6,
    );
    g.add(br);
  }
  // canopy blobs
  const greens = ['#3f6931', '#4d7a36', '#5c883d', '#456f34', '#6b9045', '#3a5f31'];
  const mats = greens.map(c => new THREE.MeshStandardMaterial({ color: c, roughness: 0.95, metalness: 0 }));
  const cy = trunkH + 2.3 * scale;
  const blobs = [
    [0, 0, 0, 2.25], [-1.5, -0.4, 0.4, 1.65], [1.5, -0.25, 0.25, 1.7], [0.3, -0.3, -1.4, 1.6],
    [-0.4, 0.9, 0.2, 1.7], [-0.6, -0.7, -0.9, 1.5], [0.8, 0.7, -0.6, 1.5], [1.0, -0.8, 0.7, 1.4],
    [-1.2, 0.6, 1.1, 1.45], [0.2, 1.7, 0.15, 1.35],
  ];
  for (let i = 0; i < blobs.length; i++) {
    const [bx, by, bz, br] = blobs[i];
    const geo = new THREE.IcosahedronGeometry(1, 2);
    // organic vertex wobble
    const pos = geo.attributes.position;
    for (let k = 0; k < pos.count; k++) {
      const vx = pos.getX(k), vy = pos.getY(k), vz = pos.getZ(k);
      const w = 1 + 0.10 * Math.sin(vx * 5 + i) * Math.cos(vz * 4 + i * 2) + 0.07 * Math.sin(vy * 6 + i);
      pos.setXYZ(k, vx * w, vy * w, vz * w);
    }
    geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, mats[(i + seed) % mats.length]);
    m.position.set(bx * scale, cy + by * scale, bz * scale);
    m.scale.set(br * scale, br * 0.82 * scale, br * scale);
    m.rotation.set(rng() * 3, rng() * 3, rng() * 3);
    m.castShadow = true; m.receiveShadow = true;
    g.add(m);
  }
  // tree pit (dirt circle)
  const pit = new THREE.Mesh(new THREE.CircleGeometry(0.95 * scale, 14), new THREE.MeshStandardMaterial({ color: 0x4c3a29, roughness: 1 }));
  pit.rotation.x = -Math.PI / 2; pit.position.y = 0.03; g.add(pit);
  return g;
}

/* ------------------------------------------------------------------ */
/*  Street furniture                                                   */
/* ------------------------------------------------------------------ */

let sharedMats = null;
function mats() {
  if (!sharedMats) {
    sharedMats = {
      iron: new THREE.MeshStandardMaterial({ color: 0x1e2321, roughness: 0.5, metalness: 0.7 }),
      glass: new THREE.MeshStandardMaterial({ color: 0xffe2a8, emissive: 0xffb455, emissiveIntensity: 1.4, roughness: 0.25, metalness: 0.1, transparent: true, opacity: 0.92 }),
      wood: new THREE.MeshStandardMaterial({ color: 0x6d5037, roughness: 0.88 }),
      woodDark: new THREE.MeshStandardMaterial({ color: 0x3c2a1c, roughness: 0.88 }),
      stone: new THREE.MeshStandardMaterial({ color: 0xa8a59e, roughness: 0.9 }),
      brass: new THREE.MeshStandardMaterial({ color: 0xb99752, roughness: 0.35, metalness: 0.8 }),
      cream: new THREE.MeshStandardMaterial({ color: 0xe7dcc5, roughness: 0.75 }),
    };
  }
  return sharedMats;
}

export function createStreetLamp(scale = 1) {
  const m = mats();
  const g = new THREE.Group();
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.44, 0.5, 10), m.iron); base.position.y = 0.25; base.castShadow = true; g.add(base);
  const base2 = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.3, 0.35, 10), m.iron); base2.position.y = 0.65; base2.castShadow = true; g.add(base2);
  const post = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.11, 3.9, 9), m.iron); post.position.y = 2.6; post.castShadow = true; g.add(post);
  for (const y of [1.3, 3.9]) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.115, 0.035, 6, 12), m.iron); ring.rotation.x = Math.PI / 2; ring.position.y = y; g.add(ring);
  }
  // crossarm with two lanterns
  const arm = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.075, 0.075), m.iron); arm.position.y = 4.55; arm.castShadow = true; g.add(arm);
  for (const sx of [-1, 1]) {
    const curl = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.035, 5, 10, Math.PI), m.iron);
    curl.position.set(sx * 0.55, 4.36, 0); curl.rotation.z = sx > 0 ? 0.3 : Math.PI - 0.3; g.add(curl);
    const cap = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.22, 8), m.iron); cap.position.set(sx * 0.8, 4.44, 0); g.add(cap);
    const lantern = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.2, 0.42, 6), m.glass); lantern.position.set(sx * 0.8, 4.13, 0); g.add(lantern);
    const bottom = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.16, 6), m.iron); bottom.rotation.x = Math.PI; bottom.position.set(sx * 0.8, 3.85, 0); g.add(bottom);
    // frame ribs
    for (let i = 0; i < 4; i++) {
      const rib = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.46, 0.025), m.iron);
      const a = (i / 4) * TAU + Math.PI / 4;
      rib.position.set(sx * 0.8 + Math.cos(a) * 0.17, 4.13, Math.sin(a) * 0.17); g.add(rib);
    }
  }
  // top finial
  const fin = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.45, 6), m.iron); fin.position.y = 4.95; g.add(fin);
  const ball = new THREE.Mesh(new THREE.SphereGeometry(0.1, 8, 6), m.brass); ball.position.y = 4.72; g.add(ball);
  g.scale.setScalar(scale);
  // soft warm halo sprite
  g.userData.glassMat = m.glass;
  return g;
}

export function createUtilityPole(height = 10.2) {
  const m = mats();
  const g = new THREE.Group();
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.21, height, 9), m.woodDark);
  pole.position.y = height / 2; pole.castShadow = true; g.add(pole);
  const arms = [[height - 0.55, 2.8], [height - 1.35, 2.2]];
  for (const [y, len] of arms) {
    const arm = new THREE.Mesh(new THREE.BoxGeometry(len, 0.14, 0.16), m.woodDark);
    arm.position.y = y; arm.castShadow = true; g.add(arm);
    for (const sx of [-1, -0.55, 0.55, 1]) {
      const ins = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.075, 0.18, 7), m.cream);
      ins.position.set(sx * len * 0.46, y + 0.16, 0); g.add(ins);
    }
    // diagonal braces
    for (const sx of [-1, 1]) {
      const br = tubeBetween(new THREE.Vector3(0, y - 0.7, 0), new THREE.Vector3(sx * len * 0.35, y - 0.02, 0), 0.035, m.woodDark, 5);
      g.add(br);
    }
  }
  // step bolts
  for (let i = 0; i < 5; i++) {
    const bolt = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.26, 5), m.iron);
    bolt.rotation.z = Math.PI / 2; bolt.position.set((i % 2 ? 1 : -1) * 0.19, 2.2 + i * 0.85, 0); g.add(bolt);
  }
  // paper notice
  const notice = new THREE.Mesh(new THREE.PlaneGeometry(0.55, 0.72), new THREE.MeshStandardMaterial({ color: 0xe0d2b4, roughness: 0.95 }));
  notice.position.set(0.0, 2.55, 0.185); g.add(notice);
  const inkTex = createSignTexture('PROCURA-SE', { w: 256, h: 160, bg: '#d9c8a6', fg: '#3a2a1d', border: '#7a5a3a', borderW: 4, sub: 'BANDO DOS CORVOS · $500', family: 'Rye, Georgia, serif' });
  notice.material = new THREE.MeshStandardMaterial({ map: inkTex, roughness: 0.95 });
  return g;
}

export function addWire(scene, a, b, sag = 1.2, segments = 14, color = 0x22201c, opacity = 0.85) {
  const pts = [];
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const x = a.x + (b.x - a.x) * t;
    const y = a.y + (b.y - a.y) * t - Math.sin(Math.PI * t) * sag;
    const z = a.z + (b.z - a.z) * t;
    pts.push(new THREE.Vector3(x, y, z));
  }
  const geo = new THREE.BufferGeometry().setFromPoints(pts);
  const line = new THREE.Line(geo, new THREE.LineBasicMaterial({ color, transparent: true, opacity }));
  scene.add(line);
  return line;
}

export function createRibbon(pointsOrCurve, offset, width, y, mat, samples = 180, uvAlong = 20, closed = false) {
  const pos = [], uv = [], idx = [];
  const curve = pointsOrCurve;
  const n = samples;
  for (let i = 0; i < n; i++) {
    const t = i / n;
    const p = curve.getPointAt(closed ? t : t);
    const tan = curve.getTangentAt(t).normalize();
    const nx = -tan.z, nz = tan.x;
    const c = offset;
    const lx = p.x + nx * (c - width / 2), lz = p.z + nz * (c - width / 2);
    const rx = p.x + nx * (c + width / 2), rz = p.z + nz * (c + width / 2);
    pos.push(lx, y, lz, rx, y, rz);
    uv.push(0, t * uvAlong, 1, t * uvAlong);
    if (i < n - 1) {
      const a = i * 2, b = a + 1, c2 = a + 2, d2 = a + 3;
      idx.push(a, c2, b, b, c2, d2);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  const mesh = new THREE.Mesh(geo, mat);
  mesh.receiveShadow = true;
  return mesh;
}

export function createCrateProp(size = 0.9, woodTex = null) {
  const m = mats();
  const g = new THREE.Group();
  const wm = woodTex ? new THREE.MeshStandardMaterial({ color: 0xd9b68a, map: woodTex, roughness: 0.86 }) : m.wood;
  const box = new THREE.Mesh(new THREE.BoxGeometry(size, size * 0.86, size), wm);
  box.position.y = size * 0.43; box.castShadow = true; box.receiveShadow = true; g.add(box);
  for (const y of [size * 0.08, size * 0.78]) {
    for (const [dx, dz, w, d] of [[0, size / 2 + 0.014, size * 1.02, 0.05], [0, -size / 2 - 0.014, size * 1.02, 0.05], [size / 2 + 0.014, 0, 0.05, size * 1.02], [-size / 2 - 0.014, 0, 0.05, size * 1.02]]) {
      const b = new THREE.Mesh(new THREE.BoxGeometry(w, 0.08, d), m.woodDark);
      b.position.set(dx, y, dz); g.add(b);
    }
  }
  const diag = new THREE.Mesh(new THREE.BoxGeometry(size * 1.18, 0.075, 0.05), m.woodDark);
  diag.position.set(0, size * 0.43, size / 2 + 0.018); diag.rotation.z = 0.72; g.add(diag);
  return g;
}

export function createBarrelProp() {
  const m = mats();
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 0.98, 14), m.wood);
  body.position.y = 0.49; body.castShadow = true; body.receiveShadow = true; g.add(body);
  const belly = new THREE.Mesh(new THREE.CylinderGeometry(0.39, 0.39, 0.52, 14), m.wood);
  belly.position.y = 0.49; g.add(belly);
  for (const y of [0.16, 0.49, 0.82]) {
    const hoop = new THREE.Mesh(new THREE.TorusGeometry(0.365, 0.024, 5, 16), m.iron); hoop.rotation.x = Math.PI / 2; hoop.position.set(0, y, 0); g.add(hoop);
  }
  return g;
}

export function createBench() {
  const m = mats();
  const g = new THREE.Group();
  for (let i = 0; i < 4; i++) {
    const slat = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.06, 0.13), m.wood);
    slat.position.set(0, 0.5, -0.18 + i * 0.14); slat.castShadow = true; g.add(slat);
  }
  for (let i = 0; i < 3; i++) {
    const slat = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.13, 0.055), m.wood);
    slat.position.set(0, 0.72 + i * 0.16, -0.32); slat.rotation.x = -0.18; slat.castShadow = true; g.add(slat);
  }
  for (const sx of [-0.86, 0.86]) {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.5, 0.5), m.iron);
    leg.position.set(sx, 0.25, -0.04); g.add(leg);
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 0.58), m.iron);
    arm.position.set(sx, 0.68, -0.04); g.add(arm);
    const armPost = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.46, 0.07), m.iron);
    armPost.position.set(sx, 0.44, 0.24); g.add(armPost);
    const back = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.68, 0.07), m.iron);
    back.position.set(sx, 0.83, -0.33); back.rotation.x = -0.18; g.add(back);
  }
  return g;
}

export { mats as sharedStreetMats };
