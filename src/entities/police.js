import * as THREE from 'three';
import { clamp, damp, TAU, rand, pick } from '../core/utils.js';
import { Vehicle } from './vehicles.js';

const COP_SHIRT = 0x2a4a7a;
const COP_PANTS = 0x1b2233;

function makeCopMesh() {
  const g = new THREE.Group();
  const skin = new THREE.MeshStandardMaterial({ color: 0xc98d62, roughness: .7 });
  const shirt = new THREE.MeshStandardMaterial({ color: COP_SHIRT, roughness: .8 });
  const pants = new THREE.MeshStandardMaterial({ color: COP_PANTS, roughness: .9 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x14161a, roughness: .6 });
  const torso = new THREE.Mesh(new THREE.BoxGeometry(.46, .62, .26), shirt); torso.position.y = 1.22; torso.castShadow = true; g.add(torso);
  const vest = new THREE.Mesh(new THREE.BoxGeometry(.48, .3, .28), dark); vest.position.y = 1.28; g.add(vest);
  const head = new THREE.Mesh(new THREE.SphereGeometry(.17, 8, 6), skin); head.position.y = 1.68; head.castShadow = true; g.add(head);
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(.2, .2, .09, 8), dark); cap.position.y = 1.84; g.add(cap);
  const brim = new THREE.Mesh(new THREE.BoxGeometry(.26, .03, .18), dark); brim.position.set(0, 1.81, .17); g.add(brim);
  const armL = new THREE.Group(); armL.position.set(-.3, 1.44, 0);
  const armLm = new THREE.Mesh(new THREE.BoxGeometry(.12, .5, .13), shirt); armLm.position.y = -.25; armL.add(armLm); g.add(armL);
  const armR = new THREE.Group(); armR.position.set(.3, 1.44, 0);
  const armRm = new THREE.Mesh(new THREE.BoxGeometry(.12, .5, .13), shirt); armRm.position.y = -.25; armR.add(armRm); g.add(armR);
  const gun = new THREE.Mesh(new THREE.BoxGeometry(.07, .1, .3), dark); gun.position.set(0, -.52, .12); armR.add(gun);
  const legL = new THREE.Group(); legL.position.set(-.13, .84, 0);
  const legLm = new THREE.Mesh(new THREE.BoxGeometry(.15, .78, .18), pants); legLm.position.y = -.39; legL.add(legLm); g.add(legL);
  const legR = new THREE.Group(); legR.position.set(.13, .84, 0);
  const legRm = new THREE.Mesh(new THREE.BoxGeometry(.15, .78, .18), pants); legRm.position.y = -.39; legR.add(legRm); g.add(legR);
  g.userData = { armL, armR, legL, legR };
  g.visible = false;
  return g;
}

export class Police {
  constructor(scene, world, game) {
    this.scene = scene;
    this.world = world;
    this.game = game;
    this.cars = [];
    this.officers = [];
    this.bustTimer = 0;
    this.busting = false;
    this.sirenOn = false;
    this.copPool = [];
    for (let i = 0; i < 8; i++) {
      const m = makeCopMesh();
      this.scene.add(m);
      this.copPool.push(m);
    }
    this.deployCd = 0;
  }

  wantedLevel() { return this.game.state.wanted; }

  update(dt) {
    const game = this.game;
    const wanted = this.wantedLevel();
    const player = game.player;
    const ppos = player.position;
    this.deployCd = Math.max(0, this.deployCd - dt);

    if (wanted === 0) {
      this.bustTimer = 0;
      this.busting = false;
      for (const car of this.cars) {
        car.leaveTimer = (car.leaveTimer || 0) + dt;
        if (car.leaveTimer > 12) this.removeCar(car);
      }
      this.cars = this.cars.filter((c) => !c.removed);
      for (const off of this.officers) {
        off.leaveTimer = (off.leaveTimer || 0) + dt;
        if (off.leaveTimer > 10) this.removeOfficer(off);
      }
      this.officers = this.officers.filter((o) => !o.removed);
      this._updateOfficers(dt);
      this._updateSiren();
      return;
    }

    // maintain police cars
    const targetCars = clamp(wanted, 1, 4);
    const activeCars = this.cars.filter((c) => !c.removed && !c.wrecked).length;
    if (activeCars < targetCars && this.cars.length < 6) {
      this.spawnCar();
    }
    const targetCops = clamp(wanted + 1, 1, 6);
    const activeCops = this.officers.filter((o) => !o.removed && !o.down).length;
    if (activeCops < targetCops && this.deployCd <= 0) {
      this.spawnOfficerNear();
      this.deployCd = .8;
    }

    for (const car of this.cars) {
      if (car.removed) continue;
      this._updateCar(dt, car);
    }
    this._updateOfficers(dt);

    // busting
    if (player.mode === 'foot' && wanted <= 2) {
      let near = false;
      for (const off of this.officers) {
        if (off.removed || off.down) continue;
        if (Math.hypot(off.position.x - ppos.x, off.position.z - ppos.z) < 9) near = true;
      }
      const speed = Math.hypot(player.velocity.x, player.velocity.z);
      if (near && speed < 1.4) {
        this.bustTimer += dt;
        if (!this.busting && this.bustTimer > 1.2) {
          this.busting = true;
          game.ui.bigHint('A POLÍCIA ESTÁ TE CERCANDO', 'Pare de correr ou fuja!', 2.4);
          game.audio.playAlert();
        }
        if (this.bustTimer > 4.2) {
          this.bustTimer = 0; this.busting = false;
          game.onBusted();
        }
      } else {
        this.bustTimer = Math.max(0, this.bustTimer - dt * 2);
        this.busting = false;
      }
    } else {
      this.bustTimer = 0; this.busting = false;
    }
    this._updateSiren();
  }

