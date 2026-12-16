import * as THREE from '../vendor/three.module.min.js';
import { SimpleCar } from './vehicles.js';
import { clamp, damp, mulberry32, dist2D, lerp } from './util.js';
import { makeRim } from './textures.js';

const SHIRTS = [0x2a3440, 0x8a2c2c, 0xd9d4c8, 0x395c3a, 0x6a4b8a, 0x1b1c1e, 0xb08a4a, 0x2f6a7a, 0xa8a8a8, 0x7a2f4a];
const PANTS = [0x26334a, 0x1b1c20, 0x5a5245, 0x2f3b30, 0x3d3f44, 0x6b6254];
const SKINS = [0x8d5a3b, 0x6b4028, 0xa9764f, 0xc09470, 0x5a3420, 0x9e6b45, 0x7a4b30];
const HAIRS = [0x17130f, 0x2a1a0e, 0x4a3520, 0x6b5a40, 0x0d0d0d, 0x8a7a60];

function inst(geo, mat, count) {
  const m = new THREE.InstancedMesh(geo, mat, count);
  m.castShadow = true;
  m.receiveShadow = false;
  m.frustumCulled = false;
  return m;
}

export class Traffic {
  constructor(scene, world, quality = {}) {
    this.scene = scene;
    this.world = world;
    this.quality = quality;
    this.rnd = mulberry32(20260416);
    this.cars = [];
    this.peds = [];
    this.carCount = quality.trafficCars ?? 14;
    this.pedCount = quality.pedestrians ?? 34;
    this._buildWheelPool();
    this._buildCars();
    this._buildPeds();
    this._dummy = new THREE.Object3D();
    this._m4 = new THREE.Matrix4();
    this._q = new THREE.Quaternion();
    this._v = new THREE.Vector3();
    this._s = new THREE.Vector3(1, 1, 1);
    this.police = [];
  }

  _buildWheelPool() {
    const rimTex = makeRim();
    const tireGeo = new THREE.CylinderGeometry(1, 1, 1, 16);
    tireGeo.rotateZ(Math.PI / 2);
    const tireMat = new THREE.MeshStandardMaterial({ color: 0x17181a, roughness: 0.9, metalness: 0.0 });
    const rimGeo = new THREE.CircleGeometry(0.78, 16);
    const rimMat = new THREE.MeshStandardMaterial({ map: rimTex, color: 0xc8cdd2, metalness: 0.8, roughness: 0.3 });
    this.tireMesh = new THREE.InstancedMesh(tireGeo, tireMat, this.carCount * 4 + 8);
    this.rimMesh = new THREE.InstancedMesh(rimGeo, rimMat, this.carCount * 8 + 16);
    this.tireMesh.frustumCulled = false;
    this.rimMesh.frustumCulled = false;
    this.tireMesh.castShadow = true;
    this.tireMesh.count = 0;
    this.rimMesh.count = 0;
    this.scene.add(this.tireMesh, this.rimMesh);
  }

  _pickRoute(minLen = 120) {
    const routes = this.world.roads.filter((r) => r.samples && r.length > minLen && !r.ring);
    if (!routes.length) return null;
    return routes[Math.floor(this.rnd() * routes.length)];
  }

  _spawnCar(near, forceRoute = null) {
    const kinds = ['sedan', 'sedan', 'suv', 'sports', 'pickup', 'sedan', 'suv', 'super'];
    const kind = kinds[Math.floor(this.rnd() * kinds.length)];
    const colors = [0x8b929a, 0xe8e6e1, 0x111214, 0x1c3f74, 0x9e1b1b, 0x2e5d3a, 0xd9b62a, 0x4c2b62, 0x6b6f74];
    const car = new SimpleCar(kind, colors[Math.floor(this.rnd() * colors.length)]);
    this.scene.add(car.group);
    let route = forceRoute;
    let dist = 0;
    if (!route) {
      // choose a route with a point near the player
      const candidates = this.world.roads.filter((r) => r.samples && r.length > 100 && !r.ring);
      let best = null, bestD = 1e9, bestI = 0;
      for (let k = 0; k < 12; k++) {
        const r = candidates[Math.floor(this.rnd() * candidates.length)];
        const idx = Math.floor(this.rnd() * r.samples.length);
        const p = r.samples[idx];
        const d = dist2D(p.x, p.z, near.x, near.z);
        if (d < bestD) { bestD = d; best = r; bestI = idx; }
      }
      route = best;
      dist = best ? route.dist[bestI] : 0;
    }
    if (!route) return null;
    const entry = {
      car, route, dist,
      dir: this.rnd() < 0.5 ? 1 : -1,
      speed: 8 + this.rnd() * 9,
      lane: 2.2 + this.rnd() * 0.8,
      spin: 0,
      brake: false,
      headlights: this.rnd() < 0.85,
    };
    this.cars.push(entry);
    this._placeCar(entry, 0);
    return entry;
  }

