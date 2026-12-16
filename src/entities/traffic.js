import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { clamp, damp, TAU, rand, randInt, pick } from '../core/utils.js';

const COLORS = [0xf0ede4, 0x1c1e22, 0xc73a3a, 0x2a8a9a, 0xe0b23a, 0xb8bcc2, 0xd97a9a, 0x2f4a8a, 0x3f7a4a, 0xe8e4d8];

function carGeo(type) {
  const body = [], details = [];
  if (type === 'sedan') {
    const lower = new THREE.BoxGeometry(1.85, .55, 4.2); lower.translate(0, .55, 0); body.push(lower);
    const hood = new THREE.BoxGeometry(1.75, .28, 1.1); hood.translate(0, .82, 1.45); body.push(hood);
    const cabin = new THREE.BoxGeometry(1.6, .58, 1.9); cabin.translate(0, 1.02, -.15); body.push(cabin);
    const win = new THREE.BoxGeometry(1.62, .4, 1.7); win.translate(0, 1.06, -.15); details.push(win);
    const roof = new THREE.BoxGeometry(1.55, .1, 1.6); roof.translate(0, 1.3, -.15); body.push(roof);
    for (const [x, z] of [[-.8, 1.3], [.8, 1.3], [-.8, -1.3], [.8, -1.3]]) {
      const w = new THREE.CylinderGeometry(.34, .34, .22, 8); w.rotateZ(Math.PI / 2); w.translate(x, .34, z); details.push(w);
    }
    const hl = new THREE.BoxGeometry(.36, .14, .06); hl.translate(-.6, .62, 2.1); details.push(hl);
    const hl2 = hl.clone(); hl2.translate(1.2, 0, 0); details.push(hl2);
  } else if (type === 'suv') {
    const lower = new THREE.BoxGeometry(2.0, .85, 4.7); lower.translate(0, .72, 0); body.push(lower);
    const cabin = new THREE.BoxGeometry(1.9, .85, 2.9); cabin.translate(0, 1.45, -.2); body.push(cabin);
    const win = new THREE.BoxGeometry(1.92, .55, 2.7); win.translate(0, 1.5, -.2); details.push(win);
    const roof = new THREE.BoxGeometry(1.86, .12, 2.8); roof.translate(0, 1.9, -.2); body.push(roof);
    for (const [x, z] of [[-.9, 1.5], [.9, 1.5], [-.9, -1.5], [.9, -1.5]]) {
      const w = new THREE.CylinderGeometry(.42, .42, .26, 8); w.rotateZ(Math.PI / 2); w.translate(x, .42, z); details.push(w);
    }
    const hl = new THREE.BoxGeometry(.4, .16, .06); hl.translate(-.65, .8, 2.35); details.push(hl);
    const hl2 = hl.clone(); hl2.translate(1.3, 0, 0); details.push(hl2);
  } else {
    // van / truck
    const lower = new THREE.BoxGeometry(2.1, 1.6, 5.2); lower.translate(0, 1.0, 0); body.push(lower);
    const win = new THREE.BoxGeometry(2.12, .55, 1.0); win.translate(0, 1.45, 1.9); details.push(win);
    for (const [x, z] of [[-.95, 1.7], [.95, 1.7], [-.95, -1.7], [.95, -1.7]]) {
      const w = new THREE.CylinderGeometry(.4, .4, .26, 8); w.rotateZ(Math.PI / 2); w.translate(x, .4, z); details.push(w);
    }
    const hl = new THREE.BoxGeometry(.4, .16, .06); hl.translate(-.7, .7, 2.6); details.push(hl);
    const hl2 = hl.clone(); hl2.translate(1.4, 0, 0); details.push(hl2);
  }
  return { body: mergeGeometries(body, false), details: mergeGeometries(details, false) };
}

export class Traffic {
  constructor(scene, world, count = 34) {
    this.scene = scene;
    this.world = world;
    this.count = count;
    this.cars = [];
    this.types = ['sedan', 'suv', 'van'];
    this.geos = {};
    this.bodyMat = new THREE.MeshStandardMaterial({ roughness: .42, metalness: .45 });
    this.detailMat = new THREE.MeshStandardMaterial({ color: 0x1a1e24, roughness: .35, metalness: .55 });
    this.headlightMat = new THREE.MeshStandardMaterial({ color: 0xfff0c0, emissive: 0xffe0a0, emissiveIntensity: .8 });
    this.dummy = new THREE.Object3D();
    this.build();
  }

