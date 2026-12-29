import * as THREE from 'three';
import { createFacadeTexture, createSignTexture, canvasTexture } from './art.js';
import { frustumGeometry } from './citykit.js';

export const SPALDING_CORNER = { x: -1.8, z: -19.3 };

function flagTexture() {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 160;
  const x = c.getContext('2d');
  const g = x.createLinearGradient(0, 0, 256, 160);
  g.addColorStop(0, '#a32f25'); g.addColorStop(1, '#7b1c16');
  x.fillStyle = g; x.fillRect(0, 0, 256, 160);
  x.strokeStyle = '#e5c27c'; x.lineWidth = 10; x.strokeRect(8, 8, 240, 144);
  x.fillStyle = '#f3dfb6'; x.font = '700 112px Rye, Georgia, serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
  x.fillText('S', 128, 88);
  return canvasTexture(c);
}

export function createSpalding() {
  const group = new THREE.Group();
  const CX = 13, CZ = -29.75, W = 30, D = 20.5, H = 18.8;

  const trimMat = new THREE.MeshStandardMaterial({ color: 0xeadbc0, roughness: 0.8 });
  const trimShade = new THREE.MeshStandardMaterial({ color: 0xcbb999, roughness: 0.85 });
  const plainMat = new THREE.MeshStandardMaterial({ color: 0xc6b391, roughness: 0.9 });
  const roofMat = new THREE.MeshStandardMaterial({ color: 0x3f4c55, roughness: 0.72, metalness: 0.1 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xcaa257, roughness: 0.34, metalness: 0.75, emissive: 0x3d2c0d, emissiveIntensity: 0.12 });
  const goldBright = new THREE.MeshStandardMaterial({ color: 0xd9b45e, roughness: 0.28, metalness: 0.82 });
  const darkWindow = new THREE.MeshStandardMaterial({ color: 0x15222d, roughness: 0.22, metalness: 0.35, emissive: 0x0c1218, emissiveIntensity: 0.4 });

  // ---------------- main block ----------------
  const core = new THREE.Mesh(new THREE.BoxGeometry(W, H, D), plainMat);
  core.position.set(CX, H / 2, CZ);
  core.castShadow = true; core.receiveShadow = true;
  group.add(core);

  const southTex = createFacadeTexture({
    width: 1024, height: 656, floors: 3, bays: 7, base: '#d2c09f', trim: '#f1e3c8', accent: '#9f2d24',
    sign: 'SPALDING', sub: 'ARMARINHO & NOVIDADES',
    shops: ['SPALDING', 'TECIDOS', 'MODAS', 'CHARUTOS', 'RELOJOARIA', 'LIVRARIA', 'MALAS'], awning: true,
  });
  const southMat = new THREE.MeshStandardMaterial({ map: southTex, roughness: 0.86 });
  const south = new THREE.Mesh(new THREE.PlaneGeometry(W, H), southMat);
  south.position.set(CX, H / 2, CZ + D / 2 + 0.012);
  south.receiveShadow = true;
  group.add(south);

  const westW = 768, westH = 704;
  const westTex = createFacadeTexture({
    width: westW, height: westH, floors: 3, bays: 5, base: '#d0be9d', trim: '#f1e3c8', accent: '#9f2d24',
    sign: 'SPALDING', sub: 'ARTIGOS FINOS',
    shops: ['TECIDOS', 'MODAS', 'MALAS', 'CHAPÉUS', 'CALÇADOS'], awning: true,
  });
  const westMat = new THREE.MeshStandardMaterial({ map: westTex, roughness: 0.86 });
  const west = new THREE.Mesh(new THREE.PlaneGeometry(D, H), westMat);
  west.position.set(CX - W / 2 - 0.012, H / 2, CZ);
  west.rotation.y = -Math.PI / 2;
  west.receiveShadow = true;
  group.add(west);

  // horizontal ledges on both facades
  const addLedge = (axis, along, fixed, y, len, h, depth, mat) => {
    const geo = axis === 'z' ? new THREE.BoxGeometry(len, h, depth) : new THREE.BoxGeometry(depth, h, len);
    const m = new THREE.Mesh(geo, mat);
    if (axis === 'z') m.position.set(along, y, fixed); else m.position.set(fixed, y, along);
    m.castShadow = true; group.add(m);
    // shadow line under ledge
    const s = new THREE.Mesh(new THREE.BoxGeometry(axis === 'z' ? len : depth * 0.7, h * 0.4, axis === 'z' ? depth * 0.7 : len), trimShade);
    if (axis === 'z') s.position.set(along, y - h * 0.65, fixed - 0.05); else s.position.set(fixed - 0.05, y - h * 0.65, along);
    group.add(s);
  };
  const southFront = CZ + D / 2;
  const westFront = CX - W / 2;
  for (const [y, h, d] of [[4.34, 0.22, 0.34], [5.72, 0.16, 0.26], [9.62, 0.16, 0.26], [13.48, 0.16, 0.26], [17.35, 0.34, 0.45], [18.52, 0.56, 0.68]]) {
    addLedge('z', CX, southFront + d / 2 - 0.02, y, W + 0.38, h, d, trimMat);
    addLedge('x', westFront - d / 2 + 0.02, CZ, y, D + 0.38, h, d, trimMat);
  }
  // gold sign trim on main facade
  addLedge('z', CX, southFront + 0.26, 6.3, W + 0.1, 0.07, 0.2, goldMat);
  addLedge('z', CX, southFront + 0.26, 4.93, W + 0.1, 0.07, 0.2, goldMat);
  addLedge('x', westFront - 0.26, CZ, 6.3, D + 0.1, 0.07, 0.2, goldMat);
  addLedge('x', westFront - 0.26, CZ, 4.93, D + 0.1, 0.07, 0.2, goldMat);

  // mansard roof
  const roof = new THREE.Mesh(frustumGeometry(W + 0.7, D + 0.7, 24.4, 15.2, 3.95), roofMat);
  roof.position.set(CX, H + 0.1, CZ);
  roof.castShadow = true; roof.receiveShadow = true;
  group.add(roof);
  const ridge = new THREE.Mesh(new THREE.BoxGeometry(24.7, 0.22, 15.5), roofMat);
  ridge.position.set(CX, H + 4.05, CZ); ridge.castShadow = true; group.add(ridge);
  // roof cresting ornaments
  for (let i = 0; i < 9; i++) {
    const px = CX - 10.4 + i * 2.6;
    const crest = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.55, 5), roofMat);
    crest.position.set(px, H + 4.42, CZ + 7.55); group.add(crest);
    const ball = new THREE.Mesh(new THREE.SphereGeometry(0.1, 7, 6), goldMat);
    ball.position.set(px, H + 4.25, CZ + 7.55); group.add(ball);
  }

  // dormers along the south roof
  for (const dx of [3.6, 8.35, 13.1, 17.85, 22.6]) {
    const dz = -20.45;
    const db = new THREE.Mesh(new THREE.BoxGeometry(1.05, 1.28, 0.95), trimMat);
    db.position.set(dx, H + 1.42, dz); db.castShadow = true; group.add(db);
    const dw = new THREE.Mesh(new THREE.PlaneGeometry(0.56, 0.78), darkWindow);
    dw.position.set(dx, H + 1.42, dz + 0.482); group.add(dw);
    const df = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.06, 0.05), trimShade); df.position.set(dx, H + 1.0, dz + 0.49); group.add(df);
    const dr = new THREE.Mesh(new THREE.ConeGeometry(0.86, 0.62, 4), roofMat);
    dr.position.set(dx, H + 2.35, dz); dr.rotation.y = Math.PI / 4; dr.scale.z = 0.9; dr.castShadow = true; group.add(dr);
    const fin = new THREE.Mesh(new THREE.SphereGeometry(0.08, 6, 5), goldMat); fin.position.set(dx, H + 2.72, dz); group.add(fin);
  }
  // two dormers on the west roof
  for (const dz of [-33.2, -26.2]) {
    const dx = -2.45;
    const db = new THREE.Mesh(new THREE.BoxGeometry(0.95, 1.15, 1.0), trimMat);
    db.position.set(dx, H + 1.42, dz); db.castShadow = true; group.add(db);
    const dw = new THREE.Mesh(new THREE.PlaneGeometry(0.56, 0.72), darkWindow);
    dw.position.set(dx - 0.482, H + 1.42, dz); dw.rotation.y = -Math.PI / 2; group.add(dw);
    const dr = new THREE.Mesh(new THREE.ConeGeometry(0.82, 0.58, 4), roofMat);
    dr.position.set(dx, H + 2.3, dz); dr.rotation.y = Math.PI / 4; dr.castShadow = true; group.add(dr);
  }
  // chimneys
  for (const [chx, chz, chh] of [[5.5, -27.5, 3.0], [22.5, -29.5, 3.4], [17.5, -35.5, 2.7]]) {
    const ch = new THREE.Mesh(new THREE.BoxGeometry(1.15, chh, 1.15), new THREE.MeshStandardMaterial({ color: 0xa58568, roughness: 0.9 }));
    ch.position.set(chx, 21.4 + chh / 2, chz); ch.castShadow = true; group.add(ch);
    const cap = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.2, 1.4), trimShade); cap.position.set(chx, 21.4 + chh + 0.1, chz); group.add(cap);
    for (const ox of [-0.28, 0.28]) {
      const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.19, 0.55, 8), new THREE.MeshStandardMaterial({ color: 0x9b6c50, roughness: 0.85 }));
      pot.position.set(chx + ox, 21.4 + chh + 0.45, chz); group.add(pot);
    }
  }
  // corner roof finials
  for (const [fx, fz] of [[28.6, -19.8], [28.6, -39.7], [-2.6, -39.8]]) {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.36, 1.4, 8), trimMat);
    post.position.set(fx, H + 1.1, fz); post.castShadow = true; group.add(post);
    const dome = new THREE.Mesh(new THREE.SphereGeometry(0.36, 10, 8, 0, Math.PI * 2, 0, Math.PI / 2), goldMat);
    dome.position.set(fx, H + 1.8, fz); group.add(dome);
    const spike = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.9, 6), goldMat);
    spike.position.set(fx, H + 2.55, fz); group.add(spike);
  }

  // ---------------- corner turret ----------------
  const turret = new THREE.Group();
  turret.position.set(SPALDING_CORNER.x, 0, SPALDING_CORNER.z);
  group.add(turret);
  const TR = 3.46;
  const turretTex = createFacadeTexture({
    width: 1024, height: 1024, floors: 4, bays: 6, base: '#d4c2a1', trim: '#f2e4c9', accent: '#9f2d24',
    sign: 'SPALDING', sub: 'CASA DE NOVIDADES', shops: ['SPALDING', 'TECIDOS', 'MODAS', 'CHARUTOS', 'RELOJOARIA', 'MALAS'], awning: true,
  });
  const turretMat = new THREE.MeshStandardMaterial({ map: turretTex, roughness: 0.85 });
  const body = new THREE.Mesh(new THREE.CylinderGeometry(TR - 0.12, TR, 21.7, 36, 1, true, Math.PI, Math.PI * 2), turretMat);
  body.position.y = 10.85; body.castShadow = true; body.receiveShadow = true;
  turret.add(body);
  // trim rings
  const ringMat = new THREE.MeshStandardMaterial({ color: 0xecdec4, roughness: 0.8 });
  for (const [ry, rr, rh] of [[4.34, TR + 0.16, 0.24], [5.0, TR + 0.26, 0.1], [6.56, TR + 0.26, 0.1], [9.64, TR + 0.1, 0.16], [13.52, TR + 0.02, 0.16], [17.38, TR - 0.04, 0.2], [21.6, TR + 0.3, 0.55]]) {
    const ring = new THREE.Mesh(new THREE.CylinderGeometry(rr, rr + 0.06, rh, 36), ringMat);
    ring.position.y = ry; ring.castShadow = true; turret.add(ring);
  }
  const goldRingMat = goldMat;
  for (const ry of [5.06, 6.5]) {
    const gr = new THREE.Mesh(new THREE.CylinderGeometry(TR + 0.27, TR + 0.27, 0.045, 36), goldRingMat);
    gr.position.y = ry; turret.add(gr);
  }
  // wrap-around sign band
  const bandTex = createSignTexture('SPALDING', {
    w: 1024, h: 208, bg: '#9e2c23', fg: '#f8e8c6', border: '#d9b36a', borderW: 8,
    family: 'Oswald, Arial Narrow, sans-serif', weight: '700',
  });
  bandTex.repeat.set(2, 1);
  const bandMat = new THREE.MeshStandardMaterial({ map: bandTex, roughness: 0.52, metalness: 0.08 });
  const band = new THREE.Mesh(new THREE.CylinderGeometry(TR + 0.3, TR + 0.3, 1.5, 40, 1, true, Math.PI, Math.PI * 2), bandMat);
  band.position.y = 5.8;
  turret.add(band);
  // shop awning ring above ground floor (scalloped look via torus segments)
  const awningMat = new THREE.MeshStandardMaterial({ color: 0x9e2c23, roughness: 0.9, side: THREE.DoubleSide });
  const awning = new THREE.Mesh(new THREE.CylinderGeometry(TR + 0.62, TR + 0.4, 0.62, 36, 1, true), awningMat);
  awning.position.y = 3.92; awning.castShadow = true; turret.add(awning);
  const awningTrim = new THREE.Mesh(new THREE.CylinderGeometry(TR + 0.65, TR + 0.65, 0.08, 36, 1, true), new THREE.MeshStandardMaterial({ color: 0xe9dcc3, roughness: 0.85 }));
  awningTrim.position.y = 3.62; turret.add(awningTrim);

  // crown balustrade
  const crown = new THREE.Mesh(new THREE.CylinderGeometry(3.95, 3.72, 0.6, 32), ringMat);
  crown.position.y = 21.95; crown.castShadow = true; turret.add(crown);
  for (let i = 0; i < 20; i++) {
    const a = (i / 20) * Math.PI * 2;
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.62, 0.16), ringMat);
    post.position.set(Math.sin(a) * 3.62, 22.54, Math.cos(a) * 3.62); post.rotation.y = a; turret.add(post);
    const ball = new THREE.Mesh(new THREE.SphereGeometry(0.115, 8, 6), goldMat);
    ball.position.set(Math.sin(a) * 3.62, 22.92, Math.cos(a) * 3.62); turret.add(ball);
    if (i < 19) {
      const a2 = ((i + 1) / 20) * Math.PI * 2;
      const post2 = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.1, 0.84), ringMat);
      post2.position.set(Math.sin((a + a2) / 2) * 3.62, 22.82, Math.cos((a + a2) / 2) * 3.62);
      post2.rotation.y = (a + a2) / 2; post2.rotation.x = 0.24; turret.add(post2);
    }
  }
  // cupola drum
  const drum = new THREE.Mesh(new THREE.CylinderGeometry(2.45, 2.68, 2.7, 24), new THREE.MeshStandardMaterial({ color: 0xe4d4b6, roughness: 0.82 }));
  drum.position.y = 25.35; drum.castShadow = true; turret.add(drum);
  // cupola windows & pilasters
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const rr = 2.55;
    const gW = new THREE.Group();
    gW.position.set(Math.sin(a) * rr, 25.42, Math.cos(a) * rr);
    gW.rotation.y = a;
    const win = new THREE.Mesh(new THREE.BoxGeometry(0.72, 1.55, 0.12), new THREE.MeshStandardMaterial({ color: 0x1b2b35, roughness: 0.25, metalness: 0.3, emissive: 0x0d1419, emissiveIntensity: 0.5 }));
    gW.add(win);
    const arch = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.12, 12, 1, false, 0, Math.PI), win.material);
    arch.rotation.x = Math.PI / 2; arch.position.y = 0.775; gW.add(arch);
    const fL = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1.8, 0.18), goldMat); fL.position.set(-0.44, 0.08, 0.02); gW.add(fL);
    const fR = fL.clone(); fR.position.x = 0.44; gW.add(fR);
    const sill = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.11, 0.22), ringMat); sill.position.set(0, -0.78, 0.03); gW.add(sill);
    turret.add(gW);
  }
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const pil = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.17, 2.7, 8), ringMat);
    pil.position.set(Math.sin(a) * 2.58, 25.35, Math.cos(a) * 2.58); turret.add(pil);
  }
  // upper cornice + gold dome
  const cupCornice = new THREE.Mesh(new THREE.CylinderGeometry(3.05, 2.75, 0.38, 28), ringMat);
  cupCornice.position.y = 26.86; cupCornice.castShadow = true; turret.add(cupCornice);
  const cupGold = new THREE.Mesh(new THREE.CylinderGeometry(2.86, 2.86, 0.12, 28), goldMat);
  cupGold.position.y = 27.1; turret.add(cupGold);
  const dome = new THREE.Mesh(new THREE.SphereGeometry(2.72, 28, 16, 0, Math.PI * 2, 0, Math.PI / 2), goldMat);
  dome.scale.y = 1.08; dome.position.y = 27.12; dome.castShadow = true; turret.add(dome);
  // dome ribs
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const pts = [];
    for (let k = 0; k <= 8; k++) {
      const phi = (k / 8) * Math.PI / 2;
      pts.push(new THREE.Vector3(Math.sin(a) * Math.cos(phi) * 2.76, 27.15 + Math.sin(phi) * 2.94, Math.cos(a) * Math.cos(phi) * 2.76));
    }
    const tube = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 12, 0.045, 5, false), goldBright);
    turret.add(tube);
  }
  // lantern
  const lanternBase = new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.9, 0.32, 12), ringMat);
  lanternBase.position.y = 30.0; turret.add(lanternBase);
  const lantern = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.62, 1.05, 10), new THREE.MeshStandardMaterial({ color: 0x26333c, roughness: 0.22, metalness: 0.35, emissive: 0x1a130a, emissiveIntensity: 0.5 }));
  lantern.position.y = 30.68; turret.add(lantern);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const col = new THREE.Mesh(new THREE.BoxGeometry(0.085, 1.08, 0.085), goldMat);
    col.position.set(Math.sin(a) * 0.6, 30.68, Math.cos(a) * 0.6); turret.add(col);
  }
  const lanternDome = new THREE.Mesh(new THREE.SphereGeometry(0.72, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), goldMat);
  lanternDome.scale.y = 1.25; lanternDome.position.y = 31.2; turret.add(lanternDome);
  const finial = new THREE.Mesh(new THREE.SphereGeometry(0.2, 10, 8), goldBright);
  finial.position.y = 32.15; turret.add(finial);
  const spire = new THREE.Mesh(new THREE.ConeGeometry(0.085, 1.9, 8), goldMat);
  spire.position.y = 33.1; turret.add(spire);

  // flag pole & waving pennant
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.055, 3.4, 8), new THREE.MeshStandardMaterial({ color: 0x3a2f22, roughness: 0.6, metalness: 0.4 }));
  pole.position.set(1.6, 33.4, -1.2); turret.add(pole);
  const flagGeo = new THREE.PlaneGeometry(2.2, 1.25, 12, 5);
  const flagMat = new THREE.MeshStandardMaterial({ map: flagTexture(), roughness: 0.85, side: THREE.DoubleSide });
  const flag = new THREE.Mesh(flagGeo, flagMat);
  flag.position.set(2.75, 34.2, -1.2);
  flag.castShadow = true;
  turret.add(flag);
  const flagBase = flagGeo.attributes.position.array.slice();

  // gold eagle / orb ornaments on facade corners
  for (const ox of [-0.2, 27.4]) {
    const orb = new THREE.Mesh(new THREE.SphereGeometry(0.3, 12, 9), goldMat);
    orb.position.set(ox, H + 0.65, southFront + 0.25); group.add(orb);
  }

  function update(t) {
    const pos = flag.geometry.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const bx = flagBase[i * 3], by = flagBase[i * 3 + 1];
      const k = (bx + 1.1) / 2.2;
      pos.setZ(i, Math.sin(bx * 2.7 - t * 5.4 + by * 0.6) * 0.18 * k + Math.sin(bx * 4.1 - t * 7.7) * 0.05 * k);
      pos.setY(i, by - k * k * 0.14 + Math.sin(bx * 3.0 - t * 4.5) * 0.04 * k);
    }
    pos.needsUpdate = true;
    flag.geometry.computeVertexNormals();
    bandMat.map.offset.x = 0;
  }

  return { group, update, turret, dome, flag };
}
