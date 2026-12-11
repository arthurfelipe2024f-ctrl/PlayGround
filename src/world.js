import * as THREE from 'three';
import {
  asphaltTextures, concreteTexture, rustTexture, skyTexture, chainLinkTexture,
  makeCanvas, textureFromCanvas, smokeSprite, mulberry32,
  clamp, smoothstep, rand, lerp,
} from './util.js';

/* =============================================================
   WORLD — scrapyard at golden hour
   ============================================================= */
export function buildWorld(scene, renderer, quality = {}) {
  const group = new THREE.Group();
  scene.add(group);
  const rng = mulberry32(1987);
  const R = (a = 0, b = 1) => a + rng() * (b - a);
  const sunDir = new THREE.Vector3(0.42, 0.27, 0.87).normalize();

  /* ---------- sky & environment ---------- */
  const skyTex = skyTexture(0.685, 0.62);
  skyTex.mapping = THREE.EquirectangularReflectionMapping;
  scene.background = skyTex;
  scene.backgroundIntensity = 1.0;
  scene.fog = new THREE.FogExp2(new THREE.Color('#bda78e'), 0.0145);
  scene.fog.color.multiplyScalar(0.92);

  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();
  const envRT = pmrem.fromEquirectangular(skyTex);
  scene.environment = envRT.texture;
  pmrem.dispose();

  /* ---------- lights ---------- */
  const hemi = new THREE.HemisphereLight(0x9fb4cf, 0x4b3a2c, 0.85);
  scene.add(hemi);

  const sun = new THREE.DirectionalLight(0xffd2a1, 4.1);
  sun.position.copy(sunDir).multiplyScalar(42);
  sun.target.position.set(0, 0.6, 0);
  scene.add(sun, sun.target);
  sun.castShadow = true;
  const sm = quality.lowShadows ? 1024 : 2048;
  sun.shadow.mapSize.set(sm, sm);
  sun.shadow.camera.left = -16;
  sun.shadow.camera.right = 16;
  sun.shadow.camera.top = 16;
  sun.shadow.camera.bottom = -16;
  sun.shadow.camera.near = 12;
  sun.shadow.camera.far = 90;
  sun.shadow.bias = -0.00035;
  sun.shadow.normalBias = 0.022;
  sun.shadow.radius = quality.lowShadows ? 2 : 4;

  const fill = new THREE.DirectionalLight(0x88a8d0, 0.5);
  fill.position.set(-8, 7, 6);
  scene.add(fill);

  const bounce = new THREE.DirectionalLight(0xffb27a, 0.28);
  bounce.position.set(3, 2, -9);
  scene.add(bounce);

  /* ---------- ground ---------- */
  const asphalt = asphaltTextures(7, 512);
  const groundMat = new THREE.MeshStandardMaterial({
    map: asphalt.map,
    normalMap: asphalt.normalMap,
    normalScale: new THREE.Vector2(0.55, 0.55),
    roughnessMap: asphalt.roughnessMap,
    roughness: 1.0,
    metalness: 0.06,
    color: 0xb9b1a4,
    envMapIntensity: 0.4,
  });
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(240, 240, 1, 1), groundMat);
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  group.add(ground);

  /* concrete pad */
  const conc = concreteTexture(31, 512);
  const padMat = new THREE.MeshStandardMaterial({
    map: conc.map,
    normalMap: conc.normalMap,
    normalScale: new THREE.Vector2(0.35, 0.35),
    roughness: 0.92,
    metalness: 0.03,
    color: 0xc7bfb0,
    envMapIntensity: 0.35,
  });
  const pad = new THREE.Mesh(new THREE.BoxGeometry(13.4, 0.12, 9.2), padMat);
  pad.position.set(0, 0.06, 0);
  pad.receiveShadow = true;
  group.add(pad);

  // pad edge dirt line
  const edgeMat = new THREE.MeshStandardMaterial({ color: 0x504a40, roughness: 1 });
  const edge = new THREE.Mesh(new THREE.BoxGeometry(13.6, 0.06, 9.4), edgeMat);
  edge.position.set(0, 0.025, 0);
  group.add(edge);

  /* skid marks decal */
  const skidCanvas = makeCanvas(1024, 768);
  const sctx = skidCanvas.getContext('2d');
  sctx.clearRect(0, 0, 1024, 768);
  sctx.strokeStyle = 'rgba(10,9,8,0.5)';
  sctx.lineCap = 'round';
  for (let i = 0; i < 3; i++) {
    const startX = 120 + i * 90 + R(-30, 30);
    const startY = 720 + R(-20, 20);
    sctx.lineWidth = 12 + R(-3, 3);
    sctx.beginPath();
    sctx.moveTo(startX, startY);
    sctx.bezierCurveTo(startX + 160, 560, 480 + i * 40, 470, 610 + i * 26, 350 + i * 30);
    sctx.stroke();
  }
  // oil stain near center
  const og = sctx.createRadialGradient(560, 430, 10, 560, 430, 150);
  og.addColorStop(0, 'rgba(12,11,10,0.55)');
  og.addColorStop(0.6, 'rgba(20,18,15,0.22)');
  og.addColorStop(1, 'rgba(20,18,15,0)');
  sctx.fillStyle = og;
  sctx.fillRect(360, 230, 400, 400);
  const skidTex = textureFromCanvas(skidCanvas, { wrap: THREE.ClampToEdgeWrapping });
  const skid = new THREE.Mesh(
    new THREE.PlaneGeometry(10.5, 7.6),
    new THREE.MeshStandardMaterial({
      map: skidTex, transparent: true, roughness: 0.98, metalness: 0, depthWrite: false,
      polygonOffset: true, polygonOffsetFactor: -2,
    }),
  );
  skid.rotation.x = -Math.PI / 2;
  skid.position.set(0, 0.128, 0);
  group.add(skid);

  /* hazard stripe strips on pad edges */
  const hazardTex = makeHazardTexture();
  const hazardMat = new THREE.MeshStandardMaterial({
    map: hazardTex, transparent: true, roughness: 0.85, metalness: 0.02,
    polygonOffset: true, polygonOffsetFactor: -2,
  });
  for (const z of [-4.45, 4.45]) {
    const strip = new THREE.Mesh(new THREE.PlaneGeometry(13.1, 0.34), hazardMat);
    strip.rotation.x = -Math.PI / 2;
    strip.position.set(0, 0.135, z);
    group.add(strip);
  }
  for (const x of [-6.55, 6.55]) {
    const strip = new THREE.Mesh(new THREE.PlaneGeometry(8.9, 0.34), hazardMat);
    strip.rotation.x = -Math.PI / 2;
    strip.rotation.z = Math.PI / 2;
    strip.position.set(x, 0.135, 0);
    group.add(strip);
  }

  /* stencil floor text */
  const stencil = makeStencilTexture('09');
  const stencilMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(2.6, 2.6),
    new THREE.MeshStandardMaterial({
      map: stencil, transparent: true, roughness: 1, metalness: 0,
      depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3,
    }),
  );
  stencilMesh.rotation.x = -Math.PI / 2;
  stencilMesh.rotation.z = 0.2;
  stencilMesh.position.set(-4.6, 0.138, 2.0);
  group.add(stencilMesh);

  /* contact shadow under car */
  const shadowTex = makeContactShadow();
  const contact = new THREE.Mesh(
    new THREE.PlaneGeometry(5.6, 2.7),
    new THREE.MeshBasicMaterial({
      map: shadowTex, transparent: true, opacity: 0.85, depthWrite: false, color: 0x000000,
    }),
  );
  contact.rotation.x = -Math.PI / 2;
  contact.position.set(0, 0.142, 0);
  contact.renderOrder = 1;
  group.add(contact);

  /* ---------- puddles ---------- */
  const puddleMat = new THREE.MeshPhysicalMaterial({
    color: 0x232220, roughness: 0.045, metalness: 0.92, envMapIntensity: 1.4,
    transparent: true, opacity: 0.92, clearcoat: 1, clearcoatRoughness: 0.02,
    depthWrite: false,
  });
  const puddleSpots = [
    [-8.4, 0.55, 1.8, 1.5],
    [5.2, -1.4, 2.2, 0.9],
    [-5.6, -3.6, 1.4, 0.7],
    [9.4, 3.4, 2.8, 1.2],
    [-2.2, 6.4, 1.7, 0.8],
    [12.6, -4.6, 1.9, 0.7],
  ];
  for (const [x, z, sx, sz] of puddleSpots) {
    const p = new THREE.Mesh(new THREE.CircleGeometry(1, 28), puddleMat);
    p.rotation.x = -Math.PI / 2;
    p.rotation.z = R(0, 6.28);
    p.scale.set(sx, sz, 1);
    p.position.set(x, 0.145, z);
    group.add(p);
  }

  /* ---------- perimeter fence ---------- */
  const chainTex = chainLinkTexture();
  chainTex.repeat.set(5, 1.6);
  const chainMat = new THREE.MeshStandardMaterial({
    map: chainTex, alphaTest: 0.24, side: THREE.DoubleSide, roughness: 0.75,
    metalness: 0.55, color: 0x9aa096, transparent: false,
  });
  const fenceR = 30;
  const fenceH = 2.5;
  const fenceSegments = 18;
  const gateOpen = (x, z) => z > 12 || z < -27 || (Math.abs(z) < 3.4 && Math.abs(x) > 27);
  for (let i = 0; i < fenceSegments; i++) {
    const a = (i / fenceSegments) * Math.PI * 2;
    const x = Math.cos(a) * fenceR;
    const z = Math.sin(a) * fenceR;
    if (gateOpen(x, z)) continue; // openings toward the forest
    const seg = new THREE.Mesh(new THREE.PlaneGeometry((Math.PI * 2 * fenceR) / fenceSegments, fenceH), chainMat);
    seg.position.set(x, fenceH / 2 + 0.05, z);
    seg.rotation.y = -a + Math.PI / 2;
    group.add(seg);
  }
  const postMat = new THREE.MeshStandardMaterial({ color: 0x4a4b45, roughness: 0.6, metalness: 0.7 });
  const postGeo = new THREE.CylinderGeometry(0.05, 0.05, 2.9, 6);
  for (let i = 0; i < fenceSegments; i++) {
    const a = (i / fenceSegments) * Math.PI * 2;
    const x = Math.cos(a) * fenceR;
    const z = Math.sin(a) * fenceR;
    if (gateOpen(x, z)) continue;
    const post = new THREE.Mesh(postGeo, postMat);
    post.position.set(x, 1.45, z);
    group.add(post);
  }

  /* ---------- background scrap cars ---------- */
  const wreckBody = makeWreckGeometry();
  const wreckColors = [0x5a4b3d, 0x3d4b4d, 0x5c3229, 0x46443c, 0x3a3f45, 0x6d5a3b];
  const wreckSpots = [
    [-11.5, -9.5, 0.5, 1], [-6.8, -13, -0.4, 1], [8.5, -11, 2.4, 1],
    [14.5, -16, 1.1, 1], [1.4, -18.5, -1.0, 1], [-15, -18, 0.2, 1],
    [17, -8.5, -0.7, 1], [-19, -6, 1.9, 1], [12.5, -22, 0.6, 1],
  ];
  for (const [x, z, ry, s] of wreckSpots) {
    const wreck = new THREE.Group();
    const color = wreckColors[Math.floor(R(0, wreckColors.length))];
    const mat = new THREE.MeshStandardMaterial({ color, roughness: 0.72, metalness: 0.55, envMapIntensity: 0.55 });
    for (let k = 0; k < (rng() > 0.55 ? 2 : 1); k++) {
      const m = new THREE.Mesh(wreckBody, mat);
      m.position.y = 0.62 + k * 0.73;
      m.scale.set(1, 0.62 + R(-0.08, 0.1), 1);
      m.rotation.y = R(-0.15, 0.15);
      m.castShadow = true;
      m.receiveShadow = true;
      wreck.add(m);
    }
    wreck.position.set(x, 0, z);
    wreck.rotation.y = ry;
    wreck.scale.setScalar(s);
    group.add(wreck);
  }

  /* scrap piles */
  const scrapGeo = new THREE.IcosahedronGeometry(1, 0);
  const posAttr = scrapGeo.attributes.position;
  for (let i = 0; i < posAttr.count; i++) {
    const v = new THREE.Vector3().fromBufferAttribute(posAttr, i);
    v.multiplyScalar(R(0.6, 1.25));
    posAttr.setXYZ(i, v.x, v.y, v.z);
  }
  scrapGeo.computeVertexNormals();
  const scrapSpots = [
    [-9.5, 0, 6.5, 1.4], [10.4, 0, 7.2, 1.7], [-13.5, 0, -2.5, 2.1],
    [16.5, 0, -2.8, 1.5], [4.5, 0, -20, 2.6], [-7.8, 0, -16.5, 2.0],
  ];
  for (const [x, y, z, s] of scrapSpots) {
    const pile = new THREE.Group();
    for (let i = 0; i < 9; i++) {
      const m = new THREE.Mesh(scrapGeo, new THREE.MeshStandardMaterial({
        color: new THREE.Color().setHSL(R(0.02, 0.09), R(0.1, 0.35), R(0.13, 0.3)),
        roughness: R(0.55, 0.95), metalness: R(0.4, 0.8),
        flatShading: true,
      }));
      m.position.set(R(-0.7, 0.7) * s, R(0.1, 0.9) * s, R(-0.7, 0.7) * s);
      m.rotation.set(R(0, 6), R(0, 6), R(0, 6));
      m.scale.setScalar(R(0.16, 0.55) * s);
      m.castShadow = true;
      m.receiveShadow = true;
      pile.add(m);
    }
    pile.position.set(x, y + 0.1, z);
    group.add(pile);
  }

  /* barrels */
  const rustTex = rustTexture(5);
  rustTex.repeat.set(2, 1);
  const barrelMat = new THREE.MeshStandardMaterial({ map: rustTex, roughness: 0.82, metalness: 0.55 });
  const barrelGeo = new THREE.CylinderGeometry(0.29, 0.29, 0.9, 16, 1, false);
  const barrelSpots = [
    [5.6, 4.4, 0.3, 0], [-6.3, 4.9, 0.2, 1], [7.4, -3.3, 0.4, 0],
    [-8.9, 3.1, 0.15, 1], [4.9, -6.7, 0.2, 0],
  ];
  for (const [x, z, ry, fallen] of barrelSpots) {
    const b = new THREE.Mesh(barrelGeo, barrelMat);
    if (fallen) {
      b.rotation.z = Math.PI / 2;
      b.rotation.y = ry;
      b.position.set(x, 0.3, z);
    } else b.position.set(x, 0.46, z);
    b.castShadow = true;
    b.receiveShadow = true;
    group.add(b);
  }

  /* tire stacks */
  const tireGeo = new THREE.TorusGeometry(0.36, 0.135, 8, 18);
  const tireMat = new THREE.MeshStandardMaterial({ color: 0x141311, roughness: 0.92, metalness: 0.05 });
  const tireStacks = [[-7.4, 3.3, 4], [8.9, 2.6, 3], [-4.9, -7.6, 5]];
  for (const [x, z, count] of tireStacks) {
    for (let i = 0; i < count; i++) {
      const t = new THREE.Mesh(tireGeo, tireMat);
      t.rotation.x = Math.PI / 2;
      t.rotation.z = R(0, 6);
      t.position.set(x + R(-0.05, 0.05), 0.14 + i * 0.28, z + R(-0.05, 0.05));
      t.castShadow = true;
      t.receiveShadow = true;
      group.add(t);
    }
  }

  /* light poles */
  const poleMat = new THREE.MeshStandardMaterial({ color: 0x3f423e, roughness: 0.65, metalness: 0.7 });
  const lampMat = new THREE.MeshStandardMaterial({
    color: 0x2a2723, roughness: 0.4, metalness: 0.5,
    emissive: 0xffb066, emissiveIntensity: 0.35,
  });
  const lampPositions = [[-7.8, 0, 4.9, 1], [9.6, 0, -2.2, -1], [-12.5, 0, -6.5, 1]];
  for (const [x, y, z, flip] of lampPositions) {
    const pole = new THREE.Group();
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.12, 7.2, 8), poleMat);
    mast.position.y = 3.6;
    mast.castShadow = true;
    pole.add(mast);
    const arm = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.09, 0.09), poleMat);
    arm.position.set(0.7 * flip, 7.1, 0);
    pole.add(arm);
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.16, 0.34), lampMat);
    head.position.set(1.35 * flip, 7.03, 0);
    pole.add(head);
    pole.position.set(x, y, z);
    group.add(pole);
  }

  /* distant industrial buildings */
  const factoryMat = new THREE.MeshStandardMaterial({ color: 0x5a554d, roughness: 0.95, metalness: 0.08 });
  const factoryDark = new THREE.MeshStandardMaterial({ color: 0x474540, roughness: 1 });
  for (let i = 0; i < 10; i++) {
    const w = R(9, 22);
    const h = R(4, 11);
    const d = R(7, 16);
    const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), rng() > 0.5 ? factoryMat : factoryDark);
    const ang = R(-2.6, -0.5);
    const r = R(45, 78);
    b.position.set(Math.cos(ang) * r, h / 2 - 0.3, Math.sin(ang) * r - 12);
    b.rotation.y = R(0, 3);
    group.add(b);
  }
  // chimneys
  for (let i = 0; i < 4; i++) {
    const h = R(16, 30);
    const c = new THREE.Mesh(new THREE.CylinderGeometry(R(0.6, 1.1), R(0.9, 1.5), h, 10), factoryDark);
    c.position.set(R(-55, 10), h / 2, R(-75, -50));
    group.add(c);
  }
  // crane silhouette
  const craneGroup = new THREE.Group();
  const craneMat = new THREE.MeshStandardMaterial({ color: 0x4d4a43, roughness: 0.9, metalness: 0.5 });
  const tower = new THREE.Mesh(new THREE.BoxGeometry(0.8, 26, 0.8), craneMat);
  tower.position.y = 13;
  const jib = new THREE.Mesh(new THREE.BoxGeometry(22, 0.7, 0.7), craneMat);
  jib.position.set(8, 26, 0);
  const cjib = new THREE.Mesh(new THREE.BoxGeometry(8, 0.7, 0.7), craneMat);
  cjib.position.set(-5, 25.6, 0);
  craneGroup.add(tower, jib, cjib);
  craneGroup.position.set(-30, 0, -44);
  craneGroup.rotation.y = 0.4;
  group.add(craneGroup);

  /* ---------- grass tufts ---------- */
  const grassTex = makeGrassTexture();
  const grassMat = new THREE.MeshStandardMaterial({
    map: grassTex, alphaTest: 0.42, side: THREE.DoubleSide, roughness: 1, metalness: 0,
    color: 0x8f8a5c,
  });
  const grassGeo = new THREE.PlaneGeometry(0.9, 0.55);
  grassGeo.translate(0, 0.275, 0);
  const grassCount = 260;
  const grass = new THREE.InstancedMesh(grassGeo, grassMat, grassCount);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < grassCount; i++) {
    let x, z;
    do {
      x = R(-22, 22);
      z = R(-20, 12);
    } while (Math.abs(x) < 7.2 && Math.abs(z) < 5.1);
    dummy.position.set(x, 0.02, z);
    dummy.rotation.y = R(0, Math.PI);
    const s = R(0.6, 1.5);
    dummy.scale.set(s, s * R(0.7, 1.2), s);
    dummy.updateMatrix();
    grass.setMatrixAt(i, dummy.matrix);
  }
  grass.instanceMatrix.needsUpdate = true;
  grass.receiveShadow = true;
  group.add(grass);

  /* ---------- dust motes ---------- */
  const dustCount = 320;
  const dustGeo = new THREE.BufferGeometry();
  const dustPos = new Float32Array(dustCount * 3);
  const dustSeed = new Float32Array(dustCount);
  for (let i = 0; i < dustCount; i++) {
    dustPos[i * 3] = R(-14, 14);
    dustPos[i * 3 + 1] = R(0.1, 6);
    dustPos[i * 3 + 2] = R(-12, 12);
    dustSeed[i] = R(0, 100);
  }
  dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
  const dustTex = makeDustSprite();
  const dustMat = new THREE.PointsMaterial({
    map: dustTex, size: 0.05, transparent: true, opacity: 0.55,
    depthWrite: false, blending: THREE.AdditiveBlending, color: 0xffe0b0,
    sizeAttenuation: true,
  });
  const dust = new THREE.Points(dustGeo, dustMat);
  group.add(dust);

  /* ---------- chimney / haze smoke ---------- */
  const smokeTex = smokeSprite(9);
  const plumes = [];
  for (let i = 0; i < 6; i++) {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({
      map: smokeTex, transparent: true, opacity: 0.12, depthWrite: false,
      color: 0xd8c0a5, fog: true,
    }));
    const baseX = -40 + i * 22;
    const baseZ = -70;
    s.position.set(baseX, 20 + i * 2, baseZ);
    s.scale.setScalar(16);
    s.userData.phase = R(0, 10);
    s.userData.baseX = baseX;
    group.add(s);
    plumes.push(s);
  }

  /* ---------- birds ---------- */
  const birdMat = new THREE.LineBasicMaterial({ color: 0x2b2a28, transparent: true, opacity: 0.55 });
  const birds = [];
  for (let i = 0; i < 8; i++) {
    const g = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(-0.32, 0.04, 0), new THREE.Vector3(-0.14, 0.16, 0),
      new THREE.Vector3(0, 0.02, 0), new THREE.Vector3(0.14, 0.16, 0),
      new THREE.Vector3(0.32, 0.04, 0),
    ]);
    const bird = new THREE.Line(g, birdMat);
    bird.userData = {
      cx: R(-14, 14), cz: R(-24, -8), cy: R(9, 16),
      r: R(6, 16), speed: R(0.03, 0.08), phase: R(0, 6.28),
    };
    group.add(bird);
    birds.push(bird);
  }

  /* ---------- sun glare sprite ---------- */
  const glareTex = makeSunGlare();
  const glare = new THREE.Sprite(new THREE.SpriteMaterial({
    map: glareTex, blending: THREE.AdditiveBlending, transparent: true,
    depthWrite: false, depthTest: false, opacity: 0.55, color: 0xffe0b0, fog: false,
  }));
  glare.scale.setScalar(230);
  glare.position.copy(sunDir).multiplyScalar(200);
  group.add(glare);

  const api = {
    group, sun, hemi, sunDir, envRT, skyTex,
    setSunFocus(x, z) {
      sun.target.position.set(x, 0.6, z);
      sun.position.set(x + sunDir.x * 42, sunDir.y * 42, z + sunDir.z * 42);
    },
    update(time, dt, camera) {
      // dust drift
      const p = dustGeo.attributes.position;
      for (let i = 0; i < dustCount; i++) {
        const sd = dustSeed[i];
        p.array[i * 3] += Math.sin(time * 0.15 + sd) * dt * 0.05;
        p.array[i * 3 + 1] += (Math.sin(time * 0.22 + sd * 0.7) * 0.015 + 0.004) * dt;
        p.array[i * 3 + 2] += Math.cos(time * 0.12 + sd * 0.3) * dt * 0.04;
        if (p.array[i * 3 + 1] > 6.4) p.array[i * 3 + 1] = 0.1;
      }
      p.needsUpdate = true;

      // smoke plumes
      for (const s of plumes) {
        s.userData.phase += dt * 0.045;
        const t = (s.userData.phase % 1);
        s.position.y = 14 + t * 18;
        s.position.x = s.userData.baseX + Math.sin(t * 4 + s.userData.phase) * 3 + t * 8;
        s.scale.setScalar(9 + t * 30);
        s.material.opacity = 0.1 * (1 - t) * smoothstep(0, 0.15, t);
      }

      // birds
      for (const b of birds) {
        const u = b.userData;
        const a = time * u.speed + u.phase;
        b.position.set(u.cx + Math.cos(a) * u.r, u.cy + Math.sin(time * 0.6 + u.phase) * 0.4, u.cz + Math.sin(a) * u.r);
        const flap = Math.sin(time * 7 + u.phase) * 0.5;
        b.scale.y = 0.6 + Math.abs(flap) * 0.9;
        b.rotation.y = -a + Math.PI / 2;
      }

      // glare subtly
      glare.material.opacity = 0.5 + Math.sin(time * 0.7) * 0.03;
    },
  };
  return api;
}

