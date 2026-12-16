import * as THREE from '../vendor/three.module.min.js';
import { clamp, damp, lerp, mulberry32, smoothstep } from './util.js';
import { makePlate, makeRim, makeTire } from './textures.js';

export const CAR_SPECS = {
  sports: { L: 4.55, W: 1.98, H: 1.18, wheelbase: 2.72, wheelR: 0.35, wheelW: 0.32, max: 74, accel: 15.5, brake: 30, grip: 1.0, mass: 1.3 },
  super: { L: 4.72, W: 2.04, H: 1.1, wheelbase: 2.78, wheelR: 0.36, wheelW: 0.36, max: 88, accel: 20, brake: 33, grip: 1.05, mass: 1.15 },
  sedan: { L: 4.85, W: 1.86, H: 1.46, wheelbase: 2.85, wheelR: 0.34, wheelW: 0.26, max: 56, accel: 11.5, brake: 26, grip: 0.95, mass: 1.5 },
  suv: { L: 5.05, W: 2.02, H: 1.84, wheelbase: 2.95, wheelR: 0.42, wheelW: 0.34, max: 50, accel: 10, brake: 24, grip: 0.88, mass: 1.9 },
  pickup: { L: 5.35, W: 2.0, H: 1.8, wheelbase: 3.15, wheelR: 0.42, wheelW: 0.32, max: 48, accel: 9.5, brake: 23, grip: 0.86, mass: 2.0 },
  police: { L: 4.9, W: 1.92, H: 1.48, wheelbase: 2.88, wheelR: 0.35, wheelW: 0.28, max: 70, accel: 14.5, brake: 29, grip: 1.0, mass: 1.55 },
};

const PAINTS = [0x9e1b1b, 0x111214, 0xe8e6e1, 0x8b929a, 0x1c3f74, 0x2e5d3a, 0xd66a1e, 0xd9b62a, 0x4c2b62, 0x6b1f2a];

let shared = null;
function getShared() {
  if (shared) return shared;
  const rim = makeRim();
  const tire = makeTire();
  shared = {
    glass: new THREE.MeshPhysicalMaterial({
      color: 0x121e26,
      metalness: 0.35,
      roughness: 0.045,
      transparent: true,
      opacity: 0.82,
      envMapIntensity: 3.2,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      side: THREE.DoubleSide,
      depthWrite: false,
    }),
    chrome: new THREE.MeshStandardMaterial({ color: 0xd9dde2, metalness: 1, roughness: 0.12, envMapIntensity: 1.6 }),
    darkChrome: new THREE.MeshStandardMaterial({ color: 0x2a2d31, metalness: 0.85, roughness: 0.28 }),
    black: new THREE.MeshStandardMaterial({ color: 0x0b0c0e, roughness: 0.62, metalness: 0.2 }),
    rubber: new THREE.MeshStandardMaterial({ map: tire, color: 0x3a3c40, roughness: 0.92, metalness: 0.0 }),
    rim: new THREE.MeshStandardMaterial({ map: rim, color: 0xcfd5da, metalness: 0.9, roughness: 0.24, envMapIntensity: 1.2 }),
    brake: new THREE.MeshStandardMaterial({ color: 0x6b6f74, metalness: 0.9, roughness: 0.4 }),
    caliper: new THREE.MeshStandardMaterial({ color: 0xc02020, metalness: 0.5, roughness: 0.35 }),
    headlight: new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff4d6, emissiveIntensity: 2.0, roughness: 0.15, metalness: 0.2 }),
    tail: new THREE.MeshStandardMaterial({ color: 0x8f1111, emissive: 0xff2020, emissiveIntensity: 1.1, roughness: 0.22, metalness: 0.3 }),
    indicator: new THREE.MeshStandardMaterial({ color: 0xffa020, emissive: 0xff7a00, emissiveIntensity: 0.4, roughness: 0.3 }),
    interior: new THREE.MeshStandardMaterial({ color: 0x17181a, roughness: 0.75, metalness: 0.05 }),
    leather: new THREE.MeshStandardMaterial({ color: 0x2a2320, roughness: 0.62, metalness: 0.04 }),
    skin: new THREE.MeshStandardMaterial({ color: 0x8d5a3b, roughness: 0.62 }),
    shirt: new THREE.MeshStandardMaterial({ color: 0x2b3440, roughness: 0.85 }),
    plate: new THREE.MeshStandardMaterial({ map: makePlate('AUR 2026'), roughness: 0.4, metalness: 0.1 }),
    plate2: new THREE.MeshStandardMaterial({ map: makePlate('NVA 4F1'), roughness: 0.4, metalness: 0.1 }),
    blob: null,
  };
  return shared;
}

function extrudeProfile(points, width, bevel = 0.1) {
  const shape = new THREE.Shape();
  shape.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) shape.lineTo(points[i][0], points[i][1]);
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: width,
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 2,
    curveSegments: 4,
  });
  geo.rotateY(-Math.PI / 2);
  geo.translate(width / 2, 0, 0);
  geo.computeVertexNormals();
  return geo;
}