  _buildCars() {
    for (let i = 0; i < this.carCount; i++) {
      this._spawnCar({ x: 3285, z: -1415 });
    }
  }

  _routeSample(route, d) {
    const samples = route.samples;
    const total = route.length;
    d = ((d % total) + total) % total;
    // binary-ish search using route.dist
    let lo = 0, hi = route.dist.length - 1;
    while (lo < hi - 1) {
      const mid = (lo + hi) >> 1;
      if (route.dist[mid] <= d) lo = mid;
      else hi = mid;
    }
    const a = samples[lo];
    const b = samples[Math.min(samples.length - 1, lo + 1)];
    const seg = (route.dist[lo + 1] ?? total) - route.dist[lo] || 1;
    const t = clamp((d - route.dist[lo]) / seg, 0, 1);
    return { x: lerp(a.x, b.x, t), z: lerp(a.z, b.z, t), tx: b.x - a.x, tz: b.z - a.z };
  }

  _placeCar(entry, dt) {
    const p = this._routeSample(entry.route, entry.dist);
    const len = Math.hypot(p.tx, p.tz) || 1;
    let tx = (p.tx / len) * entry.dir;
    let tz = (p.tz / len) * entry.dir;
    const rx = tz;
    const rz = -tx;
    const x = p.x + rx * entry.lane;
    const z = p.z + rz * entry.lane;
    const y = this.world.height(x, z);
    const heading = Math.atan2(tx, tz);
    entry.car.group.position.set(x, Math.max(y, 0.5) + 0.02, z);
    entry.car.group.rotation.set(0, heading, 0);
    entry.heading = heading;
    entry.car.group.updateMatrixWorld();
    if (entry.car.setLights) entry.car.setLights(entry.headlights, this.night || 0);
    entry.worldPos = { x, z };
  }

  updateCars(dt, playerPos, playerCar, night) {
    this.night = night;
    let wi = 0, ri = 0;
    const carQ = new THREE.Quaternion();
    const wheelQ = new THREE.Quaternion();
    const rimQ = new THREE.Quaternion();
    const up = new THREE.Vector3(0, 1, 0);
    for (const e of this.cars) {
      // slow for cars / player ahead
      e.brake = false;
      const p = this._routeSample(e.route, e.dist);
      const heading = Math.atan2(p.tx * e.dir, p.tz * e.dir);
      const aheadX = e.car.group.position.x + Math.sin(heading) * 8;
      const aheadZ = e.car.group.position.z + Math.cos(heading) * 8;
      if (playerCar) {
        const d = dist2D(aheadX, aheadZ, playerCar.pos.x, playerCar.pos.z);
        if (d < 6) { e.speed = Math.max(2, e.speed - 18 * dt); e.brake = true; }
      }
      e.speed = damp(e.speed, e.brake ? 3 : 9 + (e.car.kind === 'sports' || e.car.kind === 'super' ? 8 : 0), 1.6, dt);
      e.dist += e.speed * e.dir * dt;
      if (e.dist > e.route.length) {
        e.dist = 0;
        if (dist2D(e.car.group.position.x, e.car.group.position.z, playerPos.x, playerPos.z) > 500) this._recycle(e, playerPos);
      }
      if (e.dist < 0) e.dist = e.route.length - 1;
      // recycle very far cars
      if (dist2D(e.car.group.position.x, e.car.group.position.z, playerPos.x, playerPos.z) > 900) {
        this._recycle(e, playerPos);
      }
      this._placeCar(e, dt);
      e.car.setLights(e.headlights, night);

      // wheels
      const g = e.car.group;
      const quat = g.quaternion;
      const wR = e.car.wheelRadius, wW = e.car.wheelWidth;
      for (const w of e.car.wheels) {
        const wp = new THREE.Vector3(w.x, w.y, w.z).applyQuaternion(quat).add(g.position);
        this._m4.compose(wp, quat, new THREE.Vector3(wW, wR, wR));
        this.tireMesh.setMatrixAt(wi++, this._m4);
        for (const face of [-1, 1]) {
          const rq = quat.clone().multiply(new THREE.Quaternion().setFromAxisAngle(up, face * Math.PI / 2));
          const rp = new THREE.Vector3(w.x + face * (wW / 2 + 0.005), w.y, w.z).applyQuaternion(quat).add(g.position);
          this._m4.compose(rp, rq, new THREE.Vector3(wR * 1.28, wR * 1.28, wR * 1.28));
          this.rimMesh.setMatrixAt(ri++, this._m4);
        }
      }
    }
    this.tireMesh.count = wi;
    this.rimMesh.count = ri;
    this.tireMesh.instanceMatrix.needsUpdate = true;
    this.rimMesh.instanceMatrix.needsUpdate = true;
  }