/* =============================================================
   helpers
   ============================================================= */
function makeHazardTexture() {
  const c = makeCanvas(512, 64);
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 512, 64);
  ctx.fillStyle = 'rgba(24,22,18,0.18)';
  ctx.fillRect(0, 0, 512, 64);
  ctx.save();
  ctx.translate(0, 0);
  ctx.rotate(0);
  for (let x = -64; x < 560; x += 44) {
    ctx.fillStyle = '#d7a12c';
    ctx.beginPath();
    ctx.moveTo(x, 64);
    ctx.lineTo(x + 22, 64);
    ctx.lineTo(x + 58, 0);
    ctx.lineTo(x + 36, 0);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
  // weather the paint
  const rng = mulberry32(3);
  for (let i = 0; i < 600; i++) {
    ctx.fillStyle = `rgba(40,36,30,${rng() * 0.32})`;
    ctx.fillRect(rng() * 512, rng() * 64, rng() * 16 + 1, rng() * 5 + 1);
  }
  return textureFromCanvas(c, { wrap: THREE.ClampToEdgeWrapping });
}

function makeStencilTexture(text) {
  const c = makeCanvas(512, 512);
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 512, 512);
  ctx.fillStyle = 'rgba(228,216,196,0.42)';
  ctx.font = 'bold 300px "Arial Narrow", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 256, 270);
  const rng = mulberry32(9);
  for (let i = 0; i < 900; i++) {
    ctx.clearRect(rng() * 512, rng() * 512, rng() * 22 + 2, rng() * 10 + 2);
  }
  return textureFromCanvas(c, { wrap: THREE.ClampToEdgeWrapping });
}