export class Car {
  constructor(kind = 'sports', color = null, opts = {}) {
    this.kind = kind;
    this.spec = CAR_SPECS[kind] || CAR_SPECS.sports;
    this.color = color ?? PAINTS[Math.floor(Math.random() * PAINTS.length)];
    this.shared = getShared();
    this.group = new THREE.Group();
    this.group.rotation.order = 'YXZ';
    this.headlightsOn = !!opts.headlights;
    this.isPlayer = !!opts.isPlayer;
    this.interior = [];
    this.wheels = [];
    this.driver = null;
    this.speed = 0;
    this.steerAngle = 0;
    this.roll = 0;
    this.pitch = 0;
    this._lastRoadCheck = 0;
    this._offroad = false;
    this._build();
    this.group.position.set(0, 0, 0);
  }

  _build() {
    const S = this.spec;
    const g = this.group;
    const sh = this.shared;
    const L = S.L, W = S.W, H = S.H;
    const isSport = this.kind === 'sports' || this.kind === 'super';
    const isSUV = this.kind === 'suv' || this.kind === 'pickup';

    this.paint = new THREE.MeshPhysicalMaterial({
      color: this.color,
      metalness: 0.62,
      roughness: 0.2,
      clearcoat: 1.0,
      clearcoatRoughness: 0.055,
      envMapIntensity: 1.45,
    });
    const paint = this.paint;

    // Main body silhouette
    let bodyPts;
    if (isSport) {
      bodyPts = [
        [-L / 2, 0.34], [-L / 2 + 0.06, 0.55], [-L / 2 + 0.18, 0.78],
        [-L / 2 + 0.62, 0.86], [-L * 0.16, 0.92], [L * 0.14, 0.94],
        [L * 0.3, 0.9], [L * 0.41, 0.8], [L / 2 - 0.12, 0.66],
        [L / 2, 0.48], [L / 2 - 0.04, 0.34],
      ];
    } else if (isSUV) {
      bodyPts = [
        [-L / 2, 0.5], [-L / 2 + 0.04, 0.82], [-L / 2 + 0.14, 1.02],
        [-L * 0.22, 1.12], [L * 0.18, 1.14], [L * 0.34, 1.06],
        [L / 2 - 0.1, 0.94], [L / 2, 0.72], [L / 2 - 0.04, 0.5],
      ];
    } else {
      bodyPts = [
        [-L / 2, 0.36], [-L / 2 + 0.04, 0.62], [-L / 2 + 0.16, 0.9],
        [-L * 0.24, 1.0], [L * 0.16, 1.02], [L * 0.34, 0.92],
        [L / 2 - 0.12, 0.76], [L / 2, 0.55], [L / 2 - 0.04, 0.36],
      ];
    }
    const bodyGeo = extrudeProfile(bodyPts, W - 0.12, 0.11);
    const body = new THREE.Mesh(bodyGeo, paint);
    body.castShadow = true;
    body.receiveShadow = true;
    g.add(body);

    // lower skirt / chassis
    const skirt = new THREE.Mesh(new THREE.BoxGeometry(W - 0.05, 0.18, L * 0.82), sh.black);
    skirt.position.y = 0.3;
    skirt.castShadow = true;
    g.add(skirt);

    // cabin
    let cabPts;
    if (isSport) {
      cabPts = [
        [-L * 0.26, 0.88], [-L * 0.15, 1.16], [L * 0.02, 1.19],
        [L * 0.14, 1.04], [L * 0.2, 0.9],
      ];
    } else if (isSUV) {
      cabPts = [
        [-L * 0.3, 1.08], [-L * 0.22, 1.7], [L * 0.1, 1.76],
        [L * 0.24, 1.58], [L * 0.27, 1.1],
      ];
    } else {
      cabPts = [
        [-L * 0.27, 0.94], [-L * 0.19, 1.4], [L * 0.05, 1.45],
        [L * 0.18, 1.28], [L * 0.23, 0.98],
      ];
    }
    const cabinGeo = extrudeProfile(cabPts, W - 0.34, 0.05);
    const cabin = new THREE.Mesh(cabinGeo, sh.glass);
    cabin.castShadow = false;
    g.add(cabin);

    // roof (paint)
    const roofY = isSport ? 1.17 : isSUV ? 1.76 : 1.44;
    const roofLen = isSport ? L * 0.26 : isSUV ? L * 0.42 : L * 0.34;
    const roof = new THREE.Mesh(new THREE.BoxGeometry(W - 0.4, 0.06, roofLen), paint);
    roof.position.set(0, roofY, isSport ? -L * 0.06 : -L * 0.05);
    roof.castShadow = true;
    g.add(roof);
    // pillars
    const pillarMat = sh.black;
    for (const side of [-1, 1]) {
      for (const zz of isSport ? [-L * 0.18, L * 0.08] : [-L * 0.22, L * 0.1]) {
        const p = new THREE.Mesh(new THREE.BoxGeometry(0.055, roofY - 0.9, 0.09), pillarMat);
        p.position.set(side * (W / 2 - 0.2), (roofY + 0.9) / 2, zz);
        g.add(p);
      }
    }

    // hood vents / character line
    const hoodY = isSport ? 0.93 : isSUV ? 1.13 : 1.01;
    const hood = new THREE.Mesh(new THREE.BoxGeometry(W * 0.5, 0.03, L * 0.22), sh.darkChrome);
    hood.position.set(0, hoodY + 0.01, L * 0.3);
    g.add(hood);

    // bumpers (sit just outside the beveled body shell)
    const zF = L / 2 + 0.11;
    const zR = -L / 2 - 0.11;
    const bumperF = new THREE.Mesh(new THREE.BoxGeometry(W - 0.06, 0.2, 0.24), sh.darkChrome);
    bumperF.position.set(0, 0.42, L / 2 + 0.02);
    bumperF.castShadow = true;
    g.add(bumperF);
    const bumperR = new THREE.Mesh(new THREE.BoxGeometry(W - 0.06, 0.2, 0.2), sh.darkChrome);
    bumperR.position.set(0, 0.42, -L / 2 - 0.02);
    bumperR.castShadow = true;
    g.add(bumperR);

    // grille
    const grille = new THREE.Mesh(new THREE.BoxGeometry(W * 0.44, 0.18, 0.05), sh.black);
    grille.position.set(0, 0.55, zF);
    g.add(grille);
    for (let i = -3; i <= 3; i++) {
      const bar = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.16, 0.02), sh.chrome);
      bar.position.set(i * 0.085, 0.55, zF + 0.035);
      g.add(bar);
    }

    // headlights
    this.headlightMats = [];
    const hMat = sh.headlight.clone();
    this.headlightMats.push(hMat);
    for (const side of [-1, 1]) {
      const lens = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.13, 0.06), hMat);
      lens.position.set(side * W * 0.3, 0.68, zF - 0.005);
      lens.rotation.x = -0.08;
      g.add(lens);
      const halo = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.03, 0.08), sh.chrome);
      halo.position.set(side * W * 0.3, 0.6, zF + 0.01);
      g.add(halo);
    }
    // taillights
    this.tailMat = sh.tail.clone();
    const rearPanel = new THREE.Mesh(new THREE.BoxGeometry(W - 0.14, 0.36, 0.05), paint);
    rearPanel.position.set(0, 0.62, zR + 0.02);
    rearPanel.castShadow = true;
    g.add(rearPanel);
    const diffuser = new THREE.Mesh(new THREE.BoxGeometry(W - 0.3, 0.12, 0.06), sh.darkChrome);
    diffuser.position.set(0, 0.33, zR - 0.01);
    g.add(diffuser);
    for (const side of [-1, 1]) {
      const t = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.13, 0.05), this.tailMat);
      t.position.set(side * W * 0.33, 0.74, zR);
      g.add(t);
      // reversing lamp
      const rev = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.06, 0.05), sh.headlight);
      rev.position.set(side * W * 0.08, 0.7, zR);
      g.add(rev);
    }
    const tail = new THREE.Mesh(new THREE.BoxGeometry(W * 0.42, 0.035, 0.045), this.tailMat);
    tail.position.set(0, 0.745, zR);
    g.add(tail);
    // trunk seam
    const seam = new THREE.Mesh(new THREE.BoxGeometry(W * 0.8, 0.008, 0.01), sh.black);
    seam.position.set(0, 0.8, zR + 0.025);
    g.add(seam);
    // indicator lenses
    for (const side of [-1, 1]) {
      const ind = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.05, 0.04), sh.indicator);
      ind.position.set(side * W * 0.43, 0.62, zF);
      g.add(ind);
    }

    // mirrors
    for (const side of [-1, 1]) {
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.05, 0.05), sh.black);
      arm.position.set(side * (W / 2 + 0.04), 0.97, L * 0.17);
      g.add(arm);
      const mir = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.1, 0.16), paint);
      mir.position.set(side * (W / 2 + 0.12), 0.99, L * 0.17);
      mir.castShadow = true;
      g.add(mir);
    }

    // door seams + handles
    for (const side of [-1, 1]) {
      const seam = new THREE.Mesh(new THREE.BoxGeometry(0.01, isSUV ? 0.9 : 0.6, 0.012), sh.black);
      seam.position.set(side * (W / 2 - 0.03), 0.72, -L * 0.02);
      g.add(seam);
      const handle = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.035, 0.14), sh.chrome);
      handle.position.set(side * (W / 2 + 0.005), 0.84, L * 0.02);
      g.add(handle);
      // chrome beltline under the side glass
      const belt = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.024, isSport ? L * 0.4 : L * 0.46), sh.chrome);
      belt.position.set(side * (W / 2 - 0.015), isSport ? 0.9 : isSUV ? 1.12 : 1.01, isSport ? -L * 0.04 : -L * 0.03);
      belt.castShadow = false;
      g.add(belt);
      // window surround / B pillar
      const bp = new THREE.Mesh(new THREE.BoxGeometry(0.02, isSport ? 0.28 : 0.42, 0.07), sh.black);
      bp.position.set(side * (W / 2 - 0.155), isSport ? 1.04 : isSUV ? 1.44 : 1.22, -L * 0.015);
      g.add(bp);
    }

    // side skirts / rocker
    for (const side of [-1, 1]) {
      const sk = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.12, L * 0.56), sh.black);
      sk.position.set(side * (W / 2 - 0.01), 0.34, 0);
      g.add(sk);
    }

    // exhaust
    for (const side of [-1, 1]) {
      if (isSUV && side === 1) continue;
      const ex = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.06, 0.14, 10), sh.chrome);
      ex.rotation.x = Math.PI / 2;
      ex.position.set(side * W * 0.22, 0.34, zR + 0.02);
      g.add(ex);
    }

    // license plates
    const plateMat = Math.random() < 0.5 ? sh.plate : sh.plate2;
    const plate = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.17), plateMat);
    plate.position.set(0, 0.47, zR - 0.005);
    plate.rotation.y = Math.PI;
    g.add(plate);
    const plateF = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.15), plateMat);
    plateF.position.set(0, 0.45, zF + 0.005);
    g.add(plateF);

    // spoiler
    if (isSport) {
      const spoiler = new THREE.Mesh(new THREE.BoxGeometry(W * 0.7, 0.04, 0.3), paint);
      spoiler.position.set(0, 1.04, -L / 2 + 0.12);
      spoiler.castShadow = true;
      g.add(spoiler);
      for (const side of [-1, 1]) {
        const st = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.18, 0.1), sh.black);
        st.position.set(side * W * 0.24, 0.94, -L / 2 + 0.14);
        g.add(st);
      }
    }

    // wheels
    const wR = S.wheelR, wW = S.wheelW;
    const wb = S.wheelbase;
    const ax = W / 2 - 0.06;
    const tireGeo = new THREE.CylinderGeometry(wR, wR, wW, 24, 1, false);
    tireGeo.rotateZ(Math.PI / 2);
    const rimGeo = new THREE.CircleGeometry(wR * 0.78, 24);
    const discGeo = new THREE.CylinderGeometry(wR * 0.62, wR * 0.62, wW * 0.5, 20);
    discGeo.rotateZ(Math.PI / 2);
    this.wheelPivots = [];
    for (let i = 0; i < 4; i++) {
      const front = i < 2;
      const side = i % 2 === 0 ? -1 : 1;
      const pivot = new THREE.Group();
      pivot.position.set(side * ax, wR, front ? wb / 2 : -wb / 2);
      const spin = new THREE.Group();
      const tire = new THREE.Mesh(tireGeo, sh.rubber);
      tire.castShadow = true;
      tire.receiveShadow = true;
      spin.add(tire);
      const disc = new THREE.Mesh(discGeo, sh.brake);
      spin.add(disc);
      for (const face of [-1, 1]) {
        const rim = new THREE.Mesh(rimGeo, sh.rim);
        rim.position.x = face * (wW / 2 + 0.005);
        rim.rotation.y = face * Math.PI / 2;
        spin.add(rim);
      }
      // caliper
      const cal = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.16, 0.12), sh.caliper);
      cal.position.set(0, 0.12, 0.05);
      spin.add(cal);
      pivot.add(spin);
      g.add(pivot);
      this.wheelPivots.push({ pivot, spin, front, side });
      this.wheels.push(spin);
    }
    // fender flares
    for (const side of [-1, 1]) {
      for (const zz of [wb / 2, -wb / 2]) {
        const flare = new THREE.Mesh(new THREE.TorusGeometry(wR + 0.09, 0.055, 5, 12, Math.PI), sh.black);
        flare.rotation.y = Math.PI / 2;
        flare.rotation.z = 0;
        flare.position.set(side * (W / 2 - 0.02), wR, zz);
        g.add(flare);
      }
    }

    // headlight beams (only for player's car)
    if (this.isPlayer || this.kind === 'police') {
      this.spots = [];
      for (const side of [-1, 1]) {
        const sp = new THREE.SpotLight(0xfff0d0, 0, 80, 0.62, 0.8, 1.55);
        sp.position.set(side * W * 0.3, 0.7, L / 2 - 0.05);
        sp.target.position.set(side * W * 0.34, -0.2, L / 2 + 26);
        g.add(sp);
        g.add(sp.target);
        this.spots.push(sp);
      }
    }

    // interior
    this._buildInterior(L, W, H);

    // driver dummy
    this._buildDriver(L, W, H, isSUV);

    // fake contact shadow
    if (!sh.blob) {
      const cv = document.createElement('canvas');
      cv.width = 128; cv.height = 128;
      const ctx = cv.getContext('2d');
      const gr = ctx.createRadialGradient(64, 64, 6, 64, 64, 62);
      gr.addColorStop(0, 'rgba(0,0,0,0.65)');
      gr.addColorStop(0.6, 'rgba(0,0,0,0.28)');
      gr.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = gr;
      ctx.fillRect(0, 0, 128, 128);
      const t = new THREE.CanvasTexture(cv);
      sh.blob = new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, opacity: 0.85 });
    }
    const blob = new THREE.Mesh(new THREE.PlaneGeometry(W * 1.5, L * 1.2), sh.blob);
    blob.rotation.x = -Math.PI / 2;
    blob.position.y = 0.02;
    blob.renderOrder = 1;
    g.add(blob);

    this.group.scale.setScalar(this.kind === 'super' ? 1.02 : 1);
    this.setHeadlights(this.headlightsOn);
  }

  _buildInterior(L, W, H) {
    const sh = this.shared;
    const g = this.group;
    const dashZ = L * 0.24;
    const dash = new THREE.Mesh(new THREE.BoxGeometry(W - 0.36, 0.24, 0.55), sh.interior);
    dash.position.set(0, 0.88, dashZ);
    dash.castShadow = false;
    g.add(dash);
    this.interior.push(dash);
    const top = new THREE.Mesh(new THREE.BoxGeometry(W - 0.4, 0.05, 0.36), sh.leather);
    top.position.set(0, 1.0, dashZ + 0.02);
    g.add(top);
    // center console
    const console = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.4, 0.7), sh.interior);
    console.position.set(0, 0.55, dashZ - 0.25);
    g.add(console);
    // steering wheel
    const sw = new THREE.Group();
    sw.position.set(-0.34, 0.95, dashZ - 0.1);
    const wheel = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.025, 8, 22), sh.leather);
    wheel.rotation.x = Math.PI / 2.3;
    sw.add(wheel);
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2;
      const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.018, 0.03), sh.darkChrome);
      spoke.position.set(Math.cos(a) * 0.08, 0, Math.sin(a) * 0.08);
      spoke.rotation.y = -a;
      sw.add(spoke);
    }
    g.add(sw);
    this.steeringWheel = sw;
    // seats
    for (const side of [-1, 1]) {
      const seat = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.14, 0.48), sh.leather);
      seat.position.set(side * 0.36, 0.56, dashZ - 0.95);
      g.add(seat);
      const back = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.55, 0.12), sh.leather);
      back.position.set(side * 0.36, 0.82, dashZ - 1.18);
      back.rotation.x = -0.14;
      g.add(back);
      const head = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.2, 0.1), sh.leather);
      head.position.set(side * 0.36, 1.12, dashZ - 1.22);
      g.add(head);
    }
    // rearview mirror
    const mirror = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.07, 0.04), sh.black);
    mirror.position.set(0, 1.3, dashZ - 0.3);
    g.add(mirror);
    // dashboard glow at night
    this.dashGlowMat = new THREE.MeshBasicMaterial({ color: 0x2bd4ff, transparent: true, opacity: 0.0 });
    const glow = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.1), this.dashGlowMat);
    glow.position.set(-0.34, 1.0, dashZ - 0.18);
    glow.rotation.x = -0.6;
    g.add(glow);
    this.dashGlow = glow;
    this.interior.push(sw);
  }

  _buildDriver(L, W, H, isSUV) {
    const sh = this.shared;
    const g = new THREE.Group();
    g.position.set(-0.34, 0.56, L * 0.24 - 1.02);
    const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.17, 0.3, 4, 8), sh.shirt);
    torso.position.y = 0.2;
    torso.rotation.x = 0.1;
    g.add(torso);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.115, 12, 10), sh.skin);
    head.position.set(0, 0.49, 0.02);
    head.scale.set(0.9, 1.1, 0.92);
    g.add(head);
    const hair = new THREE.Mesh(new THREE.SphereGeometry(0.118, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.55), new THREE.MeshStandardMaterial({ color: 0x17120e, roughness: 0.85 }));
    hair.position.set(0, 0.52, -0.01);
    hair.scale.set(0.92, 1.05, 0.95);
    g.add(hair);
    for (const side of [-1, 1]) {
      const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.055, 0.3, 4, 6), sh.shirt);
      arm.position.set(side * 0.19, 0.22, 0.14);
      arm.rotation.x = -0.9;
      g.add(arm);
    }
    g.visible = false;
    this.group.add(g);
    this.driver = g;
  }

  setDriverVisible(v, hideHead = false) {
    if (!this.driver) return;
    this.driver.visible = v;
    if (this.driver.children[1]) this.driver.children[1].visible = !hideHead;
    if (this.driver.children[2]) this.driver.children[2].visible = !hideHead;
  }

  setHeadlights(on) {
    this.headlightsOn = on;
    for (const m of this.headlightMats) m.emissiveIntensity = on ? 3.0 : 0.05;
    if (this.spots) for (const s of this.spots) s.intensity = on ? 130 : 0;
  }

  setBrake(on) {
    if (this.tailMat) this.tailMat.emissiveIntensity = on ? 3.2 : 0.55;
  }

  updateVisual(dt, speed, steer, brake, night) {
    const wR = this.spec.wheelR;
    for (const w of this.wheelPivots) {
      if (w.front) w.pivot.rotation.y = steer * 0.55;
      w.spin.rotation.x -= (speed / wR) * dt;
    }
    if (this.steeringWheel) this.steeringWheel.rotation.z = -steer * 1.8;
    if (this.dashGlowMat) this.dashGlowMat.opacity = night * 0.55;
    if (this.spots && this.headlightsOn) {
      for (const s of this.spots) s.intensity = 118 * smoothstep(0.1, 0.5, night) + 22;
    }
    this.setBrake(brake > 0.1 || (speed < -0.5));
  }

  dispose() {
    this.group.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
    });
  }
}