  spawnCar() {
    const player = this.game.player.position;
    let best = null;
    for (let tries = 0; tries < 20; tries++) {
      const pose = this.world.randomRoadPose();
      const d = Math.hypot(pose.x - player.x, pose.z - player.z);
      if (d < 90 || d > 220) continue;
      best = pose; break;
    }
    if (!best) best = this.world.randomRoadPose();
    const car = new Vehicle(this.scene, this.world, 'sedan', pick([0xf0ede4, 0x14171c]), { police: true });
    car.place(best.x, best.z, best.heading);
    car.policeCar = true;
    car.leaveTimer = 0;
    car.ai = { throttle: 0, steer: 0, brake: 0 };
    car.deployed = false;
    car.speed = 0;
    this.cars.push(car);
    this.game.audio.playSirenBlip();
    return car;
  }

  spawnOfficerNear() {
    const player = this.game.player.position;
    let pos = null;
    // deploy from a nearby police car first
    for (const car of this.cars) {
      if (car.removed || car.wrecked) continue;
      const d = Math.hypot(car.position.x - player.x, car.position.z - player.z);
      if (d < 40 && !car.deployed) {
        pos = car.exitPosition(); car.deployed = true; break;
      }
    }
    if (!pos) {
      for (let tries = 0; tries < 15; tries++) {
        const angle = Math.random() * TAU;
        const r = 45 + Math.random() * 40;
        const x = player.x + Math.cos(angle) * r, z = player.z + Math.sin(angle) * r;
        if (this.world.isWater(x, z)) continue;
        if (this.world.collidersNear(x, z, 1).length) continue;
        pos = new THREE.Vector3(x, .12, z); break;
      }
    }
    if (!pos) return;
    const mesh = this.copPool.find((m) => !m.userData.used);
    if (!mesh) return;
    mesh.userData.used = true;
    mesh.visible = true;
    mesh.position.set(pos.x, .12, pos.z);
    const officer = {
      mesh, position: new THREE.Vector3(pos.x, .12, pos.z), heading: 0, phase: 0,
      health: 100, down: false, downTime: 0, fireCd: rand(.5, 1.5), removed: false,
      speed: 0, leaveTimer: 0, target: null,
    };
    this.officers.push(officer);
  }

  removeCar(car) {
    car.removed = true;
    car.destroy();
  }
  removeOfficer(o) {
    o.removed = true;
    o.mesh.visible = false;
    o.mesh.userData.used = false;
  }

  _updateCar(dt, car) {
    const game = this.game;
    const player = game.player;
    const target = player.mode === 'vehicle' && player.vehicle ? player.vehicle.position : player.position;
    const dx = target.x - car.position.x, dz = target.z - car.position.z;
    const dist = Math.hypot(dx, dz);
    const desired = Math.atan2(dx, dz);
    let diff = (desired - car.heading + Math.PI) % TAU - Math.PI;
    if (diff < -Math.PI) diff += TAU;
    const steer = clamp(diff * 2.2, -1, 1);
    let throttle = 1, brake = 0;
    if (dist < 14) { throttle = -.25; brake = 1; }
    else if (dist < 26) { throttle = .35; brake = .2; }
    if (Math.abs(diff) > .9 && car.speed > 16) { brake = .6; throttle = .2; }
    // stuck detection
    car.stuck = (car.stuck || 0);
    if (Math.abs(car.speed) < .8 && throttle > 0) car.stuck += dt;
    else car.stuck = Math.max(0, car.stuck - dt * 2);
    if (car.stuck > 2.2) { throttle = -1; brake = 0; car.stuck = 0; }
    const controls = { throttle, steer, brake, handbrake: false, ascend: 0 };
    car.update(dt, controls, game, false);
    // ram player damage
    if (player.vehicle && dist < 4) {
      if (!car.ramCd || car.ramCd <= 0) {
        car.ramCd = 1.2;
        game.onPoliceRam(car, player.vehicle);
      }
    }
    car.ramCd = Math.max(0, (car.ramCd || 0) - dt);
    if (car.health <= 0 && !car.wrecked) {
      car.wrecked = true;
      car.leaveTimer = 0;
    }
  }