function makeContactShadow() {
  const c = makeCanvas(256, 128);
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(128, 64, 8, 128, 64, 120);
  g.addColorStop(0, 'rgba(0,0,0,0.8)');
  g.addColorStop(0.45, 'rgba(0,0,0,0.5)');
  g.addColorStop(0.75, 'rgba(0,0,0,0.18)');
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.save();
  ctx.scale(2, 1);
  ctx.fillRect(0, 0, 128, 128);
  ctx.restore();
  return textureFromCanvas(c, { wrap: THREE.ClampToEdgeWrapping });
}

function makeGrassTexture() {
  const c = makeCanvas(128, 128);
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 128, 128);
  const rng = mulberry32(12);
  for (let i = 0; i < 38; i++) {
    const x = 10 + rng() * 108;
    const h = 40 + rng() * 82;
    const lean = rng() * 26 - 13;
    ctx.strokeStyle = `rgba(${90 + rng() * 60},${88 + rng() * 55},${40 + rng() * 35},${0.5 + rng() * 0.5})`;
    ctx.lineWidth = 1.2 + rng() * 1.6;
    ctx.beginPath();
    ctx.moveTo(x, 128);
    ctx.quadraticCurveTo(x + lean * 0.3, 128 - h * 0.6, x + lean, 128 - h);
    ctx.stroke();
  }
  return textureFromCanvas(c, { wrap: THREE.ClampToEdgeWrapping });
}

