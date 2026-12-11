import * as THREE from 'three';
import { makeCanvas, textureFromCanvas, makeNoise2D, mulberry32, clamp, lerp, smoothstep, damp } from './util.js';

/* =====================================================================
   HAMMER — first-person 8 kg sledgehammer with gloved hands
   ===================================================================== */
export function createHammer(camera, quality = {}) {
  const rig = new THREE.Group();
  rig.position.set(0.52, -0.45, -0.82);
  rig.rotation.set(-0.12, -0.42, 0.12);
  rig.scale.setScalar(0.66);
  camera.add(rig);

  const R = mulberry32(99);
  const rr = (a, b) => a + R() * (b - a);

  /* ---------- wood handle ---------- */
  const woodCanvas = makeCanvas(128, 512);
  {
    const ctx = woodCanvas.getContext('2d');
    const noise = makeNoise2D(23);
    const img = ctx.createImageData(128, 512);
    const d = img.data;
    for (let y = 0; y < 512; y++) {
      for (let x = 0; x < 128; x++) {
        const grain = noise.fbm(x / 128 * 4, y / 512 * 22, 4, 2, 0.55);
        const knot = Math.sin(x * 0.32 + grain * 9) * 0.5 + 0.5;
        let r = 105 + grain * 55 + knot * 14;
        let g = 69 + grain * 40 + knot * 8;
        let b = 39 + grain * 22;
        const wear = Math.abs(x - 64) < 8 ? 0.9 : 1;
        r *= wear; g *= wear; b *= wear;
        const i = (y * 128 + x) * 4;
        d[i] = r; d[i + 1] = g; d[i + 2] = b; d[i + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    // dark grip wrap
    ctx.fillStyle = 'rgba(20,18,16,0.92)';
    ctx.fillRect(0, 330, 128, 130);
    for (let i = 0; i < 8; i++) {
      ctx.fillStyle = 'rgba(55,50,44,0.5)';
      ctx.fillRect(0, 336 + i * 15, 128, 2);
    }
    // scuffs
    for (let i = 0; i < 30; i++) {
      ctx.fillStyle = `rgba(30,20,12,${R() * 0.2})`;
      ctx.fillRect(R() * 128, R() * 512, R() * 30 + 2, R() * 3 + 1);
    }
  }
  const woodTex = textureFromCanvas(woodCanvas, { wrap: THREE.ClampToEdgeWrapping });
  const woodMat = new THREE.MeshStandardMaterial({
    map: woodTex, roughness: 0.7, metalness: 0.05, envMapIntensity: 0.5,
  });

  const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.043, 1.08, 10), woodMat);
  handle.position.y = 0.04;
  rig.add(handle);

  /* ---------- steel head ---------- */
  const steelCanvas = makeCanvas(256, 128);
  {
    const ctx = steelCanvas.getContext('2d');
    const noise = makeNoise2D(41);
    const img = ctx.createImageData(256, 128);
    const d = img.data;
    for (let y = 0; y < 128; y++) {
      for (let x = 0; x < 256; x++) {
        const n = noise.fbm(x / 256 * 9, y / 128 * 4, 4, 2, 0.55);
        let v = 150 + n * 55;
        // scratches
        const s = Math.sin((x + y * 0.2) * 0.9 + n * 6);
        if (s > 0.97) v -= 40;
        // rust spots near ends
        const endRust = smoothstep(0.8, 0.98, Math.abs(x / 256 - 0.5) * 2) * noise.fbm(x / 20, y / 20, 3, 2, 0.6);
        const r = v + endRust * 38;
        const g = v + endRust * 12;
        const b = v - endRust * 18;
        const i = (y * 256 + x) * 4;
        d[i] = r; d[i + 1] = g; d[i + 2] = b; d[i + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
  }
  const steelTex = textureFromCanvas(steelCanvas, { wrap: THREE.ClampToEdgeWrapping });
  const steelMat = new THREE.MeshPhysicalMaterial({
    map: steelTex, color: 0xd3d6d8, metalness: 0.92, roughness: 0.34,
    clearcoat: 0.35, clearcoatRoughness: 0.25, envMapIntensity: 1.25,
  });
  const steelDark = new THREE.MeshStandardMaterial({ color: 0x5c5f62, metalness: 0.9, roughness: 0.5 });

  const headGroup = new THREE.Group();
  headGroup.position.y = 0.56;
  rig.add(headGroup);

  const headCore = new THREE.Mesh(new THREE.CylinderGeometry(0.067, 0.067, 0.3, 12), steelMat);
  headCore.rotation.z = Math.PI / 2;
  headGroup.add(headCore);
  for (const xs of [-1, 1]) {
    const face = new THREE.Mesh(new THREE.CylinderGeometry(0.077, 0.071, 0.045, 12), steelMat);
    face.rotation.z = Math.PI / 2;
    face.position.x = xs * 0.168;
    headGroup.add(face);
    const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.082, 0.082, 0.014, 12), steelDark);
    rim.rotation.z = Math.PI / 2;
    rim.position.x = xs * 0.145;
    headGroup.add(rim);
  }
  // eye / collar where handle meets head
  const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.058, 0.09, 10), steelDark);
  collar.position.y = -0.05;
  headGroup.add(collar);
  const wedge = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.055, 0.012), new THREE.MeshStandardMaterial({ color: 0xd7b35b, metalness: 0.8, roughness: 0.35 }));
  wedge.position.set(0.055, -0.055, 0);
  headGroup.add(wedge);
  // worn hammer face marks
  const faceMarkCanvas = makeCanvas(64, 64);
  {
    const ctx = faceMarkCanvas.getContext('2d');
    ctx.clearRect(0, 0, 64, 64);
    const r = mulberry32(5);
    for (let i = 0; i < 22; i++) {
      ctx.strokeStyle = `rgba(40,40,40,${0.2 + r() * 0.4})`;
      ctx.lineWidth = 1;
      const x = r() * 64;
      ctx.beginPath();
      ctx.moveTo(x, r() * 64);
      ctx.lineTo(x + r() * 15 - 7, r() * 64);
      ctx.stroke();
    }
  }
  const faceMarkTex = textureFromCanvas(faceMarkCanvas, { wrap: THREE.ClampToEdgeWrapping });
  const markMat = new THREE.MeshBasicMaterial({ map: faceMarkTex, transparent: true, depthWrite: false });
  for (const xs of [-1, 1]) {
    const mark = new THREE.Mesh(new THREE.CircleGeometry(0.062, 16), markMat);
    mark.rotation.y = xs > 0 ? Math.PI / 2 : -Math.PI / 2;
    mark.position.x = xs * 0.193;
    headGroup.add(mark);
  }

  // leather strap loop
  const strap = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.011, 5, 12, Math.PI * 1.2), new THREE.MeshStandardMaterial({ color: 0x3b2a1c, roughness: 0.9 }));
  strap.position.set(0.14, 0.02, 0);
  strap.rotation.y = Math.PI / 2;
  headGroup.add(strap);

  /* ---------- gloved hands ---------- */
  const gloveMat = new THREE.MeshStandardMaterial({ color: 0x2c2119, roughness: 0.82, metalness: 0.03 });
  const gloveMat2 = new THREE.MeshStandardMaterial({ color: 0x241a13, roughness: 0.88, metalness: 0.02 });
  const sleeveMat = new THREE.MeshStandardMaterial({ color: 0x1c1d1c, roughness: 0.94, metalness: 0.02 });
  const cuffMat = new THREE.MeshStandardMaterial({ color: 0x36322b, roughness: 0.85 });

  function buildHand(y, side = 1) {
    const g = new THREE.Group();
    const palm = new THREE.Mesh(new RoundedBoxGeo(0.11, 0.13, 0.1, 2, 0.03), gloveMat);
    palm.position.set(0.026, 0, 0.008);
    g.add(palm);
    for (let i = 0; i < 4; i++) {
      const finger = new THREE.Mesh(new THREE.CapsuleGeometry(0.017, 0.075, 4, 6), i % 2 ? gloveMat2 : gloveMat);
      finger.rotation.z = Math.PI / 2;
      finger.rotation.y = 0.08;
      finger.position.set(-0.005, 0.055 - i * 0.031, 0.05 + Math.sin(i * 0.6) * 0.008);
      finger.scale.x = 0.92;
      g.add(finger);
    }
    const thumb = new THREE.Mesh(new THREE.CapsuleGeometry(0.019, 0.06, 4, 6), gloveMat);
    thumb.rotation.x = 0.6;
    thumb.rotation.z = -0.6;
    thumb.position.set(0.0, 0.02, -0.045);
    g.add(thumb);
    // wrist wrap
    const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.06, 0.09, 8), cuffMat);
    cuff.position.set(0.01, -0.09, 0.0);
    g.add(cuff);
    const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.055, 0.32, 8), sleeveMat);
    sleeve.position.set(0.05, -0.24, 0.02);
    sleeve.rotation.z = -0.25;
    g.add(sleeve);
    g.position.set(side * 0.0, y, -0.03);
    return g;
  }
  // wrapper to keep API compact
  function RoundedBoxGeo(w, h, d, seg, rad) {
    return new THREE.BoxGeometry(w, h, d);
  }

  const hand1 = buildHand(0.04, 1);
  hand1.rotation.z = 0.15;
  rig.add(hand1);
  const hand2 = buildHand(-0.07, 1);
  hand2.position.y -= 0.19;
  hand2.rotation.z = 0.12;
  rig.add(hand2);

  /* ---------- swing state ---------- */
  const basePos = new THREE.Vector3(0.52, -0.45, -0.82);
  const baseRot = new THREE.Euler(-0.12, -0.42, 0.12);
  const windPos = new THREE.Vector3(0.62, -0.29, -0.9);
  const windRot = new THREE.Euler(-0.7, -0.9, -0.55);
  const impactPos = new THREE.Vector3(0.16, -0.55, -0.7);
  const impactRot = new THREE.Euler(0.75, -0.1, 0.1);
  const followPos = new THREE.Vector3(0.08, -0.68, -0.6);
  const followRot = new THREE.Euler(1.1, 0.15, 0.05);

  let swinging = false;
  let swingT = 0;
  let impacted = false;
  const DURATION = 0.66;
  const IMPACT_AT = 0.4;
  let onImpact = null;
  let bobPhase = 0;
  let swayX = 0;
  let swayY = 0;
  let kickZ = 0;

  const e = (t) => t * t * (3 - 2 * t);

  const api = {
    rig,
    setImpactCallback(cb) { onImpact = cb; },
    get swinging() { return swinging; },
    trigger() {
      if (swinging) return false;
      swinging = true;
      swingT = 0;
      impacted = false;
      return true;
    },
    update(time, dt, moveSpeed = 0, lookDX = 0, lookDY = 0) {
      bobPhase += dt * (2.2 + moveSpeed * 2.6);
      swayX = damp(swayX, clamp(-lookDX * 0.0009, -0.05, 0.05), 8, dt);
      swayY = damp(swayY, clamp(-lookDY * 0.0007, -0.04, 0.04), 8, dt);
      kickZ = damp(kickZ, 0, 9, dt);

      let px = basePos.x + Math.sin(bobPhase) * 0.006 * (1 + moveSpeed) + swayX;
      let py = basePos.y + Math.abs(Math.cos(bobPhase)) * 0.008 * (1 + moveSpeed) + swayY;
      let pz = basePos.z;
      let rx = baseRot.x;
      let ry = baseRot.y;
      let rz = baseRot.z;

      if (swinging) {
        swingT += dt / DURATION;
        const t = clamp(swingT, 0, 1);
        if (t < 0.34) {
          const k = e(t / 0.34);
          px = lerp(basePos.x, windPos.x, k);
          py = lerp(basePos.y, windPos.y, k);
          pz = lerp(basePos.z, windPos.z, k);
          rx = lerp(baseRot.x, windRot.x, k);
          ry = lerp(baseRot.y, windRot.y, k);
          rz = lerp(baseRot.z, windRot.z, k);
        } else if (t < 0.52) {
          const k = e((t - 0.34) / 0.18);
          px = lerp(windPos.x, impactPos.x, k);
          py = lerp(windPos.y, impactPos.y, k);
          pz = lerp(windPos.z, impactPos.z, k);
          rx = lerp(windRot.x, impactRot.x, k);
          ry = lerp(windRot.y, impactRot.y, k);
          rz = lerp(windRot.z, impactRot.z, k);
        } else if (t < 0.7) {
          const k = e((t - 0.52) / 0.18);
          px = lerp(impactPos.x, followPos.x, k);
          py = lerp(impactPos.y, followPos.y, k);
          pz = lerp(impactPos.z, followPos.z, k);
          rx = lerp(impactRot.x, followRot.x, k);
          ry = lerp(impactRot.y, followRot.y, k);
          rz = lerp(impactRot.z, followRot.z, k);
        } else {
          const k = e((t - 0.7) / 0.3);
          px = lerp(followPos.x, basePos.x, k);
          py = lerp(followPos.y, basePos.y, k);
          pz = lerp(followPos.z, basePos.z, k);
          rx = lerp(followRot.x, baseRot.x, k);
          ry = lerp(followRot.y, baseRot.y, k);
          rz = lerp(followRot.z, baseRot.z, k);
        }
        if (!impacted && t >= IMPACT_AT) {
          impacted = true;
          if (onImpact) onImpact();
        }
        if (t >= 1) {
          swinging = false;
          swingT = 0;
        }
      }
      // Keep the hammer inside the frame on portrait phones, where the
      // horizontal field of view is much narrower than on a desktop.
      const aspectFit = clamp(camera.aspect / 1.75, 0.34, 1);
      const sizeFit = clamp(camera.aspect / 1.45, 0.74, 1);
      rig.scale.setScalar(0.66 * sizeFit);
      rig.position.set(px * aspectFit, py, pz + kickZ);
      rig.rotation.set(rx, ry, rz);
    },
    kick(amount = 0.05) {
      kickZ = -amount;
    },
  };
  return api;
}