export class CarPhysics {
  constructor(car, world) {
    this.car = car;
    this.world = world;
    this.pos = new THREE.Vector3();
    this.heading = 0;
    this.speed = 0;
    this.steer = 0;
    this.steerAngle = 0;
    this.vel = new THREE.Vector2(0, 0);
    this.suspension = 0;
    this.pitch = 0;
    this.roll = 0;
    this.collisionCooldown = 0;
    this._wheelHeights = [0, 0, 0, 0];
    this.offroad = false;
    this.drifting = false;
    this.accelVisual = 0;
  }

  reset(x, z, heading = 0) {
    this.pos.set(x, this.world.height(x, z), z);
    this.heading = heading;
    this.speed = 0;
    this.vel.set(0, 0);
    this.steer = 0;
    this.steerAngle = 0;
    this.sync(0);
  }

  get forward() {
    return new THREE.Vector2(Math.sin(this.heading), Math.cos(this.heading));
  }

  update(dt, input, night = 0) {
    const car = this.car;
    const S = car.spec;
    const throttle = input.throttle || 0;
    const brakeInput = input.brake || 0;
    const steerInput = input.steer || 0;
    const handbrake = !!input.handbrake;

    // engine / brake
    let accel = 0;
    if (throttle > 0) {
      if (this.speed < 0) accel = S.brake * 1.4;
      else accel = S.accel * throttle * (1 - Math.pow(clamp(this.speed / S.max, 0, 1), 1.6) * 0.92);
    } else if (throttle < 0) {
      if (this.speed > 0.4) accel = -S.brake * 1.05;
      else accel = S.accel * 0.55 * throttle;
    }
    if (brakeInput > 0) accel -= Math.sign(this.speed) * S.brake * brakeInput;
    // rolling resistance + aero drag
    accel -= Math.sign(this.speed) * (0.7 + this.speed * this.speed * 0.0016);
    if (handbrake) accel -= Math.sign(this.speed) * 12;
    if (this.offroad) accel -= Math.sign(this.speed) * Math.min(6, Math.abs(this.speed) * 0.12);
    this.speed += accel * dt;
    if (Math.abs(this.speed) < 0.06 && throttle === 0) this.speed = 0;
    this.speed = clamp(this.speed, -S.max * 0.32, S.max);

    // steering
    const speedFactor = 1 / (1 + Math.abs(this.speed) * 0.045);
    const targetSteer = steerInput * (handbrake ? 1.15 : 1);
    this.steer = damp(this.steer, targetSteer, 7, dt);
    this.steerAngle = this.steer * 0.62 * speedFactor;
    const yawRate = (this.speed / S.wheelbase) * Math.tan(this.steerAngle) * 0.92;
    this.heading += yawRate * dt;
    this.drifting = handbrake && Math.abs(this.speed) > 8;

    // velocity with grip
    const fwd = this.forward;
    const targetVx = fwd.x * this.speed;
    const targetVz = fwd.y * this.speed;
    const grip = this.drifting ? 1.6 : 9.5;
    this.vel.x = damp(this.vel.x, targetVx, grip, dt);
    this.vel.y = damp(this.vel.y, targetVz, grip, dt);
    if (this.drifting) {
      this.vel.x += Math.cos(this.heading) * -this.steer * Math.abs(this.speed) * 0.18 * dt;
      this.vel.y += Math.sin(this.heading) * -this.steer * Math.abs(this.speed) * 0.18 * dt;
    }
    this.pos.x += this.vel.x * dt;
    this.pos.z += this.vel.y * dt;

    // building collision
    this.collisionCooldown -= dt;
    const hit = this.world.collide(this.pos.x, this.pos.z, 1.15);
    if (hit.hit) {
      this.pos.x += hit.x;
      this.pos.z += hit.z;
      if (this.collisionCooldown <= 0) {
        this.speed *= -0.18;
        this.vel.multiplyScalar(0.3);
        this.collisionCooldown = 0.35;
        this.car.impact = 1;
      }
    }

    // water / cliffs
    const ground = this.world.height(this.pos.x, this.pos.z);
    if (ground < 2.0) {
      this.speed *= 0.82;
      this.vel.multiplyScalar(0.86);
      if (ground < -1.5) {
        this.pos.x -= this.vel.x * dt * 2.4;
        this.pos.z -= this.vel.y * dt * 2.4;
      }
    }
    // offroad check
    if (performance.now() - this._lastRoadCheck > 300) {
      this._lastRoadCheck = performance.now();
      const d = this.world.distToRoad(this.pos.x, this.pos.z);
      this.offroad = d > 3.5 && this.world.cityWeight(this.pos.x, this.pos.z) < 0.3;
    }

    this.sync(dt, night);
    this.accelVisual = damp(this.accelVisual, accel / 20, 3, dt);
  }

