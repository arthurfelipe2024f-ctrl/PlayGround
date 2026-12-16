import * as THREE from 'three';
import { clamp, damp, rand, pick, TAU } from '../core/utils.js';

function makeThugMesh(color = 0x8a2a3a) {
  const g = new THREE.Group();
  const skin = new THREE.MeshStandardMaterial({ color: 0x9a6440, roughness: .75 });
  const shirt = new THREE.MeshStandardMaterial({ color, roughness: .85 });
  const pants = new THREE.MeshStandardMaterial({ color: 0x1a1c22, roughness: .9 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x101216, roughness: .6 });
  const torso = new THREE.Mesh(new THREE.BoxGeometry(.5, .64, .28), shirt); torso.position.y = 1.22; torso.castShadow = true; g.add(torso);
  const head = new THREE.Mesh(new THREE.SphereGeometry(.17, 8, 6), skin); head.position.y = 1.68; g.add(head);
  const bandana = new THREE.Mesh(new THREE.BoxGeometry(.36, .09, .36), dark); bandana.position.y = 1.72; g.add(bandana);
  const armL = new THREE.Group(); armL.position.set(-.32, 1.44, 0);
  const aL = new THREE.Mesh(new THREE.BoxGeometry(.12, .5, .13), shirt); aL.position.y = -.25; armL.add(aL); g.add(armL);
  const armR = new THREE.Group(); armR.position.set(.32, 1.44, 0);
  const aR = new THREE.Mesh(new THREE.BoxGeometry(.12, .5, .13), shirt); aR.position.y = -.25; armR.add(aR);
  const gun = new THREE.Mesh(new THREE.BoxGeometry(.07, .1, .32), dark); gun.position.set(0, -.52, .14); armR.add(gun); g.add(armR);
  const legL = new THREE.Group(); legL.position.set(-.14, .84, 0);
  const lL = new THREE.Mesh(new THREE.BoxGeometry(.15, .78, .18), pants); lL.position.y = -.39; legL.add(lL); g.add(legL);
  const legR = new THREE.Group(); legR.position.set(.14, .84, 0);
  const lR = new THREE.Mesh(new THREE.BoxGeometry(.15, .78, .18), pants); lR.position.y = -.39; legR.add(lR); g.add(legR);
  g.userData = { armL, armR, legL, legR };
  g.visible = false;
  return g;
}

export class Enemies {
  constructor(scene, world, game) {
    this.scene = scene;
    this.world = world;
    this.game = game;
    this.list = [];
    this.pool = [];
    for (let i = 0; i < 8; i++) {
      const m = makeThugMesh();
      this.scene.add(m);
      this.pool.push(m);
    }
  }

  spawn(x, z, opts = {}) {
    const mesh = this.pool.find((m) => !m.userData.used);
    if (!mesh) return null;
    mesh.userData.used = true;
    mesh.visible = true;
    mesh.rotation.set(0, 0, 0);
    const e = {
      mesh,
      position: new THREE.Vector3(x, .12, z),
      heading: rand(0, TAU),
      health: opts.health ?? 90,
      maxHealth: opts.health ?? 90,
      phase: rand(0, TAU),
      fireCd: rand(.8, 2),
      down: false,
      downTime: 0,
      removed: false,
      mission: opts.mission || null,
      speed: opts.speed ?? 3.2,
      range: opts.range ?? 26,
      accuracy: opts.accuracy ?? .5,
      name: opts.name || 'Capanga',
    };
    mesh.position.copy(e.position);
    this.list.push(e);
    return e;
  }

  clear() {
    for (const e of this.list) this._release(e);
    this.list = [];
  }

  _release(e) {
    e.removed = true;
    e.mesh.visible = false;
    e.mesh.userData.used = false;
  }

