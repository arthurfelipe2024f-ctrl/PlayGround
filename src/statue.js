import * as THREE from 'three';
import { createHumanoid } from './character.js';
import { createSignTexture } from './art.js';

export function createStatue() {
  const g = new THREE.Group();
  const granite = new THREE.MeshStandardMaterial({ color: 0x9a9994, roughness: 0.82, metalness: 0.02 });
  const graniteDark = new THREE.MeshStandardMaterial({ color: 0x7e7d79, roughness: 0.88 });
  const graniteLight = new THREE.MeshStandardMaterial({ color: 0xb0aea7, roughness: 0.8 });
  const bronze = new THREE.MeshStandardMaterial({ color: 0x5f543c, roughness: 0.42, metalness: 0.82 });

  const add = (geo, mat, y, cast = true) => {
    const m = new THREE.Mesh(geo, mat); m.position.y = y; m.castShadow = cast; m.receiveShadow = true; g.add(m); return m;
  };
  add(new THREE.BoxGeometry(3.5, 0.32, 3.5), graniteDark, 0.16);
  add(new THREE.BoxGeometry(3.05, 0.22, 3.05), graniteLight, 0.43);
  add(new THREE.BoxGeometry(2.55, 0.42, 2.55), granite, 0.75);
  add(new THREE.BoxGeometry(1.95, 2.25, 1.95), granite, 2.06);
  // recessed panels on pedestal faces
  for (const [rx, ry, rz, px, pz] of [[0, 0, 0, 0, 0.982], [0, Math.PI, 0, 0, -0.982], [0, Math.PI / 2, 0, 0.982, 0], [0, -Math.PI / 2, 0, -0.982, 0]]) {
    const panel = new THREE.Mesh(new THREE.PlaneGeometry(1.35, 1.55), graniteDark);
    panel.position.set(px, 2.05, pz); panel.rotation.y = ry; g.add(panel);
    const frame = new THREE.Mesh(new THREE.BoxGeometry(1.55, 1.75, 0.05), graniteLight);
    if (Math.abs(pz) > 0) { frame.position.set(0, 2.05, pz > 0 ? pz - 0.035 : pz + 0.035); } else { frame.position.set(px > 0 ? px - 0.035 : px + 0.035, 2.05, 0); frame.rotation.y = Math.PI / 2; }
    g.add(frame);
    panel.position[Math.abs(pz) > 0 ? 'z' : 'x'] += (Math.abs(pz) > 0 ? (pz > 0 ? 0.04 : -0.04) : (px > 0 ? 0.04 : -0.04));
  }
  add(new THREE.BoxGeometry(2.45, 0.26, 2.45), graniteLight, 3.28);
  add(new THREE.BoxGeometry(2.1, 0.2, 2.1), granite, 3.5);
  add(new THREE.BoxGeometry(1.65, 0.22, 1.65), graniteLight, 3.69);

  // bronze plaque (faces south toward spawn)
  const plaqueTex = createSignTexture('A. W. CORNWALL', {
    w: 640, h: 280, bg: '#37342e', fg: '#d7b56c', border: '#aa8a4d', borderW: 8,
    family: 'Rye, Georgia, serif', sub: 'FUNDADOR DE SAINT VALE  ·  1842',
  });
  const plaque = new THREE.Mesh(new THREE.PlaneGeometry(1.42, 0.64), new THREE.MeshStandardMaterial({ map: plaqueTex, roughness: 0.4, metalness: 0.55 }));
  plaque.position.set(0, 1.72, 0.995);
  g.add(plaque);

  // bronze figure
  const ch = createHumanoid({
    skin: '#5f543c', coat: '#5f543c', pants: '#5f543c', boots: '#5f543c', shirt: '#5f543c',
    hat: 'none', gun: false, holster: false, poncho: null, satchel: 0, beard: 1, hair: '#5f543c',
    scale: 1.78, gunmetal: '#5f543c',
  });
  ch.rig.traverse(o => {
    if (o.isMesh) { o.material = bronze; o.castShadow = true; o.receiveShadow = true; }
  });
  // frock coat tails
  const tailMat = bronze;
  for (const sx of [-1, 1]) {
    const tail = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.78, 0.1), tailMat);
    tail.position.set(sx * 0.15, 0.66, -0.17); tail.rotation.x = 0.16; tail.rotation.z = sx * 0.06; tail.castShadow = true;
    ch.rig.add(tail);
  }
  // orator pose: right arm thrust forward, left hand at lapel holding a scroll
  ch.parts.armR.rotation.set(-1.2, 0, -0.18);
  ch.parts.foreR.rotation.x = -0.16;
  ch.parts.armL.rotation.set(-0.52, 0, 0.38);
  ch.parts.foreL.rotation.x = -1.42;
  ch.parts.head.rotation.x = -0.07;
  ch.parts.torso.rotation.x = -0.025;
  // scroll in left hand
  const scroll = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.52, 8), bronze);
  scroll.position.set(-0.12, 0.92, 0.34); scroll.rotation.set(0.5, 0, 0.25); scroll.castShadow = true;
  ch.rig.add(scroll);
  // small bronze wreath at pedestal base front
  const wreath = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.07, 7, 22), bronze);
  wreath.position.set(0, 3.82, 0.55); wreath.rotation.x = 0.15; wreath.castShadow = true;
  g.add(wreath);

  ch.root.position.set(0, 3.8, 0);
  ch.root.rotation.y = Math.PI; // back turned to the player, gazing at the Spalding building
  g.add(ch.root);

  return g;
}