  _updateOfficers(dt) {
    const game = this.game;
    const player = game.player;
    const ppos = player.position;
    for (const off of this.officers) {
      if (off.removed) continue;
      const mesh = off.mesh;
      if (off.down) {
        off.downTime += dt;
        mesh.rotation.x = damp(mesh.rotation.x, Math.PI / 2, 5, dt);
        if (off.health > 0 && off.downTime > 8) {
          off.down = false; off.downTime = 0; off.health = 60;
        }
        if (off.health <= 0 && off.downTime > 20) { this.removeOfficer(off); }
        continue;
      }
      const dx = ppos.x - off.position.x, dz = ppos.z - off.position.z;
      const dist = Math.hypot(dx, dz);
      const desired = Math.atan2(dx, dz);
      off.heading = this._dampAngle(off.heading, desired, 8, dt);
      let moving = false;
      if (dist > 9) {
        const sp = 4.2;
        off.position.x += Math.sin(off.heading) * sp * dt;
        off.position.z += Math.cos(off.heading) * sp * dt;
        off.phase += dt * 9;
        moving = true;
      } else {
        off.phase += dt * 1.5;
      }
      // building avoid
      const near = this.world.collidersNear(off.position.x, off.position.z, .5);
      for (const b of near) {
        const cx = clamp(off.position.x, b.minX, b.maxX), cz = clamp(off.position.z, b.minZ, b.maxZ);
        const ddx = off.position.x - cx, ddz = off.position.z - cz;
        if (ddx * ddx + ddz * ddz < .36) {
          off.position.x += (ddx || .1) * .3; off.position.z += (ddz || .1) * .3;
        }
      }
      // shoot
      off.fireCd -= dt;
      if (dist < 34 && off.fireCd <= 0 && !game.player.dead) {
        off.fireCd = rand(.9, 1.7);
        off.aimTime = .3;
        const origin = new THREE.Vector3(off.position.x, 1.5, off.position.z);
        const tdir = new THREE.Vector3(ppos.x - off.position.x, (ppos.y + 1.2) - 1.5, ppos.z - off.position.z).normalize();
        game.spawnTracer(origin, origin.clone().addScaledVector(tdir, 25), 0xffcf5c);
        game.audio.playGunshot('pistol');
        if (Math.random() < .55) {
          if (player.mode === 'vehicle' && player.vehicle) {
            player.vehicle.applyDamage(rand(10, 22), game);
            game.audio.playHit();
          } else {
            player.takeDamage(rand(5, 11), game);
          }
        }
      }
      // animate
      mesh.position.copy(off.position);
      mesh.rotation.y = off.heading;
      const swing = moving ? Math.sin(off.phase) * .6 : 0;
      mesh.userData.legL.rotation.x = swing;
      mesh.userData.legR.rotation.x = -swing;
      mesh.userData.armL.rotation.x = -swing * .7;
      if (dist < 30) {
        mesh.userData.armR.rotation.x = damp(mesh.userData.armR.rotation.x, -1.5, 10, dt);
      } else {
        mesh.userData.armR.rotation.x = swing * .7;
      }
    }
    this.officers = this.officers.filter((o) => !o.removed);
  }

  _dampAngle(a, b, lambda, dt) {
    let d = (b - a + Math.PI) % TAU - Math.PI;
    if (d < -Math.PI) d += TAU;
    return a + d * (1 - Math.exp(-lambda * dt));
  }

  _updateSiren() {
    let near = false;
    const p = this.game.player.position;
    for (const car of this.cars) {
      if (car.removed) continue;
      if (Math.hypot(car.position.x - p.x, car.position.z - p.z) < 120) near = true;
    }
    if (near !== this.sirenOn) {
      this.sirenOn = near;
      this.game.audio.setSiren(near);
    }
  }

  hitScan(origin, dir, maxDist) {
    let best = null, bd = maxDist;
    for (const off of this.officers) {
      if (off.removed || off.down) continue;
      const c = off.position.clone().setY(1.1);
      const oc = c.clone().sub(origin);
      const t = oc.dot(dir);
      if (t < 0 || t > bd) continue;
      const d2 = oc.lengthSq() - t * t;
      if (d2 < .5 * .5) { bd = t; best = off; }
    }
    return best ? { officer: best, dist: bd } : null;
  }

  damageOfficer(off, dmg, game) {
    if (off.down) return;
    off.health -= dmg;
    if (off.health <= 0) {
      off.down = true; off.downTime = 0;
      off.mesh.rotation.x = 0;
      game.spawnBlood(off.position);
      game.state.wanted = Math.min(5, game.state.wanted + 1);
      game.ui.notify('Policial abatido. O nível de procurado aumentou.', 'bad');
    }
  }

  hitByCar(pos, radius = 2.2) {
    for (const off of this.officers) {
      if (off.removed || off.down) continue;
      if (Math.hypot(off.position.x - pos.x, off.position.z - pos.z) < radius) {
        off.down = true; off.downTime = 0; off.health = 0;
        return true;
      }
    }
    return false;
  }

  clear() {
    for (const c of this.cars) this.removeCar(c);
    this.cars = [];
    for (const o of this.officers) this.removeOfficer(o);
    this.officers = [];
    this.sirenOn = false;
    this.game.audio.setSiren(false);
  }
}