  build() {
    const maxSlots = 74;
    for (const t of this.types) {
      const g = carGeo(t);
      this.geos[t] = g;
      const body = new THREE.InstancedMesh(g.body, this.bodyMat, maxSlots);
      body.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      body.castShadow = true; body.receiveShadow = false;
      body.frustumCulled = false;
      this.scene.add(body);
      const det = new THREE.InstancedMesh(g.details, this.detailMat, maxSlots);
      det.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      det.frustumCulled = false;
      this.scene.add(det);
      this[t] = { body, det };
      // initialize hidden
      for (let i = 0; i < maxSlots; i++) {
        this.dummy.position.set(0, -1000, 0); this.dummy.scale.setScalar(.001); this.dummy.updateMatrix();
        body.setMatrixAt(i, this.dummy.matrix); det.setMatrixAt(i, this.dummy.matrix);
      }
    }
  }

  spawnNear(playerPos, existing = null) {
    const car = existing || {};
    // pick a random road point within 70..260 of player
    let best = null;
    for (let tries = 0; tries < 12; tries++) {
      const pose = this.world.randomRoadPose();
      const d = Math.hypot(pose.x - playerPos.x, pose.z - playerPos.z);
      if (d < 70 || d > 280) continue;
      best = pose;
      break;
    }
    if (!best) best = this.world.randomRoadPose();
    car.type = pick(this.types);
    car.color = new THREE.Color(pick(COLORS));
    car.speed = rand(7, 13);
    car.position = new THREE.Vector3(best.x, 0.12, best.z);
    // choose nearest node and next along heading
    const n = this.world.nearestNode(best.x, best.z);
    let next = null;
    const dir = new THREE.Vector3(Math.sin(best.heading), 0, Math.cos(best.heading));
    let bd = -2;
    for (const m of n.edges) {
      const v = new THREE.Vector3(m.x - n.x, 0, m.z - n.z).normalize();
      const dot = v.dot(dir);
      if (dot > bd) { bd = dot; next = m; }
    }
    car.node = n;
    car.target = next || n.edges[0];
    car.heading = best.heading;
    car.honk = 0;
    car.stuck = 0;
    car.slot = existing?.slot ?? this._freeSlot(car.type);
    if (car.slot < 0) car.slot = 0;
    car.active = true;
    return car;
  }

  _freeSlot(type) {
    const used = new Set(this.cars.filter((c) => c.type === type).map((c) => c.slot));
    for (let i = 0; i < this.count + 4; i++) if (!used.has(i)) return i;
    return -1;
  }

  setCount(n) {
    this.count = clamp(n, 4, 70);
    this.cars.length = 0;
    for (const t of this.types) {
      for (const mesh of [this[t].body, this[t].det]) {
        mesh.count = this.count + 4;
      }
    }
  }

