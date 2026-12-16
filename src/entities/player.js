import * as THREE from 'three';
import { clamp, damp, lerp, TAU } from '../core/utils.js';

const SKIN = 0xb9784f;
const SHIRT = 0xf2ede2;
const PANTS = 0x2d4a63;
const SHOE = 0xe8e4da;
const HAIR = 0x17120f;

export class Player {
  constructor(scene, world, stats) {
    this.scene = scene;
    this.world = world;
    this.stats = stats;
    this.mode = 'foot';
    this.vehicle = null;
    this.interior = null;
    this.position = new THREE.Vector3(948, 0.12, 40);
    this.position.set(948, 0.12, 40);
    this.velocity = new THREE.Vector3();
    this.vy = 0;
    this.heading = -Math.PI / 2;
    this.grounded = true;
    this.swimming = false;
    this.yaw = -Math.PI / 2 + Math.PI; // face west
    this.pitch = -0.1;
    this.camShake = 0;
    this.recoil = 0;
    this.phase = 0;
    this.speedSmooth = 0;
    this.footTimer = 0;
    this.aiming = false;
    this.weapon = 'fists';
    this.weaponMesh = null;
    this.fireCd = 0;
    this.punchCd = 0;
    this.hitFlash = 0;
    this.muzzle = null;
    this.muzzleTime = 0;
    this.blob = null;
    this.inVehicleVisual = false;
    this.phoneOut = false;
    this.dead = false;
    this._buildMesh();
    this._buildMuzzle();
  }