  sync(dt, night = 0) {
    const car = this.car;
    const S = car.spec;
    const g = car.group;
    const fwd = this.forward;
    const right = new THREE.Vector2(fwd.y, -fwd.x);
    const wb = S.wheelbase;
    const halfW = S.W / 2 - 0.06;
    const wpos = [
      { x: this.pos.x + right.x * -halfW + fwd.x * (wb / 2), z: this.pos.z + right.y * -halfW + fwd.y * (wb / 2) },
      { x: this.pos.x + right.x * halfW + fwd.x * (wb / 2), z: this.pos.z + right.y * halfW + fwd.y * (wb / 2) },
      { x: this.pos.x + right.x * -halfW - fwd.x * (wb / 2), z: this.pos.z + right.y * -halfW - fwd.y * (wb / 2) },
      { x: this.pos.x + right.x * halfW - fwd.x * (wb / 2), z: this.pos.z + right.y * halfW - fwd.y * (wb / 2) },
    ];
    const hs = wpos.map((p) => this.world.height(p.x, p.z));
    const frontH = (hs[0] + hs[1]) / 2;
    const rearH = (hs[2] + hs[3]) / 2;
    const leftH = (hs[0] + hs[2]) / 2;
    const rightH = (hs[1] + hs[3]) / 2;
    const avg = (frontH + rearH) / 2;
    this.pos.y = damp(this.pos.y, Math.max(avg, 0.1), 12, dt || 1);
    this.pitch = damp(this.pitch, -Math.atan2(frontH - rearH, wb) + this.accelVisual * -0.06, 9, dt || 1);
    this.roll = damp(this.roll, Math.atan2(rightH - leftH, S.W) - this.steer * Math.abs(this.speed) * 0.0018, 8, dt || 1);
    const shake = Math.abs(this.speed) > 25 ? Math.sin(performance.now() * 0.06) * 0.003 : 0;
    g.position.set(this.pos.x, this.pos.y + 0.015 + shake, this.pos.z);
    g.rotation.set(this.pitch, this.heading, this.roll);
    if (car.updateVisual) car.updateVisual(dt || 0, this.speed, this.steer, this.speed < -0.1 ? 1 : 0, night);
  }