  _recycle(e, playerPos) {
    // find a route near the player and reset
    const candidates = this.world.roads.filter((r) => r.samples && r.length > 100 && !r.ring);
    let best = null, bestD = 1e9, bestI = 0;
    for (let k = 0; k < 10; k++) {
      const r = candidates[Math.floor(this.rnd() * candidates.length)];
      const idx = Math.floor(this.rnd() * r.samples.length);
      const p = r.samples[idx];
      const d = dist2D(p.x, p.z, playerPos.x, playerPos.z);
      if (d < bestD) { bestD = d; best = r; bestI = idx; }
    }
    if (best) {
      e.route = best;
      e.dist = best.dist[bestI];
      e.dir = this.rnd() < 0.5 ? 1 : -1;
      e.speed = 8 + this.rnd() * 8;
    }
  }

  // ------------------------------------------------------------- pedestrians
  _buildPeds() {
    const rnd = this.rnd;
    const torsoGeo = new THREE.CapsuleGeometry(0.17, 0.28, 4, 8);
    const headGeo = new THREE.SphereGeometry(0.105, 10, 8);
    const hairGeo = new THREE.SphereGeometry(0.11, 10, 6, 0, Math.PI * 2, 0, Math.PI * 0.6);
    const legGeo = new THREE.CapsuleGeometry(0.065, 0.32, 4, 7);
    const armGeo = new THREE.CapsuleGeometry(0.048, 0.26, 4, 7);
    const mat = (c) => new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.85 });
    this.pTorso = inst(torsoGeo, mat(), this.pedCount);
    this.pHead = inst(headGeo, mat(), this.pedCount);
    this.pHair = inst(hairGeo, mat(), this.pedCount);
    this.pLegL = inst(legGeo, mat(), this.pedCount);
    this.pLegR = inst(legGeo, mat(), this.pedCount);
    this.pArmL = inst(armGeo, mat(), this.pedCount);
    this.pArmR = inst(armGeo, mat(), this.pedCount);
    this.pMeshes = [this.pTorso, this.pHead, this.pHair, this.pLegL, this.pLegR, this.pArmL, this.pArmR];
    for (const m of this.pMeshes) this.scene.add(m);

    for (let i = 0; i < this.pedCount; i++) {
      this.peds.push({
        x: 0, z: 0, y: 0, heading: rnd() * 6.28, speed: 0,
        phase: rnd() * 6.28, idle: 0, tx: 0, tz: 0,
        shirt: SHIRTS[Math.floor(rnd() * SHIRTS.length)],
        pants: PANTS[Math.floor(rnd() * PANTS.length)],
        skin: SKINS[Math.floor(rnd() * SKINS.length)],
        hair: HAIRS[Math.floor(rnd() * HAIRS.length)],
        scale: 0.9 + rnd() * 0.2,
        knocked: 0,
        active: false,
      });
      this._setPedColors(i);
    }
    this._spawnAllPeds({ x: 3285, z: -1415 });
  }

  _setPedColors(i) {
    const p = this.peds[i];
    this.pTorso.setColorAt(i, new THREE.Color(p.shirt));
    this.pHead.setColorAt(i, new THREE.Color(p.skin));
    this.pHair.setColorAt(i, new THREE.Color(p.hair));
    this.pLegL.setColorAt(i, new THREE.Color(p.pants));
    this.pLegR.setColorAt(i, new THREE.Color(p.pants));
    this.pArmL.setColorAt(i, new THREE.Color(p.shirt));
    this.pArmR.setColorAt(i, new THREE.Color(p.shirt));
    for (const m of this.pMeshes) if (m.instanceColor) m.instanceColor.needsUpdate = true;
  }

  _findSidewalkPoint(center) {
    const w = this.world;
    for (let k = 0; k < 24; k++) {
      const a = this.rnd() * Math.PI * 2;
      const r = 15 + this.rnd() * 240;
      const x = center.x + Math.cos(a) * r;
      const z = center.z + Math.sin(a) * r;
      if (w.cityWeight(x, z) < 0.3 && w.townWeight(x, z) < 0.3) continue;
      const d = w.distToRoad(x, z);
      if (d < 3.5 || d > 24) continue;
      const h = w.height(x, z);
      if (h < 4) continue;
      if (w.collide(x, z, 0.4).hit) continue;
      return { x, z, y: h };
    }
    return null;
  }

  _spawnAllPeds(center) {
    for (const p of this.peds) this._spawnPed(p, center);
  }

  _spawnPed(p, center) {
    const pt = this._findSidewalkPoint(center);
    if (!pt) return;
    p.x = pt.x; p.z = pt.z; p.y = pt.y;
    p.heading = this.rnd() * 6.28;
    p.tx = p.x + Math.cos(p.heading) * 30;
    p.tz = p.z + Math.sin(p.heading) * 30;
    p.active = true;
    p.knocked = 0;
    p.speed = 0;
  }

  updatePeds(dt, playerPos, playerCar, night) {
    const w = this.world;
    const dummy = this._dummy;
    let n = 0;
    for (let i = 0; i < this.peds.length; i++) {
      const p = this.peds[i];
      if (!p.active) {
        if (dist2D(p.x, p.z, playerPos.x, playerPos.z) > 300) this._spawnPed(p, playerPos);
        continue;
      }
      const dPlayer = dist2D(p.x, p.z, playerPos.x, playerPos.z);
      if (dPlayer > 330) {
        this._spawnPed(p, playerPos);
        continue;
      }
      // knocked down
      if (p.knocked > 0) {
        p.knocked -= dt;
        p.phase += dt;
        const g = 0;
        this._placePed(i, p, dummy, true);
        continue;
      }
      // hit by player's car
      if (playerCar && Math.abs(playerCar.speed) > 3) {
        const dx = p.x - playerCar.pos.x;
        const dz = p.z - playerCar.pos.z;
        const d = Math.hypot(dx, dz);
        if (d < 2.2) {
          p.knocked = 2.4;
          p.speed = 0;
          const ang = Math.atan2(dx, dz);
          p.x += Math.sin(ang) * 1.4;
          p.z += Math.cos(ang) * 1.4;
          if (this.onPedHit) this.onPedHit();
          this._placePed(i, p, dummy, true);
          continue;
        }
      }
      // walk toward target
      let dx = p.tx - p.x;
      let dz = p.tz - p.z;
      let dd = Math.hypot(dx, dz);
      if (dd < 2) {
        const a = this.rnd() * 6.28;
        const r = 12 + this.rnd() * 45;
        p.tx = p.x + Math.cos(a) * r;
        p.tz = p.z + Math.sin(a) * r;
        dx = p.tx - p.x;
        dz = p.tz - p.z;
        dd = Math.hypot(dx, dz) || 1;
      }
      let want = 1.1 + this.rnd() * 0.3;
      // flee if car close and fast
      if (playerCar) {
        const pd = dist2D(p.x, p.z, playerCar.pos.x, playerCar.pos.z);
        if (pd < 16 && Math.abs(playerCar.speed) > 4) {
          const ax = p.x - playerCar.pos.x;
          const az = p.z - playerCar.pos.z;
          const al = Math.hypot(ax, az) || 1;
          p.tx = p.x + (ax / al) * 20;
          p.tz = p.z + (az / al) * 20;
          want = 4.2;
        }
      }
      const targetH = Math.atan2(dx, dz);
      p.heading += Math.atan2(Math.sin(targetH - p.heading), Math.cos(targetH - p.heading)) * Math.min(1, dt * 5);
      p.speed = damp(p.speed, want, 4, dt);
      const nx = p.x + Math.sin(p.heading) * p.speed * dt;
      const nz = p.z + Math.cos(p.heading) * p.speed * dt;
      const hit = w.collide(nx, nz, 0.35);
      if (hit.hit) {
        p.tx = p.x + Math.cos(this.rnd() * 6.28) * 20;
        p.tz = p.z + Math.sin(this.rnd() * 6.28) * 20;
      } else {
        p.x = nx;
        p.z = nz;
      }
      p.y = w.height(p.x, p.z);
      if (p.y < 3) {
        p.tx = p.x + Math.cos(this.rnd() * 6.28) * 20;
        p.tz = p.z + Math.sin(this.rnd() * 6.28) * 20;
      }
      p.phase += dt * (p.speed * 2.4 + 1.6);
      this._placePed(i, p, dummy, false);
    }
    for (const m of this.pMeshes) m.instanceMatrix.needsUpdate = true;
  }

  _placePed(i, p, dummy, knocked) {
    const sc = p.scale;
    const bob = Math.abs(Math.sin(p.phase)) * 0.03;
    const y = p.y + bob;
    const ch = Math.cos(p.heading);
    const sh = Math.sin(p.heading);
    const base = new THREE.Matrix4();
    const q = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), p.heading);
    if (knocked) {
      q.multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), -1.35));
    }
    // torso
    const torsoY = knocked ? y + 0.35 : y + 1.12;
    base.compose(new THREE.Vector3(p.x, torsoY, p.z), q, new THREE.Vector3(sc, sc, sc));
    this.pTorso.setMatrixAt(i, base);
    // head
    const headLocal = new THREE.Vector3(0, knocked ? 0.34 : 0.44, 0).applyQuaternion(q);
    const hq = q.clone();
    base.compose(new THREE.Vector3(p.x + headLocal.x, torsoY + headLocal.y, p.z + headLocal.z), hq, new THREE.Vector3(sc, sc, sc));
    this.pHead.setMatrixAt(i, base);
    const hairLocal = new THREE.Vector3(0, (knocked ? 0.37 : 0.47), -0.005).applyQuaternion(q);
    base.compose(new THREE.Vector3(p.x + hairLocal.x, torsoY + hairLocal.y, p.z + hairLocal.z), hq, new THREE.Vector3(sc, sc, sc));
    this.pHair.setMatrixAt(i, base);
    // legs
    const swing = knocked ? 0 : Math.sin(p.phase) * (p.speed > 3 ? 0.75 : 0.42);
    const swing2 = knocked ? 0 : -swing;
    const legHipY = knocked ? y + 0.2 : y + 0.88;
    for (const side of [-1, 1]) {
      const local = new THREE.Vector3(side * 0.09, 0, 0).applyQuaternion(q);
      const lq = q.clone().multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), side === -1 ? swing : swing2));
      const off = new THREE.Vector3(0, -0.42, 0).applyQuaternion(lq);
      base.compose(new THREE.Vector3(p.x + local.x + off.x, legHipY + off.y, p.z + local.z + off.z), lq, new THREE.Vector3(sc, sc * 1.5, sc));
      (side === -1 ? this.pLegL : this.pLegR).setMatrixAt(i, base);
    }
    // arms
    for (const side of [-1, 1]) {
      const local = new THREE.Vector3(side * 0.22, 0, 0).applyQuaternion(q);
      const aq = q.clone().multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), side === -1 ? -swing : -swing2));
      const off = new THREE.Vector3(0, -0.18, 0).applyQuaternion(aq);
      base.compose(new THREE.Vector3(p.x + local.x + off.x, torsoY + 0.2 + off.y, p.z + local.z + off.z), aq, new THREE.Vector3(sc, sc, sc));
      (side === -1 ? this.pArmL : this.pArmR).setMatrixAt(i, base);
    }
  }

  update(dt, playerPos, playerCar, night, playerCarPhysics) {
    this.updateCars(dt, playerPos, playerCarPhysics, night);
    this.updatePeds(dt, playerPos, playerCarPhysics, night);
  }
}
