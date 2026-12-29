import * as THREE from 'three';
import { createCobbleTexture, createTrolleySideTexture, createDestinationTexture } from './art.js';
import { createRibbon, tubeBetween } from './citykit.js';

export const TROLLEY_LOOP_POINTS = [
  [-17.2, 4.0], [-17.0, -8.5], [-11.0, -14.0], [2.0, -14.6], [14.0, -12.2],
  [18.0, -3.0], [18.2, 10.5], [12.5, 16.6], [-1.5, 18.5], [-13.5, 16.2],
];

export function createTrolleySystem(scene) {
  const curvePts = TROLLEY_LOOP_POINTS.map(([x, z]) => new THREE.Vector3(x, 0, z));
  const curve = new THREE.CatmullRomCurve3(curvePts, true, 'catmullrom', 0.35);
  const loopLen = curve.getLength();

  // ---------- roadbed + rails ----------
  const roadTex = createCobbleTexture();
  roadTex.repeat.set(1, 1);
  const roadMat = new THREE.MeshStandardMaterial({ map: roadTex, color: 0xbdb5a8, roughness: 0.95, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 });
  const road = createRibbon(curve, 0, 2.65, 0.025, roadMat, 260, loopLen / 6.5, true);
  road.receiveShadow = false;
  scene.add(road);
  const railMat = new THREE.MeshStandardMaterial({ color: 0x6b6965, roughness: 0.35, metalness: 0.85 });
  for (const off of [-0.72, 0.72]) {
    const rail = createRibbon(curve, off, 0.09, 0.05, railMat, 260, loopLen / 6.5, true);
    scene.add(rail);
  }

  // overhead trolley wire above the loop
  const wirePts = [];
  for (let i = 0; i < 200; i++) {
    const p = curve.getPointAt(i / 200);
    wirePts.push(new THREE.Vector3(p.x, 6.22, p.z));
  }
  const wireCurve = new THREE.CatmullRomCurve3(wirePts, true);
  const wire = new THREE.Mesh(new THREE.TubeGeometry(wireCurve, 240, 0.024, 4, true), new THREE.MeshBasicMaterial({ color: 0x1a1a18 }));
  scene.add(wire);

  // ---------- trolley ----------
  const g = new THREE.Group();
  const green = new THREE.MeshStandardMaterial({ color: 0x1e3833, roughness: 0.42, metalness: 0.18 });
  const greenDark = new THREE.MeshStandardMaterial({ color: 0x142724, roughness: 0.55, metalness: 0.15 });
  const cream = new THREE.MeshStandardMaterial({ color: 0xd9cfb8, roughness: 0.55, metalness: 0.05 });
  const roofMat = new THREE.MeshStandardMaterial({ color: 0x3f4a47, roughness: 0.7, metalness: 0.1 });
  const metal = new THREE.MeshStandardMaterial({ color: 0x26292a, roughness: 0.4, metalness: 0.8 });
  const brass = new THREE.MeshStandardMaterial({ color: 0xb89752, roughness: 0.32, metalness: 0.85 });
  const wood = new THREE.MeshStandardMaterial({ color: 0x5e3f25, roughness: 0.72 });
  const interiorMat = new THREE.MeshStandardMaterial({ color: 0x50392a, roughness: 0.9, emissive: 0x2a1b0c, emissiveIntensity: 0.5 });
  const glassMat = new THREE.MeshStandardMaterial({ color: 0x9cb8c8, roughness: 0.08, metalness: 0.55, transparent: true, opacity: 0.38, depthWrite: false });
  const sideTexA = createTrolleySideTexture(0);
  const sideTexB = createTrolleySideTexture(1);
  const sideMatA = new THREE.MeshStandardMaterial({ map: sideTexA, roughness: 0.45, metalness: 0.12 });
  const sideMatB = new THREE.MeshStandardMaterial({ map: sideTexB, roughness: 0.45, metalness: 0.12 });

  const add = (mesh, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => {
    mesh.position.set(x, y, z); mesh.rotation.set(rx, ry, rz);
    mesh.castShadow = true; mesh.receiveShadow = true;
    g.add(mesh); return mesh;
  };

  // wheels & trucks (static, mostly hidden)
  for (const z of [-2.05, 2.05]) {
    add(new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.18, 1.1), metal), 0, 0.48, z);
    for (const sx of [-0.76, 0.76]) {
      add(new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.13, 18), metal), sx, 0.4, z, 0, 0, Math.PI / 2);
      add(new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.46, 0.035, 18), greenDark), sx * 1.0, 0.4, z, 0, 0, Math.PI / 2);
    }
  }
  // underframe
  add(new THREE.Mesh(new THREE.BoxGeometry(2.02, 0.24, 6.28), metal), 0, 0.66, 0);
  // running boards
  for (const sx of [-1, 1]) add(new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.07, 4.7), wood), sx * 1.19, 0.72, 0);

  // lower body
  const lowerCore = add(new THREE.Mesh(new THREE.BoxGeometry(2.16, 0.94, 6.2), green), 0, 1.23, 0);
  // textured side panels
  const sideR = new THREE.Mesh(new THREE.PlaneGeometry(6.12, 0.86), sideMatA);
  sideR.position.set(1.086, 1.23, 0); sideR.rotation.y = Math.PI / 2; g.add(sideR);
  const sideL = new THREE.Mesh(new THREE.PlaneGeometry(6.12, 0.86), sideMatB);
  sideL.position.set(-1.086, 1.23, 0); sideL.rotation.y = -Math.PI / 2; g.add(sideL);
  // cream/gold belt lines
  for (const sx of [-1, 1]) {
    add(new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.055, 6.24), brass), sx * 1.096, 1.705, 0);
    add(new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.07, 6.24), greenDark), sx * 1.094, 0.775, 0);
  }
  // corner posts
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    add(new THREE.Mesh(new THREE.BoxGeometry(0.1, 2.75, 0.12), cream), sx * 1.075, 1.72, sz * 3.06);
  }

  // interior floor / room
  add(new THREE.Mesh(new THREE.BoxGeometry(1.86, 0.12, 5.9), interiorMat), 0, 1.74, 0);
  for (let i = 0; i < 3; i++) {
    add(new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.12, 1.0), wood), 0, 2.06, -1.8 + i * 1.65);
    add(new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.48, 0.09), wood), 0, 2.23, -2.3 + i * 1.65);
  }
  // driver console
  add(new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.5, 0.42), wood), 0, 1.95, 2.62);
  add(new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.55, 6), brass), -0.35, 2.4, 2.62, 0.25, 0, 0);
  add(new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.025, 6, 16), brass), -0.35, 2.66, 2.54, 0.25, 0, 0);
  add(new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.55, 6), brass), -0.62, 2.4, 2.62, 0.25, 0, 0);
  add(new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.025, 6, 16), brass), -0.62, 2.66, 2.54, 0.25, 0, 0);

  // passengers & driver silhouettes
  const personMat = new THREE.MeshStandardMaterial({ color: 0x1f1a16, roughness: 0.95 });
  const skinMat = new THREE.MeshStandardMaterial({ color: 0x9a6f52, roughness: 0.85 });
  const addPerson = (x, y, z, hat = true, seated = true) => {
    const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.17, seated ? 0.34 : 0.5, 4, 8), personMat);
    torso.position.set(x, y + (seated ? 0.34 : 0.62), z); g.add(torso);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.115, 10, 8), skinMat);
    head.position.set(x, y + (seated ? 0.72 : 1.08), z); g.add(head);
    if (hat) {
      const h = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.15, 0.14, 8), personMat);
      h.position.set(x, y + (seated ? 0.84 : 1.22), z); g.add(h);
      const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.24, 0.025, 10), personMat);
      brim.position.set(x, y + (seated ? 0.78 : 1.15), z); g.add(brim);
    }
  };
  addPerson(-0.42, 2.0, 0.95, true, true);
  addPerson(0.4, 2.0, -0.35, true, true);
  addPerson(-0.36, 2.0, -1.65, false, true);
  addPerson(0.38, 2.0, 2.55, true, true);

  // window band
  const bayCount = 7;
  const zStart = -3.05, bayW = 6.1 / bayCount;
  for (const sx of [-1, 1]) {
    add(new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.11, 6.22), cream), sx * 1.08, 1.76, 0);
    add(new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.12, 6.22), cream), sx * 1.08, 2.69, 0);
    for (let i = 0; i <= bayCount; i++) {
      add(new THREE.Mesh(new THREE.BoxGeometry(0.095, 0.96, 0.15), cream), sx * 1.08, 2.225, zStart + i * bayW);
    }
    for (let i = 0; i < bayCount; i++) {
      const zc = zStart + (i + 0.5) * bayW;
      const pane = new THREE.Mesh(new THREE.PlaneGeometry(bayW - 0.17, 0.82), glassMat);
      pane.position.set(sx * 1.086, 2.225, zc); pane.rotation.y = sx * Math.PI / 2; pane.renderOrder = 3;
      g.add(pane);
    }
  }
  // end walls windows (front +Z, rear -Z)
  for (const sz of [-1, 1]) {
    add(new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.11, 0.1), cream), 0, 1.76, sz * 3.075);
    add(new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.12, 0.1), cream), 0, 2.69, sz * 3.075);
    for (const x of [-1.02, -0.35, 0.35, 1.02]) {
      add(new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.96, 0.095), cream), x, 2.225, sz * 3.075);
    }
    for (const xc of [-0.685, 0, 0.685]) {
      const pane = new THREE.Mesh(new THREE.PlaneGeometry(0.53, 0.82), glassMat);
      pane.position.set(xc, 2.225, sz * 3.082); pane.rotation.y = sz > 0 ? 0 : Math.PI; pane.renderOrder = 3;
      g.add(pane);
    }
  }

  // roof
  add(new THREE.Mesh(new THREE.BoxGeometry(2.32, 0.14, 6.48), roofMat), 0, 2.79, 0);
  add(new THREE.Mesh(new THREE.BoxGeometry(2.38, 0.07, 6.56), cream), 0, 2.74, 0);
  // clerestory
  add(new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.34, 4.9), greenDark), 0, 2.98, 0);
  for (const sx of [-1, 1]) {
    add(new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.06, 4.92), cream), sx * 0.72, 3.13, 0);
    add(new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.06, 4.92), cream), sx * 0.72, 2.84, 0);
    for (let i = 0; i <= 6; i++) add(new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.32, 0.1), cream), sx * 0.72, 2.98, -2.42 + i * (4.84 / 6));
    for (let i = 0; i < 6; i++) {
      const pane = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.2), glassMat);
      pane.position.set(sx * 0.725, 2.985, -2.42 + (i + 0.5) * (4.84 / 6)); pane.rotation.y = sx * Math.PI / 2; pane.renderOrder = 3;
      g.add(pane);
    }
  }
  // rounded roof cap
  const capGeo = new THREE.CylinderGeometry(0.76, 0.76, 4.94, 16, 1, true, Math.PI / 2, Math.PI);
  capGeo.rotateX(Math.PI / 2);
  const cap = new THREE.Mesh(capGeo, new THREE.MeshStandardMaterial({ color: 0x48524e, roughness: 0.62, metalness: 0.12, side: THREE.DoubleSide }));
  cap.position.set(0, 3.13, 0); cap.scale.x = 0.95; cap.castShadow = true; g.add(cap);
  // end caps for the raised roof
  for (const sz of [-1, 1]) add(new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.34, 0.12), roofMat), 0, 2.98, sz * 2.45);
  // roof vents
  for (const sx of [-1, 1]) for (let i = 0; i < 4; i++) {
    add(new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.085, 0.2, 8), roofMat), sx * 0.42, 3.42, -2.1 + i * 1.35);
  }

  // destination boards front & rear
  const frontTex = createDestinationTexture('CORNWALL');
  const rearTex = createDestinationTexture('SAINT VALE');
  const boardF = new THREE.Mesh(new THREE.PlaneGeometry(1.65, 0.33), new THREE.MeshStandardMaterial({ map: frontTex, roughness: 0.5, emissive: 0x221408, emissiveIntensity: 0.3 }));
  boardF.position.set(0, 2.52, 3.095); g.add(boardF);
  const boardR = new THREE.Mesh(new THREE.PlaneGeometry(1.65, 0.33), new THREE.MeshStandardMaterial({ map: rearTex, roughness: 0.5 }));
  boardR.position.set(0, 2.52, -3.095); boardR.rotation.y = Math.PI; g.add(boardR);

  // front details: headlamp, bumper, cowcatcher, bell
  add(new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.16, 16), brass), 0, 1.36, 3.14, Math.PI / 2, 0, 0);
  add(new THREE.Mesh(new THREE.SphereGeometry(0.145, 14, 10), new THREE.MeshStandardMaterial({ color: 0xfff0c2, emissive: 0xffc35a, emissiveIntensity: 2.0, roughness: 0.15 })), 0, 1.36, 3.215).castShadow = false;
  add(new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.13, 0.17), metal), 0, 0.62, 3.27);
  add(new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.52, 0.08), metal), 0, 0.34, 3.34, 0.48, 0, 0);
  for (let i = -3; i <= 3; i++) add(new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.42, 0.06), green), i * 0.25, 0.35, 3.37, 0.48, 0, 0);
  add(new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.13, 0.17), metal), 0, 0.62, -3.27);
  add(new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.52, 0.08), metal), 0, 0.34, -3.34, -0.48, 0, 0);
  // bell
  add(new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.32, 6), metal), 0.35, 3.22, 3.05);
  add(new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.2, 10), brass), 0.35, 3.06, 3.05);
  add(new THREE.Mesh(new THREE.SphereGeometry(0.04, 6, 5), brass), 0.35, 2.95, 3.05);

  // trolley pole reaching the overhead wire
  g.add(tubeBetween(new THREE.Vector3(0, 3.44, -0.55), new THREE.Vector3(0, 6.19, -2.5), 0.035, metal, 6));
  add(new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.15, 0.18, 8), roofMat), 0, 3.46, -0.55);
  const wheel = new THREE.Mesh(new THREE.TorusGeometry(0.085, 0.025, 6, 12), brass);
  wheel.position.set(0, 6.22, -2.55); g.add(wheel);

  g.traverse(o => { if (o.isMesh) { o.castShadow = true; } });
  scene.add(g);

  // initial placement
  let progress = 0.63;
  const speed = 4.1;
  const pos = new THREE.Vector3(), tan = new THREE.Vector3(), look = new THREE.Vector3();
  const place = () => {
    curve.getPointAt(progress, pos);
    curve.getTangentAt(progress, tan);
    g.position.set(pos.x, 0.045, pos.z);
    g.rotation.y = Math.atan2(tan.x, tan.z);
    look.copy(pos).add(tan);
  };
  place();

  let bellT = 0;
  function update(dt, elapsed) {
    const d = (speed * dt) / loopLen;
    progress = (progress + d) % 1;
    curve.getPointAt(progress, pos);
    curve.getTangentAt(progress, tan);
    g.position.set(pos.x, 0.045 + Math.sin(elapsed * 7.2) * 0.008, pos.z);
    g.rotation.y = Math.atan2(tan.x, tan.z);
    g.rotation.z = Math.sin(elapsed * 2.3) * 0.008;
    g.rotation.x = Math.sin(elapsed * 3.1 + 0.4) * 0.006;
    bellT += dt;
  }

  return {
    group: g, curve, loopLen, update, pos, tan,
    get progress() { return progress; },
    setProgress(v) { progress = v; place(); },
    speed,
  };
}