  update(dt, game) {
    const playerPos = game.player.position;
    // maintain population
    while (this.cars.length < this.count) {
      this.cars.push(this.spawnNear(playerPos));
    }
    while (this.cars.length > this.count) {
      const c = this.cars.pop();
      this._hide(c);
    }
    const playerVeh = game.player.vehicle;
    for (const car of this.cars) {
      if (!car.active) continue;
      const dPlayer = Math.hypot(car.position.x - playerPos.x, car.position.z - playerPos.z);
      if (dPlayer > 340) {
        Object.assign(car, this.spawnNear(playerPos, car));
        continue;
      }
      // drive toward target with lane offset
      const tx = car.target.x, tz = car.target.z;
      const dx = tx - car.position.x, dz = tz - car.position.z;
      const dist = Math.hypot(dx, dz);
      const targetHeading = Math.atan2(dx, dz);
      let diff = (targetHeading - car.heading + Math.PI) % TAU - Math.PI;
      if (diff < -Math.PI) diff += TAU;
      car.heading += clamp(diff, -1, 1) * dt * 2.2;
      car.heading = (car.heading + TAU) % TAU;
      // slow near intersections / turns
      let targetSpeed = car.speed;
      if (dist < 18) targetSpeed *= .55;
      // brake for player on foot / vehicle ahead
      const fwd = new THREE.Vector3(Math.sin(car.heading), 0, Math.cos(car.heading));
      let blocked = false;
      if (playerVeh && playerVeh.position.distanceTo(car.position) < 13) {
        const to = playerVeh.position.clone().sub(car.position);
        if (to.dot(fwd) > 4) blocked = true;
      }
      if (game.player.mode === 'foot') {
        const to = new THREE.Vector3(playerPos.x - car.position.x, 0, playerPos.z - car.position.z);
        if (to.length() < 9 && to.dot(fwd) > 3) blocked = true;
      }
      // pedestrians ahead
      for (const ped of game.pedestrians.list) {
        if (ped.down) continue;
        const dx2 = ped.position.x - car.position.x, dz2 = ped.position.z - car.position.z;
        const dd = Math.hypot(dx2, dz2);
        if (dd < 10 && (dx2 * fwd.x + dz2 * fwd.z) > 4) { blocked = true; break; }
      }
      car.stuck = blocked ? car.stuck + dt : 0;
      if (car.stuck > 2.4 && Math.random() < dt * 1.5) {
        game.audio.playHorn();
        car.stuck = 0;
      }
      const speedTarget = blocked ? 0 : targetSpeed;
      car.currentSpeed = damp(car.currentSpeed ?? car.speed, speedTarget, 2.5, dt);
      car.position.x += Math.sin(car.heading) * car.currentSpeed * dt;
      car.position.z += Math.cos(car.heading) * car.currentSpeed * dt;
      // lane offset toward right side of travel
      const right = new THREE.Vector3(Math.cos(car.heading), 0, -Math.sin(car.heading));
      const laneX = car.position.x + right.x * 3.2;
      const laneZ = car.position.z + right.z * 3.2;
      car.renderX = laneX; car.renderZ = laneZ;
      // node reached
      if (dist < 7) {
        const prev = car.node;
        car.node = car.target;
        const options = car.node.edges.filter((n) => n !== prev);
        car.target = options.length ? pick(options) : (car.node.edges[0] || car.node);
        if (Math.random() < .18) car.speed = rand(6, 15);
      }
      // collision with player vehicle (simple push + damage)
      if (playerVeh && dPlayer < (car.type === 'van' ? 3.6 : 3.1)) {
        const push = new THREE.Vector3(car.position.x - playerVeh.position.x, 0, car.position.z - playerVeh.position.z).normalize();
        car.position.addScaledVector(push, 1.2);
        if (!car.bumped) {
          car.bumped = true;
          game.onTrafficBump(car, playerVeh);
          setTimeout(() => { car.bumped = false; }, 1000);
        }
      }
      this._write(car);
    }
    for (const t of this.types) {
      this[t].body.instanceMatrix.needsUpdate = true;
      this[t].det.instanceMatrix.needsUpdate = true;
      this[t].body.instanceColor.needsUpdate = true;
    }
  }

  _write(car) {
    const inst = this[car.type];
    if (!inst) return;
    this.dummy.position.set(car.renderX ?? car.position.x, .12, car.renderZ ?? car.position.z);
    this.dummy.rotation.set(0, car.heading, 0);
    this.dummy.scale.setScalar(1);
    this.dummy.updateMatrix();
    inst.body.setMatrixAt(car.slot, this.dummy.matrix);
    inst.det.setMatrixAt(car.slot, this.dummy.matrix);
    inst.body.setColorAt(car.slot, car.color);
  }

  _hide(car) {
    const inst = this[car.type];
    if (!inst) return;
    this.dummy.position.set(0, -1000, 0);
    this.dummy.scale.setScalar(.001);
    this.dummy.updateMatrix();
    inst.body.setMatrixAt(car.slot, this.dummy.matrix);
    inst.det.setMatrixAt(car.slot, this.dummy.matrix);
    car.active = false;
  }

  remove(car) {
    this._hide(car);
    const i = this.cars.indexOf(car);
    if (i >= 0) this.cars.splice(i, 1);
  }

  nearestCar(pos, radius = 6) {
    let best = null, bd = radius;
    for (const c of this.cars) {
      if (!c.active) continue;
      const d = Math.hypot(c.position.x - pos.x, c.position.z - pos.z);
      if (d < bd) { bd = d; best = c; }
    }
    return best;
  }

  carsNear(pos, radius) {
    const out = [];
    for (const c of this.cars) {
      if (!c.active) continue;
      if (Math.hypot(c.position.x - pos.x, c.position.z - pos.z) < radius) out.push(c);
    }
    return out;
  }
}
