import * as THREE from 'three';
import { createBeamTexture, createGlowTexture, createSoftParticleTexture } from './art.js';

export function createObjectiveMarker() {
  const group = new THREE.Group();
  const beamMat = new THREE.MeshBasicMaterial({
    map: createBeamTexture(), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide, toneMapped: false, opacity: 0.7, color: 0xffd684,
  });
  const beamGeo = new THREE.PlaneGeometry(2.6, 20);
  for (let i = 0; i < 2; i++) {
    const m = new THREE.Mesh(beamGeo, beamMat);
    m.position.y = 9.8;
    m.rotation.y = i * Math.PI / 2;
    m.renderOrder = 12;
    group.add(m);
  }
  const ringMat = new THREE.MeshBasicMaterial({ color: 0xffd77e, transparent: true, opacity: 0.9, toneMapped: false, depthWrite: false });
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.15, 0.055, 8, 40), ringMat);
  ring.rotation.x = Math.PI / 2;
  ring.position.y = 0.22;
  group.add(ring);
  const ring2 = new THREE.Mesh(new THREE.TorusGeometry(0.72, 0.035, 8, 32), ringMat);
  ring2.rotation.x = Math.PI / 2;
  ring2.position.y = 0.24;
  group.add(ring2);
  const diamondMat = new THREE.MeshStandardMaterial({ color: 0xffcf6e, emissive: 0xffa62e, emissiveIntensity: 1.7, roughness: 0.25, metalness: 0.7, toneMapped: false });
  const diamond = new THREE.Mesh(new THREE.OctahedronGeometry(0.32, 0), diamondMat);
  diamond.scale.y = 1.55;
  diamond.position.y = 3.8;
  group.add(diamond);
  const glowTex = createGlowTexture('rgba(255,220,130,1)', 'rgba(255,160,40,0)');
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: 0xffd27a, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0.8, toneMapped: false }));
  glow.scale.set(2.5, 2.5, 1);
  glow.position.y = 3.8;
  group.add(glow);
  const light = new THREE.PointLight(0xffc36b, 6, 9, 2);
  light.position.y = 1.6;
  group.add(light);
  group.visible = false;
  const api = {
    group, ring, ring2, diamond, glow, light, beamMat, ringMat,
    setTarget(pos) { group.position.copy(pos); group.visible = true; },
    hide() { group.visible = false; },
    update(dt, t) {
      if (!group.visible) return;
      ring.rotation.z += dt * 0.8;
      ring2.rotation.z -= dt * 1.2;
      diamond.rotation.y += dt * 1.7;
      const bob = Math.sin(t * 2.4) * 0.18;
      diamond.position.y = 3.8 + bob;
      glow.position.y = 3.8 + bob;
      glow.material.opacity = 0.68 + Math.sin(t * 3.1) * 0.16;
      light.intensity = 5.2 + Math.sin(t * 5.2) * 1.2;
      const pulse = 1 + Math.sin(t * 2.2) * 0.06;
      ring.scale.setScalar(pulse);
    },
  };
  return api;
}

/* ------------------------------------------------------------------ */
/*  Bullet tracers                                                     */
/* ------------------------------------------------------------------ */

