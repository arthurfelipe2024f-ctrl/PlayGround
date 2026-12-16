import * as THREE from 'three';
import { clamp, rand } from '../core/utils.js';

/**
 * Small pooled particle / tracer / explosion system.
 * Everything uses the already generated glow texture from the world,
 * so no extra assets are required.
 */
export class Effects {
  constructor(scene, world) {
    this.scene = scene;
    this.world = world;
    this.map = world?.tex?.glow || null;
    this.parts = [];
    this.pool = [];
    this.tracers = [];
    this.lights = [];
    for (let i = 0; i < 160; i++) {
      const mat = new THREE.SpriteMaterial({
        map: this.map, transparent: true, depthWrite: false,
        blending: THREE.AdditiveBlending, opacity: 0,
      });
      const s = new THREE.Sprite(mat);
      s.visible = false;
      s.frustumCulled = false;
      this.scene.add(s);
      this.pool.push(s);
    }
    for (let i = 0; i < 20; i++) {
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(6), 3));
      const mat = new THREE.LineBasicMaterial({ transparent: true, opacity: 0, depthWrite: false });
      const line = new THREE.Line(geo, mat);
      line.frustumCulled = false;
      line.visible = false;
      this.scene.add(line);
      this.tracers.push({ line, life: 0, max: .09 });
    }
  }

  _get() {
    const s = this.pool.pop();
    if (!s) return null;
    s.visible = true;
    return s;
  }

  _release(p) {
    p.sprite.visible = false;
    p.sprite.material.opacity = 0;
    this.pool.push(p.sprite);
  }

  /**
   * @param {THREE.Vector3} pos
   * @param {object} o count, color, size, speed, gravity, life, spread, up
   */
  spawn(pos, o = {}) {
    const count = o.count ?? 8;
    for (let i = 0; i < count; i++) {
      const sprite = this._get();
      if (!sprite) return;
      const color = o.color ?? 0xffffff;
      sprite.material.color.setHex(color);
      sprite.material.blending = o.normal ? THREE.NormalBlending : THREE.AdditiveBlending;
      const size = (o.size ?? .3) * rand(.65, 1.35);
      sprite.scale.set(size, size, 1);
      sprite.position.copy(pos);
      if (o.spread) {
        sprite.position.x += rand(-o.spread, o.spread);
        sprite.position.y += rand(-o.spread * .4, o.spread * .8);
        sprite.position.z += rand(-o.spread, o.spread);
      }
      const speed = o.speed ?? 2;
      const ang = rand(0, Math.PI * 2);
      const up = (o.up ?? .5) * speed;
      const vel = new THREE.Vector3(
        Math.cos(ang) * rand(.2, 1) * speed,
        up + rand(0, .5) * speed,
        Math.sin(ang) * rand(.2, 1) * speed
      );
      this.parts.push({
        sprite, vel,
        life: (o.life ?? .6) * rand(.7, 1.2),
        max: o.life ?? .6,
        gravity: o.gravity ?? 0,
        baseOpacity: o.opacity ?? .85,
        shrink: o.shrink === false ? false : true,
        baseSize: size,
      });
    }
  }

  spawnBlood(pos) {
    this.spawn(pos.clone().setY(pos.y + 1.15), {
      count: 10, color: 0xb0141e, size: .24, speed: 2.4,
      gravity: 9, life: .65, normal: true, spread: .18, opacity: .9,
    });
  }

  spawnSparks(pos, color = 0xffcf5c) {
    this.spawn(pos, { count: 5, color, size: .16, speed: 5, gravity: 6, life: .22, spread: .1 });
  }

  spawnWaterSpray(pos, vel) {
    const p = pos.clone();
    if (vel) p.addScaledVector(vel, -.04);
    this.spawn(p, { count: 6, color: 0xcfeff5, size: .5, speed: 2.2, gravity: 5, life: .7, opacity: .55, normal: true });
  }

  spawnDust(pos, amt = 1) {
    this.spawn(pos, { count: 6 * amt, color: 0xb8a582, size: .7, speed: 1.8, gravity: -1, life: 1.1, opacity: .32, normal: true });
  }

  spawnTracer(a, b, color = 0xffe6a0) {
    const t = this.tracers.find((x) => x.life <= 0) || this.tracers[0];
    const arr = t.line.geometry.attributes.position.array;
    arr[0] = a.x; arr[1] = a.y; arr[2] = a.z;
    arr[3] = b.x; arr[4] = b.y; arr[5] = b.z;
    t.line.geometry.attributes.position.needsUpdate = true;
    t.line.material.color.setHex(color);
    t.line.material.opacity = .9;
    t.line.visible = true;
    t.life = .09; t.max = .09;
  }

  explosion(pos) {
    this.spawn(pos, { count: 26, color: 0xff8a2a, size: 1.5, speed: 7, gravity: 3, life: .8, opacity: .9, spread: .7 });
    this.spawn(pos, { count: 18, color: 0xffd45a, size: 1.0, speed: 5, gravity: 2, life: .55, opacity: .9, spread: .5 });
    this.spawn(pos.clone().setY(pos.y + 1), { count: 18, color: 0x2a2a2a, size: 2.2, speed: 3, gravity: -1.2, life: 1.8, opacity: .5, normal: true, spread: 1 });
    const light = new THREE.PointLight(0xffa040, 8, 45, 2);
    light.position.copy(pos).setY(pos.y + 2);
    this.scene.add(light);
    this.lights.push({ light, life: .5, max: .5 });
  }

  update(dt) {
    for (let i = this.parts.length - 1; i >= 0; i--) {
      const p = this.parts[i];
      p.life -= dt;
      if (p.life <= 0) {
        this._release(p);
        this.parts.splice(i, 1);
        continue;
      }
      p.vel.y -= p.gravity * dt;
      p.sprite.position.addScaledVector(p.vel, dt);
      const n = clamp(p.life / p.max, 0, 1);
      p.sprite.material.opacity = n * p.baseOpacity;
      if (p.shrink) {
        const s = p.baseSize * (.45 + n * .8);
        p.sprite.scale.set(s, s, 1);
      }
    }
    for (const t of this.tracers) {
      if (t.life <= 0) continue;
      t.life -= dt;
      t.line.material.opacity = clamp(t.life / t.max, 0, 1) * .9;
      if (t.life <= 0) t.line.visible = false;
    }
    for (let i = this.lights.length - 1; i >= 0; i--) {
      const l = this.lights[i];
      l.life -= dt;
      l.light.intensity = clamp(l.life / l.max, 0, 1) * 9;
      if (l.life <= 0) {
        this.scene.remove(l.light);
        l.light.dispose?.();
        this.lights.splice(i, 1);
      }
    }
  }
}