  get speedKmh() {
    return Math.abs(this.speed) * 3.6;
  }

  get gear() {
    const kmh = this.speedKmh;
    if (this.speed < -0.5) return 'R';
    if (kmh < 1) return 'N';
    if (kmh < 28) return '1';
    if (kmh < 58) return '2';
    if (kmh < 92) return '3';
    if (kmh < 130) return '4';
    if (kmh < 175) return '5';
    return '6';
  }

  get rpm() {
    const kmh = this.speedKmh;
    const gear = this.gear;
    const base = { '1': 0, '2': 28, '3': 58, '4': 92, '5': 130, '6': 175 };
    const span = { '1': 28, '2': 30, '3': 34, '4': 38, '5': 45, '6': 90 };
    if (gear === 'N' || gear === 'R') return 0.12 + Math.abs(this.speed) * 0.01;
    return clamp(0.15 + ((kmh - base[gear]) / span[gear]) * 0.85, 0.1, 1);
  }
}

// ---------------------------------------------------------------------------
// Simplified traffic car: body merged into a couple of draw calls.
function mergeColored(parts) {
  let total = 0;
  const list = parts.map(({ geo, color }) => {
    const g = geo.index ? geo.toNonIndexed() : geo;
    total += g.attributes.position.count;
    return { g, color: new THREE.Color(color) };
  });
  const pos = new Float32Array(total * 3);
  const nrm = new Float32Array(total * 3);
  const col = new Float32Array(total * 3);
  let o = 0;
  for (const { g, color } of list) {
    const p = g.attributes.position;
    const n = g.attributes.normal;
    pos.set(p.array, o * 3);
    if (n) nrm.set(n.array, o * 3);
    for (let i = 0; i < p.count; i++) {
      col[(o + i) * 3] = color.r;
      col[(o + i) * 3 + 1] = color.g;
      col[(o + i) * 3 + 2] = color.b;
    }
    o += p.count;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('normal', new THREE.BufferAttribute(nrm, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  geo.computeVertexNormals();
  return geo;
}

const simpleMats = {};
function simpleMat() {
  if (!simpleMats.body) {
    simpleMats.body = new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 0.55, roughness: 0.3, envMapIntensity: 1.2 });
    simpleMats.head = new THREE.MeshStandardMaterial({ color: 0xfff4d8, emissive: 0xfff0cc, emissiveIntensity: 0.4, roughness: 0.2 });
    simpleMats.tail = new THREE.MeshStandardMaterial({ color: 0x8a0a0a, emissive: 0xff1010, emissiveIntensity: 0.4, roughness: 0.3 });
  }
  return simpleMats;
}

export class SimpleCar {
  constructor(kind = 'sedan', color = 0x8b929a) {
    this.kind = kind;
    this.spec = CAR_SPECS[kind] || CAR_SPECS.sedan;
    this.color = color;
    this.group = new THREE.Group();
    this.group.rotation.order = 'YXZ';
    this.wheels = [];
    this.headlightsOn = false;
    this._build();
  }

  _build() {
    const S = this.spec;
    const L = S.L, W = S.W, H = S.H;
    const isSport = this.kind === 'sports' || this.kind === 'super';
    const isSUV = this.kind === 'suv' || this.kind === 'pickup';
    const sh = getShared();
    const parts = [];
    let bodyPts;
    if (isSport) {
      bodyPts = [[-L/2,0.34],[-L/2+0.06,0.55],[-L/2+0.18,0.78],[-L/2+0.62,0.86],[-L*0.16,0.92],[L*0.14,0.94],[L*0.3,0.9],[L*0.41,0.8],[L/2-0.12,0.66],[L/2,0.48],[L/2-0.04,0.34]];
    } else if (isSUV) {
      bodyPts = [[-L/2,0.5],[-L/2+0.04,0.82],[-L/2+0.14,1.02],[-L*0.22,1.12],[L*0.18,1.14],[L*0.34,1.06],[L/2-0.1,0.94],[L/2,0.72],[L/2-0.04,0.5]];
    } else {
      bodyPts = [[-L/2,0.36],[-L/2+0.04,0.62],[-L/2+0.16,0.9],[-L*0.24,1.0],[L*0.16,1.02],[L*0.34,0.92],[L/2-0.12,0.76],[L/2,0.55],[L/2-0.04,0.36]];
    }
    parts.push({ geo: extrudeProfile(bodyPts, W - 0.14, 0.1), color: this.color });
    const roofY = isSport ? 1.16 : isSUV ? 1.74 : 1.44;
    const roofLen = isSport ? L * 0.26 : isSUV ? L * 0.42 : L * 0.34;
    parts.push({ geo: new THREE.BoxGeometry(W - 0.42, 0.07, roofLen).translate(0, roofY, -L * 0.05), color: this.color });
    parts.push({ geo: new THREE.BoxGeometry(W - 0.06, 0.2, 0.24).translate(0, 0.42, L / 2 - 0.06), color: 0x1a1c1f });
    parts.push({ geo: new THREE.BoxGeometry(W - 0.06, 0.2, 0.2).translate(0, 0.42, -L / 2 + 0.04), color: 0x1a1c1f });
    parts.push({ geo: new THREE.BoxGeometry(W - 0.05, 0.18, L * 0.82).translate(0, 0.3, 0), color: 0x111214 });
    parts.push({ geo: new THREE.BoxGeometry(W * 0.44, 0.18, 0.05).translate(0, 0.55, L / 2 - 0.005), color: 0x0b0c0e });
    if (isSport) {
      parts.push({ geo: new THREE.BoxGeometry(W * 0.7, 0.04, 0.3).translate(0, 1.04, -L / 2 + 0.12), color: this.color });
    }
    for (const side of [-1, 1]) {
      parts.push({ geo: new THREE.BoxGeometry(0.06, 0.1, 0.16).translate(side * (W / 2 + 0.08), 0.99, L * 0.17), color: 0x1a1c1f });
    }
    const bodyGeo = mergeColored(parts);
    const body = new THREE.Mesh(bodyGeo, simpleMat().body);
    body.castShadow = true;
    body.receiveShadow = true;
    this.group.add(body);

    let cabPts;
    if (isSport) cabPts = [[-L*0.26,0.88],[-L*0.15,1.16],[L*0.02,1.19],[L*0.14,1.04],[L*0.2,0.9]];
    else if (isSUV) cabPts = [[-L*0.3,1.08],[-L*0.22,1.7],[L*0.1,1.76],[L*0.24,1.58],[L*0.27,1.1]];
    else cabPts = [[-L*0.27,0.94],[-L*0.19,1.4],[L*0.05,1.45],[L*0.18,1.28],[L*0.23,0.98]];
    const cab = new THREE.Mesh(extrudeProfile(cabPts, W - 0.36, 0.04), sh.glass);
    cab.castShadow = false;
    this.group.add(cab);

    const hl = new THREE.Mesh(new THREE.BoxGeometry(W * 0.72, 0.12, 0.07), simpleMat().head);
    hl.position.set(0, 0.68, L / 2 - 0.005);
    this.headMat = hl.material;
    this.group.add(hl);
    const tl = new THREE.Mesh(new THREE.BoxGeometry(W * 0.78, 0.1, 0.06), simpleMat().tail);
    tl.position.set(0, 0.72, -L / 2 + 0.005);
    this.tailMat = tl.material;
    this.group.add(tl);

    const wR = S.wheelR;
    const wb = S.wheelbase;
    const ax = W / 2 - 0.06;
    for (let i = 0; i < 4; i++) {
      const front = i < 2;
      const side = i % 2 === 0 ? -1 : 1;
      this.wheels.push({ x: side * ax, y: wR, z: front ? wb / 2 : -wb / 2, front, side });
    }
    this.wheelRadius = wR;
    this.wheelWidth = S.wheelW;
  }

  setLights(on, night) {
    this.headlightsOn = on;
    if (this.headMat) this.headMat.emissiveIntensity = on ? 3.0 : 0.35;
    if (this.tailMat) this.tailMat.emissiveIntensity = night ? 1.6 : 0.5;
  }
}