export function createTracerPool(scene, count = 14) {
  const pool = [];
  const geo = new THREE.CylinderGeometry(1, 1, 1, 5, 1, true);
  for (let i = 0; i < count; i++) {
    const mat = new THREE.MeshBasicMaterial({ color: 0xffe2a0, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.visible = false;
    mesh.frustumCulled = false;
    scene.add(mesh);
    pool.push({ mesh, mat, life: 0, maxLife: 0.09, active: false });
  }
  let idx = 0;
  const up = new THREE.Vector3(0, 1, 0);
  const dir = new THREE.Vector3();
  function spawn(a, b, { color = 0xffe2a0, width = 0.022, life = 0.085 } = {}) {
    const t = pool[idx++ % pool.length];
    dir.subVectors(b, a);
    const len = dir.length();
    if (len < 0.001) return;
    t.mesh.position.copy(a).addScaledVector(dir, 0.5);
    t.mesh.quaternion.setFromUnitVectors(up, dir.clone().normalize());
    t.mesh.scale.set(width, len, width);
    t.mesh.visible = true;
    t.mat.color.setHex(color);
    t.mat.opacity = 0.95;
    t.life = 0; t.maxLife = life; t.active = true;
  }
  function update(dt) {
    for (const t of pool) {
      if (!t.active) continue;
      t.life += dt;
      const k = 1 - t.life / t.maxLife;
      if (k <= 0) { t.active = false; t.mesh.visible = false; continue; }
      t.mat.opacity = k * 0.95;
      t.mesh.scale.x = t.mesh.scale.z = 0.022 * (0.5 + k * 0.5);
    }
  }
  return { spawn, update };
}

/* ------------------------------------------------------------------ */
/*  Particles (dust, sparks, smoke, blood-free impact puffs)           */
/* ------------------------------------------------------------------ */

export function createParticlePool(scene, count = 64, texture = null) {
  const tex = texture || createSoftParticleTexture(255, 255, 255, 1);
  const pool = [];
  for (let i = 0; i < count; i++) {
    const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, opacity: 0, toneMapped: false });
    const s = new THREE.Sprite(mat);
    s.visible = false;
    s.renderOrder = 8;
    scene.add(s);
    pool.push({ sprite: s, mat, vel: new THREE.Vector3(), life: 0, maxLife: 1, active: false, gravity: 0, size: 1, drag: 1, fadeIn: 0 });
  }
  let idx = 0;
  function spawn(pos, opts = {}) {
    const p = pool[idx++ % pool.length];
    const {
      vel = new THREE.Vector3(0, 0.5, 0), life = 0.7, size = 0.4, color = 0xd9c7a4, opacity = 0.65,
      gravity = 0, drag = 1.5, grow = 1.8, fadeIn = 0.05, additive = false,
    } = opts;
    p.sprite.position.copy(pos);
    p.vel.copy(vel);
    p.life = 0; p.maxLife = life; p.size = size; p.gravity = gravity; p.drag = drag; p.opacity = opacity;
    p.grow = grow; p.fadeIn = fadeIn;
    p.mat.color.set(color);
    p.mat.blending = additive ? THREE.AdditiveBlending : THREE.NormalBlending;
    p.mat.opacity = 0;
    p.sprite.scale.setScalar(size);
    p.sprite.visible = true;
    p.active = true;
  }
  function update(dt) {
    for (const p of pool) {
      if (!p.active) continue;
      p.life += dt;
      const k = p.life / p.maxLife;
      if (k >= 1) { p.active = false; p.sprite.visible = false; continue; }
      p.vel.y -= p.gravity * dt;
      p.vel.multiplyScalar(Math.exp(-p.drag * dt));
      p.sprite.position.addScaledVector(p.vel, dt);
      const sizeK = 1 + (p.grow - 1) * k;
      p.sprite.scale.setScalar(p.size * sizeK);
      let alpha;
      if (k < p.fadeIn) alpha = (k / p.fadeIn) * p.opacity;
      else alpha = (1 - (k - p.fadeIn) / (1 - p.fadeIn)) * p.opacity;
      p.mat.opacity = Math.max(0, alpha);
    }
  }
  return { spawn, update };
}

/* ------------------------------------------------------------------ */
/*  Muzzle flash helper                                                */
/* ------------------------------------------------------------------ */

export function createMuzzleFlash(scene) {
  const tex = createGlowTexture('rgba(255,245,210,1)', 'rgba(255,150,30,0)');
  const mat = new THREE.SpriteMaterial({ map: tex, color: 0xffd58a, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false, opacity: 0, toneMapped: false });
  const sprite = new THREE.Sprite(mat);
  sprite.scale.set(1.3, 1.3, 1);
  sprite.renderOrder = 20;
  let life = 0;
  let active = false;
  function fire(pos, size = 1) {
    sprite.position.copy(pos);
    sprite.scale.setScalar(size * 1.25);
    life = 0.07;
    active = true;
    mat.opacity = 1;
  }
  function update(dt) {
    if (!active) return;
    life -= dt;
    if (life <= 0) { active = false; mat.opacity = 0; return; }
    mat.opacity = Math.max(0, life / 0.07);
    sprite.scale.multiplyScalar(1 + dt * 6);
  }
  return { sprite, fire, update };
}