function makeDustSprite() {
  const c = makeCanvas(32, 32);
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
  g.addColorStop(0, 'rgba(255,240,215,1)');
  g.addColorStop(0.4, 'rgba(255,230,190,0.4)');
  g.addColorStop(1, 'rgba(255,220,170,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 32, 32);
  return textureFromCanvas(c, { wrap: THREE.ClampToEdgeWrapping });
}

function makeSunGlare() {
  const S = 256;
  const c = makeCanvas(S, S);
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
  g.addColorStop(0, 'rgba(255,255,245,1)');
  g.addColorStop(0.08, 'rgba(255,240,205,0.7)');
  g.addColorStop(0.25, 'rgba(255,205,145,0.18)');
  g.addColorStop(1, 'rgba(255,190,120,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, S, S);
  return textureFromCanvas(c, { wrap: THREE.ClampToEdgeWrapping });
}

/* simple crushed-car silhouette geometry */
function makeWreckGeometry() {
  const shape = new THREE.Shape();
  shape.moveTo(-2.2, 0.2);
  shape.lineTo(-2.25, 0.5);
  shape.lineTo(-2.0, 0.72);
  shape.lineTo(-0.7, 0.82);
  shape.lineTo(-0.2, 1.12);
  shape.lineTo(0.7, 1.13);
  shape.lineTo(1.35, 0.86);
  shape.lineTo(2.0, 0.8);
  shape.lineTo(2.2, 0.45);
  shape.lineTo(2.16, 0.2);
  shape.lineTo(1.8, 0.18);
  shape.lineTo(1.2, 0.18);
  shape.lineTo(0.9, 0.18);
  shape.lineTo(-0.9, 0.18);
  shape.lineTo(-1.3, 0.18);
  shape.lineTo(-1.8, 0.18);
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 1.7, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.05,
    bevelSegments: 2, curveSegments: 4, steps: 1,
  });
  geo.translate(0, 0, -0.85);
  geo.computeVertexNormals();
  return geo;
}
