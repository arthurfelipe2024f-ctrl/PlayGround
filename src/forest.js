import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { mulberry32, clamp, lerp, smoothstep, makeCanvas, textureFromCanvas } from './util.js';

/* =====================================================================
   FOREST — instanced, fully destructible pines, oaks and birches.
   Each tree is one instance; hits knock loose needles and topple trunks.
   ===================================================================== */
export function buildForest({ scene, fx, audio, quality = {} }) {
  const low = !!quality.lowEffects;
  const group = new THREE.Group();
  scene.add(group);
  const rng = mulberry32(77113);
  const R = (a = 0, b = 1) => a + rng() * (b - a);

  /* ---------------- forest floor ---------------- */
  const floorTex = makeForestFloorTexture();
  floorTex.wrapS = floorTex.wrapT = THREE.RepeatWrapping;
  floorTex.repeat.set(9, 9);
  const floor = new THREE.Mesh(
    new THREE.RingGeometry(28, 122, 72, 6),
    new THREE.MeshStandardMaterial({
      map: floorTex, color: 0x6d7350, roughness: 1, metalness: 0,
    }),
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = 0.012;
  floor.receiveShadow = true;
  group.add(floor);

  /* ---------------- tree geometry variants ---------------- */
  const variants = [
    makeTreeGeometry('pine'),
    makeTreeGeometry('oak'),
    makeTreeGeometry('birch'),
  ];
  const treeMat = new THREE.MeshStandardMaterial({
    vertexColors: true, roughness: 0.88, metalness: 0.02, envMapIntensity: 0.4,
  });

  const trees = [];
  const hitMeshes = [];
  const buckets = variants.map(() => []);

  /* ---------------- placement ---------------- */
  const occupied = [];
  const clearZones = [
    // keep the central demolition pad and its approaches open
    { x: 0, z: 0, r: 24 },
  ];
  const treePoints = [];
  function tryPlace(minR, maxR, scaleMin, scaleMax, attempts = 40) {
    for (let tries = 0; tries < attempts; tries++) {
      const a = R(0, Math.PI * 2);
      const r = Math.sqrt(R(minR * minR, maxR * maxR));
      const x = Math.cos(a) * r;
      const z = Math.sin(a) * r;
      let ok = true;
      for (const c of clearZones) {
        if ((x - c.x) ** 2 + (z - c.z) ** 2 < c.r * c.r) { ok = false; break; }
      }
      if (!ok) continue;
      for (const p of occupied) {
        if ((x - p.x) ** 2 + (z - p.z) ** 2 < 3.4 * 3.4) { ok = false; break; }
      }
      if (!ok) continue;
      occupied.push({ x, z });
      treePoints.push({ x, z, s: R(scaleMin, scaleMax) });
      return true;
    }
    return false;
  }

  const outerCount = low ? 150 : 285;
  for (let i = 0; i < outerCount; i++) tryPlace(32, 76, 0.9, 1.6, 34);
  const deepCount = low ? 90 : 165;
  for (let i = 0; i < deepCount; i++) tryPlace(74, 114, 0.9, 1.55, 28);
  for (let i = 0; i < 18; i++) tryPlace(26, 33, 0.78, 1.2, 18);
  for (let i = 0; i < 10; i++) tryPlace(20, 27, 0.75, 1.1, 18);

  for (const p of treePoints) {
    const v = Math.floor(R(0, variants.length));
    const i = buckets[v].length;
    const tree = {
      x: p.x, z: p.z, scale: p.s, variant: v, instanceId: i,
      yaw: R(0, Math.PI * 2),
      hp: 2.1 + R(0, 0.9), maxHp: 3, radius: 0.45 * p.s,
      falling: false, fallen: false, fallTime: 0, fallAxis: new THREE.Vector3(1, 0, 0),
      wobble: 0, wobbleV: 0, mesh: null,
    };
    tree.hp = tree.maxHp = 2.1 + v * 0.35;
    buckets[v].push(tree);
    trees.push(tree);
  }

  const dummy = new THREE.Object3D();
  const fallQuat = new THREE.Quaternion();
  const yawQuat = new THREE.Quaternion();
  const yAxis = new THREE.Vector3(0, 1, 0);

  function writeMatrix(tree, tilt = 0) {
    yawQuat.setFromAxisAngle(yAxis, tree.yaw);
    fallQuat.setFromAxisAngle(tree.fallAxis, tilt);
    fallQuat.multiply(yawQuat);
    dummy.position.set(tree.x, 0, tree.z);
    dummy.quaternion.copy(fallQuat);
    dummy.scale.setScalar(tree.scale);
    dummy.updateMatrix();
    tree.mesh.setMatrixAt(tree.instanceId, dummy.matrix);
    tree.mesh.instanceMatrix.needsUpdate = true;
  }

  buckets.forEach((list, vi) => {
    if (!list.length) return;
    const mesh = new THREE.InstancedMesh(variants[vi], treeMat, list.length);
    mesh.castShadow = !low;
    mesh.receiveShadow = true;
    mesh.frustumCulled = true;
    mesh.userData.trees = list;
    mesh.userData.isForest = true;
    group.add(mesh);
    hitMeshes.push(mesh);
    for (const tree of list) {
      tree.mesh = mesh;
      writeMatrix(tree, 0);
    }
  });

  /* ---------------- undergrowth ---------------- */
  const bushGeo = new THREE.IcosahedronGeometry(0.6, 1);
  {
    const pos = bushGeo.attributes.position;
    const col = new Float32Array(pos.count * 3);
    const c = new THREE.Color();
    for (let i = 0; i < pos.count; i++) {
      const y = pos.getY(i);
      c.setHSL(0.22 + rng() * 0.06, 0.28 + rng() * 0.12, 0.16 + y * 0.03 + rng() * 0.05);
      col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
    }
    bushGeo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  }
  const bushMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, flatShading: true });
  const bushCount = low ? 130 : 260;
  const bushes = new THREE.InstancedMesh(bushGeo, bushMat, bushCount);
  let bushIdx = 0;
  for (let i = 0; i < bushCount * 2 && bushIdx < bushCount; i++) {
    const a = R(0, Math.PI * 2);
    const r = R(30, 106);
    const x = Math.cos(a) * r;
    const z = Math.sin(a) * r;
    dummy.position.set(x, 0.18, z);
    dummy.rotation.set(R(-0.15, 0.15), R(0, 6.28), R(-0.15, 0.15));
    const s = R(0.5, 1.5);
    dummy.scale.set(s * R(0.8, 1.4), s * R(0.5, 0.9), s * R(0.8, 1.4));
    dummy.updateMatrix();
    bushes.setMatrixAt(bushIdx++, dummy.matrix);
  }
  bushes.count = bushIdx;
  bushes.instanceMatrix.needsUpdate = true;
  bushes.receiveShadow = true;
  group.add(bushes);

  /* ---------------- API ---------------- */
  const tmpQuat = new THREE.Quaternion();
  const tmpVec = new THREE.Vector3();

  function impactTree(tree, point, dir, power) {
    if (tree.fallen) return null;
    const before = tree.hp;
    tree.hp -= power;
    tree.wobbleV += power * 1.6;
    const normal = tmpVec.copy(point).sub(new THREE.Vector3(tree.x, 0, tree.z)).setY(0.25).normalize();
    if (fx) {
      fx.chips(point, normal, 7 + Math.round(power * 5), tree.variant === 0 ? 0x40542c : 0x5a6b33);
      fx.dust(point, 0.28 + power * 0.18, 3);
    }
    if (audio) {
      if (Math.random() < 0.5) audio.metalHit(0.22 + power * 0.1, 0.25);
      else audio.creak();
    }
    let destroyedNow = false;
    if (tree.hp <= 0 && !tree.falling) {
      tree.falling = true;
      tree.fallTime = 0;
      const fdir = dir ? dir.clone().setY(0).normalize() : new THREE.Vector3(R(-1, 1), 0, R(-1, 1)).normalize();
      if (fdir.lengthSq() < 0.01) fdir.set(1, 0, 0);
      tree.fallAxis.set(fdir.z, 0, -fdir.x).normalize();
      destroyedNow = true;
      if (fx) {
        fx.dust(point, 0.9, 9);
        fx.chips(point, new THREE.Vector3(0, 1, 0), 18, 0x4a5c2c);
      }
      if (audio) audio.crash();
    }
    return {
      part: { id: 'tree', label: 'Árvore', kind: 'tree', weight: 4, progress: 1 - tree.hp / tree.maxHp },
      label: 'Árvore', kind: 'tree', power, impact: point.clone(), normal,
      destroyedNow, damageBefore: before, damageAfter: tree.hp,
      damage: 0, isBody: false, special: null, tree,
    };
  }

  function applyInstancedHit(hit, power, dir) {
    const list = hit.object.userData.trees;
    if (!list || hit.instanceId == null) return null;
    const tree = list[hit.instanceId];
    if (!tree) return null;
    return impactTree(tree, hit.point.clone(), dir, power);
  }

  function damageAt(point, radius, power) {
    let hits = 0;
    let destroyed = 0;
    for (const tree of trees) {
      if (tree.fallen) continue;
      const dx = tree.x - point.x;
      const dz = tree.z - point.z;
      if (dx * dx + dz * dz > (radius + tree.radius) ** 2) continue;
      const res = impactTree(tree, new THREE.Vector3(tree.x, 2.0 * tree.scale, tree.z), new THREE.Vector3(dx, 0, dz), power);
      if (res) { hits++; if (res.destroyedNow) destroyed++; }
    }
    return { hits, destroyed };
  }

  function updateTrees(time, dt) {
    for (const tree of trees) {
      if (tree.falling) {
        tree.fallTime += dt;
        const t = clamp(tree.fallTime / 1.55);
        const tilt = smoothstep(0, 1, t) * 1.42 + Math.sin(t * 18) * 0.02 * (1 - t);
        writeMatrix(tree, tilt);
        if (t >= 1 && !tree.fallen) {
          tree.fallen = true;
          if (fx) fx.dust(new THREE.Vector3(tree.x, 0.4, tree.z), 1.1, 5);
          if (audio) audio.crash();
        }
      } else if (Math.abs(tree.wobble) > 0.001 || Math.abs(tree.wobbleV) > 0.001) {
        tree.wobbleV += -tree.wobble * 24 * dt;
        tree.wobbleV *= Math.exp(-4.5 * dt);
        tree.wobble += tree.wobbleV * dt;
        writeMatrix(tree, tree.wobble);
      }
    }
  }

  /* Trees topple across the player's path: build physics colliders lazily. */
  function colliders() {
    const out = [];
    for (const tree of trees) {
      if (tree.falling && tree.fallTime > 0.42) continue;
      if (tree.fallen) continue;
      out.push(tree);
    }
    return out;
  }

  return {
    group, trees, hitMeshes, variants,
    applyInstancedHit, impactTree, damageAt, updateTrees, colliders,
    update(time, dt) { updateTrees(time, dt); },
    get total() { return trees.length; },
    get felled() { return trees.filter((t) => t.falling).length; },
  };
}