  update(dt) {
    const game = this.game;
    const player = game.player;
    const ppos = player.position;
    for (const e of this.list) {
      if (e.removed) continue;
      if (e.down) {
        e.downTime += dt;
        e.mesh.rotation.x = damp(e.mesh.rotation.x, Math.PI / 2, 6, dt);
        if (e.health > 0 && e.downTime > 7) { e.down = false; e.downTime = 0; e.health = e.maxHealth * .6; e.mesh.rotation.x = 0; }
        if (e.health <= 0 && e.downTime > 12) { this._release(e); }
        continue;
      }
      const dx = ppos.x - e.position.x, dz = ppos.z - e.position.z;
      const dist = Math.hypot(dx, dz);
      const desired = Math.atan2(dx, dz);
      e.heading = this._dampAngle(e.heading, desired, 7, dt);
      let moving = false;
      if (dist > 10 && dist < 60) {
        e.position.x += Math.sin(e.heading) * e.speed * dt;
        e.position.z += Math.cos(e.heading) * e.speed * dt;
        e.phase += dt * 8;
        moving = true;
      } else {
        e.phase += dt * 1.5;
      }
      const near = this.world.collidersNear(e.position.x, e.position.z, .5);
      for (const b of near) {
        if (e.position.x > b.minX - .3 && e.position.x < b.maxX + .3 && e.position.z > b.minZ - .3 && e.position.z < b.maxZ + .3) {
          e.position.x -= Math.sin(e.heading) * .4;
          e.position.z -= Math.cos(e.heading) * .4;
        }
      }
      e.fireCd -= dt;
      if (dist < e.range && e.fireCd <= 0 && !player.dead) {
        e.fireCd = rand(1.0, 2.1);
        const origin = new THREE.Vector3(e.position.x, 1.5, e.position.z);
        const dir = new THREE.Vector3(ppos.x - e.position.x, ppos.y + 1.1 - 1.5, ppos.z - e.position.z).normalize();
        game.spawnTracer(origin, origin.clone().addScaledVector(dir, 22), 0xff8a4a);
        game.audio.playGunshot('pistol');
        if (Math.random() < e.accuracy) {
          if (player.mode === 'vehicle' && player.vehicle) player.vehicle.applyDamage(rand(8, 18), game);
          else player.takeDamage(rand(5, 12), game);
        }
      }
      e.mesh.position.copy(e.position);
      e.mesh.rotation.y = e.heading;
      const swing = moving ? Math.sin(e.phase) * .6 : 0;
      e.mesh.userData.legL.rotation.x = swing;
      e.mesh.userData.legR.rotation.x = -swing;
      e.mesh.userData.armL.rotation.x = -swing * .7;
      if (dist < 30) e.mesh.userData.armR.rotation.x = damp(e.mesh.userData.armR.rotation.x, -1.5, 10, dt);
    }
    this.list = this.list.filter((e) => !e.removed);
  }

  _dampAngle(a, b, lambda, dt) {
    let d = (b - a + Math.PI) % TAU - Math.PI;
    if (d < -Math.PI) d += TAU;
    return a + d * (1 - Math.exp(-lambda * dt));
  }

  hitScan(origin, dir, maxDist = 80) {
    let best = null, bd = maxDist;
    for (const e of this.list) {
      if (e.down || e.removed) continue;
      const c = e.position.clone().setY(1.1);
      const oc = c.clone().sub(origin);
      const t = oc.dot(dir);
      if (t < 0 || t > bd) continue;
      const d2 = oc.lengthSq() - t * t;
      if (d2 < .55 * .55) { bd = t; best = e; }
    }
    return best ? { enemy: best, dist: bd } : null;
  }

  damage(e, dmg, game) {
    if (e.down) return;
    e.health -= dmg;
    game.spawnBlood(e.position);
    if (e.health <= 0) {
      e.down = true;
      e.downTime = 0;
      e.mesh.rotation.x = 0;
      game.onEnemyKilled(e);
    }
  }

  aliveCount() { return this.list.filter((e) => !e.removed && !e.down).length; }

  nearest(pos, radius = 40) {
    let best = null, bd = radius;
    for (const e of this.list) {
      if (e.removed || e.down) continue;
      const d = Math.hypot(e.position.x - pos.x, e.position.z - pos.z);
      if (d < bd) { bd = d; best = e; }
    }
    return best;
  }
}