  _buildMesh() {
    const g = new THREE.Group();
    const mat = (c, r = .7, m = .05) => new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: m });
    const skin = mat(SKIN, .62), shirt = mat(SHIRT, .85), pants = mat(PANTS, .9), shoe = mat(SHOE, .55), hair = mat(HAIR, .8);
    const chain = new THREE.MeshStandardMaterial({ color: 0xffcf5c, roughness: .25, metalness: .9 });

    const torso = new THREE.Mesh(new THREE.BoxGeometry(.56, .72, .32), shirt);
    torso.position.y = 1.28; torso.castShadow = true; g.add(torso);
    const hips = new THREE.Mesh(new THREE.BoxGeometry(.5, .24, .32), pants);
    hips.position.y = .88; hips.castShadow = true; g.add(hips);
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(.08, .09, .1, 6), skin);
    neck.position.y = 1.66; g.add(neck);
    const head = new THREE.Mesh(new THREE.SphereGeometry(.185, 12, 10), skin);
    head.position.y = 1.79; head.castShadow = true; g.add(head);
    const hairTop = new THREE.Mesh(new THREE.SphereGeometry(.192, 12, 8, 0, TAU, 0, Math.PI * .62), hair);
    hairTop.position.y = 1.82; hairTop.scale.set(1, .85, 1.05); g.add(hairTop);
    const glasses = new THREE.Mesh(new THREE.BoxGeometry(.3, .065, .05), new THREE.MeshStandardMaterial({ color: 0x0a0a0c, roughness: .2, metalness: .6 }));
    glasses.position.set(0, 1.79, .17); g.add(glasses);
    const chainM = new THREE.Mesh(new THREE.TorusGeometry(.12, .018, 4, 12), chain);
    chainM.rotation.x = Math.PI / 2; chainM.position.set(0, 1.55, .06); g.add(chainM);
    // arms
    this.armL = new THREE.Group(); this.armL.position.set(-.36, 1.56, 0);
    const armLm = new THREE.Mesh(new THREE.BoxGeometry(.13, .52, .14), skin); armLm.position.y = -.25; armLm.castShadow = true; this.armL.add(armLm);
    const handL = new THREE.Mesh(new THREE.SphereGeometry(.075, 6, 5), skin); handL.position.y = -.53; this.armL.add(handL);
    g.add(this.armL);
    this.armR = new THREE.Group(); this.armR.position.set(.36, 1.56, 0);
    const armRm = new THREE.Mesh(new THREE.BoxGeometry(.13, .52, .14), shirt); armRm.position.y = -.25; armRm.castShadow = true; this.armR.add(armRm);
    const handR = new THREE.Mesh(new THREE.SphereGeometry(.075, 6, 5), skin); handR.position.y = -.53; this.armR.add(handR);
    g.add(this.armR);
    // legs
    this.legL = new THREE.Group(); this.legL.position.set(-.15, .86, 0);
    const legLm = new THREE.Mesh(new THREE.BoxGeometry(.17, .78, .19), pants); legLm.position.y = -.38; legLm.castShadow = true; this.legL.add(legLm);
    const shoeL = new THREE.Mesh(new THREE.BoxGeometry(.19, .13, .32), shoe); shoeL.position.set(0, -.79, .06); shoeL.castShadow = true; this.legL.add(shoeL);
    g.add(this.legL);
    this.legR = new THREE.Group(); this.legR.position.set(.15, .86, 0);
    const legRm = new THREE.Mesh(new THREE.BoxGeometry(.17, .78, .19), pants); legRm.position.y = -.38; legRm.castShadow = true; this.legR.add(legRm);
    const shoeR = new THREE.Mesh(new THREE.BoxGeometry(.19, .13, .32), shoe); shoeR.position.set(0, -.79, .06); shoeR.castShadow = true; this.legR.add(shoeR);
    g.add(this.legR);

    // pistol in right hand
    this.weaponMesh = new THREE.Group();
    const slide = new THREE.Mesh(new THREE.BoxGeometry(.08, .1, .32), new THREE.MeshStandardMaterial({ color: 0x1a1c20, roughness: .35, metalness: .8 }));
    slide.position.set(0, -.55, .12); this.weaponMesh.add(slide);
    const grip = new THREE.Mesh(new THREE.BoxGeometry(.07, .18, .1), new THREE.MeshStandardMaterial({ color: 0x2a2a2c, roughness: .7 }));
    grip.position.set(0, -.64, -.03); grip.rotation.x = .25; this.weaponMesh.add(grip);
    this.weaponMesh.visible = false;
    this.armR.add(this.weaponMesh);

    // simple shadow blob
    const blobTex = this._blobTexture();
    const blobMat = new THREE.MeshBasicMaterial({ map: blobTex, transparent: true, opacity: .38, depthWrite: false });
    this.blob = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.5), blobMat);
    this.blob.rotation.x = -Math.PI / 2;
    this.blob.renderOrder = 3;
    g.add(this.blob);
    this.blob.position.y = .02;

    this.group = g;
    this.group.position.copy(this.position);
    this.group.rotation.y = this.heading;
    this.scene.add(g);
    this.torso = torso; this.head = head; this.hips = hips;
  }

  _blobTexture() {
    const c = document.createElement('canvas'); c.width = c.height = 64;
    const ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
    g.addColorStop(0, 'rgba(0,0,0,.5)'); g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, 64, 64);
    const t = new THREE.CanvasTexture(c); return t;
  }

  _buildMuzzle() {
    const c = document.createElement('canvas'); c.width = c.height = 64;
    const ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(32, 32, 1, 32, 32, 30);
    g.addColorStop(0, 'rgba(255,250,220,1)'); g.addColorStop(.3, 'rgba(255,190,80,.9)'); g.addColorStop(1, 'rgba(255,120,20,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, 64, 64);
    const tex = new THREE.CanvasTexture(c);
    const mat = new THREE.SpriteMaterial({ map: tex, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false });
    this.muzzle = new THREE.Sprite(mat);
    this.muzzle.scale.set(.8, .8, 1);
    this.muzzle.visible = false;
    this.scene.add(this.muzzle);
  }

  setWeapon(w) {
    this.weapon = w;
    if (this.weaponMesh) this.weaponMesh.visible = w !== 'fists';
    if (this.muzzle) this.muzzle.visible = false;
  }

  get forward() {
    return new THREE.Vector3(-Math.sin(this.yaw), 0, -Math.cos(this.yaw));
  }
  get right() {
    return new THREE.Vector3(Math.cos(this.yaw), 0, -Math.sin(this.yaw));
  }

  faceDirection(x, z) {
    if (Math.abs(x) + Math.abs(z) < .001) return;
    this.heading = Math.atan2(x, z);
  }

  teleport(x, y, z, heading = this.heading) {
    this.position.set(x, y, z);
    this.heading = heading;
    this.velocity.set(0, 0, 0);
    this.vy = 0;
    if (this.group) { this.group.position.copy(this.position); this.group.rotation.y = heading; }
  }

  enterVehicle(v) {
    this.vehicle = v;
    this.mode = 'vehicle';
    this.group.visible = false;
    this.blob.visible = false;
  }
  exitVehicle(pos, heading) {
    this.vehicle = null;
    this.mode = 'foot';
    this.group.visible = true;
    this.blob.visible = true;
    this.teleport(pos.x, pos.y, pos.z, heading);
  }
  enterInterior(pos, bounds) {
    this.mode = 'interior';
    this.interior = bounds;
    this.group.visible = true;
    this.blob.visible = true;
    this.teleport(pos.x, 0.1, pos.z, pos.heading ?? 0);
  }
  exitInterior(pos) {
    this.mode = 'foot';
    this.interior = null;
    this.teleport(pos.x, pos.y ?? 0.12, pos.z, pos.heading ?? 0);
  }

  update(dt, input, camera, game) {
    this.fireCd = Math.max(0, this.fireCd - dt);
    this.punchCd = Math.max(0, this.punchCd - dt);
    this.camShake = Math.max(0, this.camShake - dt * 2.2);
    this.recoil = damp(this.recoil, 0, 10, dt);
    this.muzzleTime = Math.max(0, this.muzzleTime - dt);
    if (this.muzzle) this.muzzle.visible = this.muzzleTime > 0;

    const blocked = game.ui.blocking || game.paused;
    const look = blocked ? { dx: 0, dy: 0 } : input.takeLook();
    const sens = game.settings.sensitivity ?? 0.0024;
    if (this.mode !== 'vehicle') {
      this.yaw -= look.dx * sens;
      this.pitch = clamp(this.pitch - look.dy * sens, -0.62, 0.72);
    }

    if (this.mode === 'foot' || this.mode === 'interior') {
      this._moveFoot(dt, input, game, blocked);
      this._animate(dt, input, game);
    } else if (this.mode === 'vehicle' && this.vehicle) {
      this.group.visible = false;
    }
    this._updateCamera(dt, camera, game);
    this._updateBlob();

    // shooting
    if (!blocked && this.mode === 'foot' && !this.swimming) {
      if (input.fire()) this.tryShoot(game);
      if (input.touchWasPressed('shoot') && game.mobile) this.tryShoot(game);
    }
  }

  _moveFoot(dt, input, game, blocked) {
    const axes = blocked ? { x: 0, y: 0 } : input.moveAxes();
    this.aiming = !blocked && (input.aim() || game.forceAim) && !this.swimming;
    const fwd = this.forward, right = this.right;
    let dirX = fwd.x * axes.y + right.x * axes.x;
    let dirZ = fwd.z * axes.y + right.z * axes.x;
    const len = Math.hypot(dirX, dirZ);
    if (len > 0) { dirX /= Math.max(1, len); dirZ /= Math.max(1, len); }

    const inWater = game.mode === 'foot' && this.world.isWater(this.position.x, this.position.z);
    this.swimming = inWater;
    const sprint = input.sprint() && this.stats.energy > 4 && !this.aiming;
    let speed = this.aiming ? 2.2 : sprint ? 8.4 : 4.3;
    if (this.stats.hunger < 12) speed *= .75;
    if (inWater) speed = 3.1;
    if (game.mode === 'interior') speed = 3.4;

    const targetVX = dirX * speed, targetVZ = dirZ * speed;
    const accel = this.grounded ? 14 : 5;
    this.velocity.x = damp(this.velocity.x, targetVX, accel, dt);
    this.velocity.z = damp(this.velocity.z, targetVZ, accel, dt);
    if (this.aiming && len === 0) { this.velocity.x = damp(this.velocity.x, 0, 18, dt); this.velocity.z = damp(this.velocity.z, 0, 18, dt); }

    this.position.x += this.velocity.x * dt;
    this.position.z += this.velocity.z * dt;

    if (game.mode === 'interior' && this.interior) {
      const b = this.interior;
      this.position.x = clamp(this.position.x, b.minX + .6, b.maxX - .6);
      this.position.z = clamp(this.position.z, b.minZ + .6, b.maxZ - .6);
      this.position.y = b.baseY + 0.1;
    } else {
      this._resolveCollisions();
      const ground = this.world.groundHeightAt(this.position.x, this.position.z);
      if (this.swimming) {
        this.position.y = damp(this.position.y, -0.18 + Math.sin(performance.now() * .003) * .06, 5, dt);
        this.grounded = false;
        this.vy = 0;
        this.stats.energy = Math.max(0, this.stats.energy - dt * 1.6);
        if (Math.random() < dt * .6) game.audio.playSplash();
      } else {
        if (input.wasPressed('Space') && this.grounded && !blocked) {
          this.vy = 5.6; this.grounded = false;
          game.audio.playFootstep(true);
        }
        this.vy -= 19 * dt;
        this.position.y += this.vy * dt;
        if (this.position.y <= ground + 0.02) {
          this.position.y = ground + 0.02;
          this.vy = 0;
          this.grounded = true;
        }
      }
    }

    // heading
    if (this.aiming) {
      this.faceDirection(fwd.x, fwd.z);
    } else if (len > .05 && !this.swimming) {
      const target = Math.atan2(this.velocity.x, this.velocity.z);
      this.heading = this._dampAngle(this.heading, target, 14, dt);
    } else if (this.swimming) {
      const target = Math.atan2(this.velocity.x, this.velocity.z);
      if (len > .05) this.heading = this._dampAngle(this.heading, target, 8, dt);
    }

    // footsteps + stamina
    const sp = Math.hypot(this.velocity.x, this.velocity.z);
    this.speedSmooth = damp(this.speedSmooth, sp, 8, dt);
    if (sp > .8 && this.grounded && !this.swimming) {
      this.footTimer -= dt * (sp > 5 ? 1.8 : 1.1);
      if (this.footTimer <= 0) {
        this.footTimer = .42;
        game.audio.playFootstep(sp > 5);
      }
      if (sprint) this.stats.energy = Math.max(0, this.stats.energy - dt * 2.4);
    } else this.footTimer = Math.min(this.footTimer, .2);
    this.stats.energy = Math.min(100, this.stats.energy + dt * (this.grounded && sp < .5 ? 3.4 : .6));
    this.stats.hunger = Math.max(0, this.stats.hunger - dt * 0.055);

    this.group.position.copy(this.position);
    this.group.rotation.y = this.heading;
  }

  _dampAngle(a, b, lambda, dt) {
    let d = (b - a + Math.PI) % TAU - Math.PI;
    if (d < -Math.PI) d += TAU;
    return a + d * (1 - Math.exp(-lambda * dt));
  }

  _resolveCollisions() {
    const r = .45;
    const list = this.world.collidersNear(this.position.x, this.position.z, r + 1);
    for (const b of list) {
      if (this.position.y > b.h) continue;
      const cx = clamp(this.position.x, b.minX, b.maxX);
      const cz = clamp(this.position.z, b.minZ, b.maxZ);
      let dx = this.position.x - cx, dz = this.position.z - cz;
      let d2 = dx * dx + dz * dz;
      if (d2 < r * r) {
        if (d2 < 1e-6) {
          // inside: push to nearest edge
          const edges = [
            [this.position.x - b.minX, -1, 0], [b.maxX - this.position.x, 1, 0],
            [this.position.z - b.minZ, 0, -1], [b.maxZ - this.position.z, 0, 1],
          ].sort((p, q) => p[0] - q[0]);
          this.position.x += edges[0][1] * (edges[0][0] + r);
          this.position.z += edges[0][2] * (edges[0][0] + r);
        } else {
          const d = Math.sqrt(d2);
          const push = (r - d) / d;
          this.position.x += dx * push;
          this.position.z += dz * push;
        }
      }
    }
  }

  _animate(dt, input, game) {
    const sp = Math.hypot(this.velocity.x, this.velocity.z);
    const running = sp > 5;
    if (this.swimming) {
      this.phase += dt * 7;
      this.armL.rotation.x = Math.sin(this.phase) * 1.4 - .4;
      this.armR.rotation.x = -Math.sin(this.phase) * 1.4 - .4;
      this.legL.rotation.x = Math.sin(this.phase) * .5;
      this.legR.rotation.x = -Math.sin(this.phase) * .5;
      this.group.position.y += Math.sin(this.phase * .5) * .02;
      this.torso.rotation.x = .25;
      return;
    }
    if (this.aiming && this.weapon !== 'fists') {
      this.phase += dt * (sp > 1 ? 8 : 2);
      this.armR.rotation.x = lerp(this.armR.rotation.x, -1.5, dt * 12);
      this.armR.rotation.z = lerp(this.armR.rotation.z, -.1, dt * 10);
      this.armL.rotation.x = lerp(this.armL.rotation.x, -1.15, dt * 10);
      this.armL.rotation.z = lerp(this.armL.rotation.z, .5, dt * 10);
      this.armL.rotation.y = lerp(this.armL.rotation.y, -.25, dt * 10);
      this.legL.rotation.x = Math.sin(this.phase) * .35 * (sp / 4);
      this.legR.rotation.x = -Math.sin(this.phase) * .35 * (sp / 4);
      this.torso.rotation.x = lerp(this.torso.rotation.x, -.05, dt * 8);
      this.head.rotation.x = lerp(this.head.rotation.x, .1, dt * 8);
      return;
    }
    this.armL.rotation.z = damp(this.armL.rotation.z, 0, 10, dt);
    this.armL.rotation.y = damp(this.armL.rotation.y, 0, 10, dt);
    this.armR.rotation.z = damp(this.armR.rotation.z, 0, 10, dt);
    this.torso.rotation.x = damp(this.torso.rotation.x, sp > 5 ? .12 : 0, 6, dt);
    this.head.rotation.x = damp(this.head.rotation.x, 0, 6, dt);
    if (sp > .3) {
      const amp = clamp(sp / 8, .3, 1);
      this.phase += dt * (4.5 + sp * 1.35);
      const swing = Math.sin(this.phase) * amp * (running ? 1.05 : .65);
      this.legL.rotation.x = swing;
      this.legR.rotation.x = -swing;
      this.armL.rotation.x = -swing * .9;
      this.armR.rotation.x = swing * .9;
      this.group.position.y = this.position.y + Math.abs(Math.sin(this.phase)) * .045 * amp;
      this.hips.rotation.y = Math.sin(this.phase) * .06;
    } else {
      this.phase += dt * 1.6;
      const idle = Math.sin(this.phase) * .03;
      this.legL.rotation.x = damp(this.legL.rotation.x, 0, 8, dt);
      this.legR.rotation.x = damp(this.legR.rotation.x, 0, 8, dt);
      this.armL.rotation.x = damp(this.armL.rotation.x, idle, 6, dt);
      this.armR.rotation.x = damp(this.armR.rotation.x, -idle, 6, dt);
      this.hips.rotation.y = damp(this.hips.rotation.y, 0, 6, dt);
    }
  }

  _updateCamera(dt, camera, game) {
    if (this.mode === 'vehicle') return;
    const pivot = new THREE.Vector3(this.position.x, this.position.y + 1.5, this.position.z);
    const aim = this.aiming;
    const dist = aim ? 2.5 : 5.2;
    const baseHeight = aim ? .35 : .5;
    const cosP = Math.cos(this.pitch), sinP = Math.sin(this.pitch);
    const dir = new THREE.Vector3(-Math.sin(this.yaw) * cosP, sinP, -Math.cos(this.yaw) * cosP);
    const desired = pivot.clone().addScaledVector(dir, -dist).add(new THREE.Vector3(0, baseHeight + dist * .12, 0));
    // shoulder offset
    if (aim) {
      const right = new THREE.Vector3(Math.cos(this.yaw), 0, -Math.sin(this.yaw));
      desired.addScaledVector(right, .55);
    }
    // camera collision
    if (game.mode !== 'interior') {
      const safe = this._clampCamera(pivot, desired);
      desired.copy(safe);
    } else if (this.interior) {
      const b = this.interior;
      desired.x = clamp(desired.x, b.minX + .5, b.maxX - .5);
      desired.z = clamp(desired.z, b.minZ + .5, b.maxZ - .5);
      desired.y = clamp(desired.y, b.baseY + .6, b.baseY + 4.1);
    }
    camera.position.lerp(desired, clamp(dt * 9, 0, 1));
    const lookAt = pivot.clone().add(new THREE.Vector3(-Math.sin(this.yaw) * 3, aim ? 0 : .2, -Math.cos(this.yaw) * 3));
    if (this.camShake > 0) {
      lookAt.x += (Math.random() - .5) * this.camShake * .3;
      lookAt.y += (Math.random() - .5) * this.camShake * .3;
    }
    camera.lookAt(lookAt);
    const targetFov = aim ? 52 : (this.speedSmooth > 6 ? 74 : 68);
    camera.fov = damp(camera.fov, targetFov, 5, dt);
    camera.updateProjectionMatrix();
    if (this.vehicle) {
      // vehicle camera is handled by vehicle; avoid fighting
    }
  }

  _clampCamera(from, to) {
    const dir = to.clone().sub(from);
    const len = dir.length();
    if (len < .01) return to;
    dir.normalize();
    let best = len;
    const list = this.world.collidersNear((from.x + to.x) / 2, (from.z + to.z) / 2, len + 6);
    for (const b of list) {
      const t = this._rayBox(from, dir, b);
      if (t !== null && t < best) best = t;
    }
    if (best < len) return from.clone().addScaledVector(dir, Math.max(.6, best - .25));
    return to;
  }

  _rayBox(o, d, b) {
    let tmin = 0, tmax = 1e9;
    const axes = [
      [o.x, d.x, b.minX, b.maxX],
      [o.y, d.y, 0, b.h],
      [o.z, d.z, b.minZ, b.maxZ],
    ];
    for (const [oo, dd, mn, mx] of axes) {
      if (Math.abs(dd) < 1e-8) {
        if (oo < mn || oo > mx) return null;
      } else {
        let t1 = (mn - oo) / dd, t2 = (mx - oo) / dd;
        if (t1 > t2) [t1, t2] = [t2, t1];
        tmin = Math.max(tmin, t1); tmax = Math.min(tmax, t2);
        if (tmin > tmax) return null;
      }
    }
    return tmin > 0 ? tmin : null;
  }

  _updateBlob() {
    if (!this.blob) return;
    const y = this.swimming ? .02 : .03;
    this.blob.position.y = y - (this.group.position.y - this.position.y);
    this.blob.visible = !this.swimming;
  }

  tryShoot(game) {
    if (game.mode !== 'foot' && game.mode !== 'vehicle') return;
    if (game.mode === 'vehicle') return;
    if (this.weapon === 'fists') {
      if (this.punchCd > 0) return;
      this.punchCd = .38;
      this.phase = 0;
      game.playerMelee();
      this._punchAnim = .18;
      return;
    }
    if (this.fireCd > 0) return;
    const def = WEAPONS[this.weapon];
    if (!def) return;
    const ammo = game.state.ammo[this.weapon] ?? 0;
    if (ammo <= 0) {
      this.fireCd = .35;
      game.ui.notify('Sem munição. Compre na Armas Vice.', 'warn');
      game.audio.playClick();
      return;
    }
    this.fireCd = def.rate;
    game.state.ammo[this.weapon] = ammo - 1;
    const origin = new THREE.Vector3(this.position.x, this.position.y + 1.55, this.position.z);
    const dir = new THREE.Vector3(-Math.sin(this.yaw) * Math.cos(this.pitch), Math.sin(this.pitch), -Math.cos(this.yaw) * Math.cos(this.pitch));
    // aim assist on mobile / while not aiming
    const assist = game.mobile || !this.aiming;
    game.playerShoot(origin, dir, def, assist);
    this.camShake = Math.max(this.camShake, def.shake);
    this.recoil = 1;
    this.muzzleTime = .06;
    if (this.muzzle) {
      this.muzzle.position.copy(origin).addScaledVector(dir, 1.1);
      this.muzzle.position.y -= .1;
      this.muzzle.material.opacity = 1;
      this.muzzle.visible = true;
    }
    this.armR.rotation.x = -1.6 + this.recoil * .25;
    game.audio.playGunshot(def.sound);
    game.onGunshot(this.position);
  }

  takeDamage(amount, game) {
    if (this.dead) return;
    let dmg = amount;
    if (this.stats.armor > 0) {
      const absorb = Math.min(this.stats.armor, dmg * .65);
      this.stats.armor -= absorb; dmg -= absorb;
    }
    this.stats.health -= dmg;
    this.hitFlash = 1;
    this.camShake = Math.max(this.camShake, .8);
    game.ui.flashDamage();
    game.audio.playHit();
    if (this.stats.health <= 0) {
      this.stats.health = 0;
      this.dead = true;
      game.onPlayerWasted();
    }
  }

  heal(n) { this.stats.health = Math.min(this.stats.maxHealth, this.stats.health + n); }
  addArmor(n) { this.stats.armor = Math.min(100, this.stats.armor + n); }
}

export const WEAPONS = {
  fists: { name: 'MÃOS', damage: 12, rate: .4, range: 2.2, sound: 'punch' },
  pistol: { name: 'PISTOLA', damage: 26, rate: .28, range: 120, spread: .012, shake: .5, sound: 'pistol' },
  smg: { name: 'SMG', damage: 17, rate: .09, range: 90, spread: .035, shake: .35, sound: 'smg' },
};