/* =====================================================================
   geometry helpers
   ===================================================================== */
function colorize(geo, color) {
  const count = geo.attributes.position.count;
  const arr = new Float32Array(count * 3);
  const c = new THREE.Color(color);
  for (let i = 0; i < count; i++) {
    arr[i * 3] = c.r;
    arr[i * 3 + 1] = c.g;
    arr[i * 3 + 2] = c.b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(arr, 3));
  return geo;
}

function makeTreeGeometry(kind) {
  const parts = [];
  const addPart = (geo, color) => {
    const g = geo.index ? geo.toNonIndexed() : geo;
    parts.push(colorize(g, color));
  };
  if (kind === 'pine') {
    const trunk = new THREE.CylinderGeometry(0.09, 0.2, 3.4, 6);
    trunk.translate(0, 1.7, 0);
    addPart(trunk, 0x4a3526);
    const layers = [
      [1.55, 2.6, 2.05, 0x2f4526],
      [1.25, 2.3, 3.15, 0x36502b],
      [0.95, 2.0, 4.15, 0x3d5930],
      [0.6, 1.6, 5.0, 0x456334],
    ];
    for (const [r, h, y, col] of layers) {
      const cone = new THREE.ConeGeometry(r, h, 8, 1);
      cone.translate(0, y, 0);
      addPart(cone, col);
    }
  } else if (kind === 'birch') {
    const trunk = new THREE.CylinderGeometry(0.07, 0.14, 3.1, 6);
    trunk.translate(0, 1.55, 0);
    addPart(trunk, 0xc9c6b4);
    const blobs = [
      [0, 3.4, 0, 1.25, 0x6a7a3a],
      [0.75, 3.0, 0.2, 0.85, 0x5d6d33],
      [-0.7, 3.15, -0.15, 0.8, 0x748441],
      [0.1, 4.0, 0.3, 0.7, 0x7a8a45],
    ];
    for (const [x, y, z, s, col] of blobs) {
      const blob = new THREE.IcosahedronGeometry(s, 1);
      blob.scale(1, 0.78, 1);
      blob.translate(x, y, z);
      addPart(blob, col);
    }
  } else {
    const trunk = new THREE.CylinderGeometry(0.13, 0.28, 2.6, 7);
    trunk.translate(0, 1.3, 0);
    addPart(trunk, 0x4c3826);
    const branch = new THREE.CylinderGeometry(0.05, 0.1, 1.6, 5);
    branch.rotateZ(0.65);
    branch.translate(0.5, 2.4, 0);
    addPart(branch, 0x4c3826);
    const blobs = [
      [0, 3.1, 0, 1.65, 0x3d5128],
      [1.05, 2.7, 0.4, 1.05, 0x455c2c],
      [-0.95, 2.85, -0.3, 1.0, 0x364a24],
      [0.15, 2.8, -1.0, 0.95, 0x41562a],
      [0.2, 3.9, 0.15, 1.0, 0x4a6130],
    ];
    for (const [x, y, z, s, col] of blobs) {
      const blob = new THREE.IcosahedronGeometry(s, 1);
      blob.scale(1, 0.82, 1);
      blob.translate(x, y, z);
      addPart(blob, col);
    }
  }
  const merged = mergeGeometries(parts, false);
  merged.scale(1.12, 1.58, 1.12);
  merged.computeBoundingSphere();
  return merged;
}

function makeForestFloorTexture() {
  const size = 512;
  const c = makeCanvas(size, size);
  const ctx = c.getContext('2d');
  const rng = mulberry32(3311);
  ctx.fillStyle = '#3d3a26';
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 5200; i++) {
    const x = rng() * size;
    const y = rng() * size;
    const r = 1 + rng() * 5;
    const g = 70 + rng() * 60;
    ctx.fillStyle = `rgba(${40 + rng() * 50},${g},${30 + rng() * 28},${0.16 + rng() * 0.36})`;
    ctx.beginPath();
    ctx.ellipse(x, y, r, r * (0.3 + rng() * 0.5), rng() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }
  // twigs
  ctx.strokeStyle = 'rgba(40,30,20,0.4)';
  for (let i = 0; i < 160; i++) {
    ctx.lineWidth = 0.6 + rng() * 1.4;
    const x = rng() * size;
    const y = rng() * size;
    const a = rng() * Math.PI;
    const l = 4 + rng() * 22;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l);
    ctx.stroke();
  }
  return textureFromCanvas(c, { wrap: THREE.RepeatWrapping });
}
