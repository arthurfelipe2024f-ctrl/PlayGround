import * as THREE from '../vendor/three.module.min.js';
import { clamp, damp, lerp, angleLerp, smoothstep } from './util.js';

const SKIN = 0x9a6a4a;
const JACKET = 0x22262d;
const JEANS = 0x33405a;
const SHOE = 0xe7e3da;
const HAIR = 0x17130f;

function mat(color, rough = 0.7, metal = 0) {
  return new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal });
}

export class Character {
  constructor() {
    this.group = new THREE.Group();
    this.group.rotation.order = 'YXZ';
    this.mats = {
      skin: mat(SKIN, 0.58),
      jacket: new THREE.MeshPhysicalMaterial({ color: JACKET, roughness: 0.72, metalness: 0.03, clearcoat: 0.25, clearcoatRoughness: 0.5 }),
      jeans: mat(JEANS, 0.9),
      shoe: mat(SHOE, 0.62),
      sole: mat(0x2b2b2c, 0.85),
      hair: mat(HAIR, 0.92),
      eyeWhite: mat(0xf3f0e8, 0.35),
      iris: mat(0x4a2d17, 0.3),
      brow: mat(0x201811, 0.9),
      belt: mat(0x15161a, 0.6),
      metal: new THREE.MeshStandardMaterial({ color: 0xb8bcc0, metalness: 0.9, roughness: 0.3 }),
    };
    this._build();
    this.phase = 0;
    this.blend = 0;
  }

  _build() {
    const g = this.group;
    const M = this.mats;
    const add = (parent, geo, m, x = 0, y = 0, z = 0) => {
      const mesh = new THREE.Mesh(geo, m);
      mesh.position.set(x, y, z);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      parent.add(mesh);
      return mesh;
    };

    // hips root
    this.hips = new THREE.Group();
    this.hips.position.y = 0.94;
    g.add(this.hips);
    const pelvis = add(this.hips, new THREE.CapsuleGeometry(0.145, 0.12, 4, 10), M.jeans, 0, 0, 0);
    pelvis.scale.set(1.15, 1, 0.8);

    // torso
    this.torso = new THREE.Group();
    this.torso.position.y = 0.12;
    this.hips.add(this.torso);
    const chest = add(this.torso, new THREE.CapsuleGeometry(0.19, 0.3, 5, 12), M.jacket, 0, 0.26, 0);
    chest.scale.set(1.18, 1, 0.66);
    // jacket zipper
    const zip = add(this.torso, new THREE.BoxGeometry(0.014, 0.44, 0.014), M.metal, 0, 0.25, 0.135);
    zip.castShadow = false;
    // belt
    const belt = add(this.torso, new THREE.CylinderGeometry(0.178, 0.178, 0.05, 12), M.belt, 0, 0.02, 0);
    belt.scale.z = 0.7;
    const buckle = add(this.torso, new THREE.BoxGeometry(0.06, 0.045, 0.02), M.metal, 0, 0.02, 0.14);
    buckle.castShadow = false;

    // shoulders / arms
    this.arms = [];
    for (const side of [-1, 1]) {
      const shoulder = new THREE.Group();
      shoulder.position.set(side * 0.245, 0.44, 0);
      this.torso.add(shoulder);
      const upper = add(shoulder, new THREE.CapsuleGeometry(0.062, 0.24, 4, 8), M.jacket, 0, -0.15, 0);
      upper.scale.z = 0.92;
      const elbow = new THREE.Group();
      elbow.position.y = -0.31;
      shoulder.add(elbow);
      const fore = add(elbow, new THREE.CapsuleGeometry(0.052, 0.22, 4, 8), M.jacket, 0, -0.14, 0);
      // sleeve cuff
      const cuff = add(elbow, new THREE.CylinderGeometry(0.055, 0.05, 0.04, 8), M.belt, 0, -0.27, 0);
      // hand
      const hand = new THREE.Group();
      hand.position.y = -0.3;
      elbow.add(hand);
      const palm = add(hand, new THREE.BoxGeometry(0.075, 0.1, 0.035), M.skin, 0, -0.04, 0);
      for (let f = 0; f < 4; f++) {
        add(hand, new THREE.BoxGeometry(0.016, 0.06, 0.018), M.skin, -0.027 + f * 0.018, -0.115, 0);
      }
      add(hand, new THREE.BoxGeometry(0.02, 0.05, 0.02), M.skin, side * 0.045, -0.06, 0.01);
      // watch
      if (side === 1) add(hand, new THREE.BoxGeometry(0.05, 0.02, 0.05), M.metal, 0, 0.015, 0);
      this.arms.push({ shoulder, elbow, side });
    }

    // neck + head
    const neck = add(this.torso, new THREE.CylinderGeometry(0.06, 0.07, 0.1, 10), M.skin, 0, 0.53, 0);
    this.headPivot = new THREE.Group();
    this.headPivot.position.set(0, 0.6, 0.005);
    this.torso.add(this.headPivot);
    const head = new THREE.Group();
    this.headPivot.add(head);
    const skull = add(head, new THREE.SphereGeometry(0.108, 16, 14), M.skin, 0, 0.07, 0);
    skull.scale.set(0.92, 1.12, 0.98);
    const jaw = add(head, new THREE.SphereGeometry(0.082, 12, 10), M.skin, 0, -0.02, 0.012);
    jaw.scale.set(0.94, 0.82, 0.92);
    // nose
    const nose = add(head, new THREE.ConeGeometry(0.022, 0.07, 6), M.skin, 0, 0.045, 0.105);
    nose.rotation.x = Math.PI / 2.1;
    // eyes
    for (const side of [-1, 1]) {
      const eye = add(head, new THREE.SphereGeometry(0.018, 8, 8), M.eyeWhite, side * 0.038, 0.08, 0.088);
      eye.scale.set(1, 0.8, 0.6);
      add(head, new THREE.SphereGeometry(0.009, 8, 8), M.iris, side * 0.038, 0.079, 0.103);
      const brow = add(head, new THREE.BoxGeometry(0.05, 0.012, 0.02), M.brow, side * 0.038, 0.108, 0.094);
      brow.rotation.z = side * 0.08;
      const ear = add(head, new THREE.SphereGeometry(0.026, 8, 8), M.skin, side * 0.1, 0.05, 0.005);
      ear.scale.set(0.5, 1.1, 0.8);
      // sideburn
      add(head, new THREE.BoxGeometry(0.014, 0.05, 0.02), M.hair, side * 0.093, 0.055, 0.03);
    }
    // mouth + stubble
    const mouth = add(head, new THREE.BoxGeometry(0.055, 0.008, 0.012), mat(0x5b3025, 0.8), 0, -0.015, 0.095);
    mouth.castShadow = false;
    const stubble = add(head, new THREE.SphereGeometry(0.085, 12, 10), new THREE.MeshStandardMaterial({ color: 0x3a2a20, roughness: 0.95, transparent: true, opacity: 0.22 }), 0, -0.012, 0.015);
    stubble.scale.set(0.95, 0.78, 0.92);
    // hair
    const hair = add(head, new THREE.SphereGeometry(0.112, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.62), M.hair, 0, 0.085, -0.005);
    hair.scale.set(0.97, 1.02, 1.0);
    const hairSide = add(head, new THREE.SphereGeometry(0.105, 12, 10, 0, Math.PI, Math.PI * 0.3, Math.PI * 0.35), M.hair, 0, 0.08, 0.0);
    hairSide.rotation.y = Math.PI;
    hairSide.scale.set(1.02, 1, 1.02);

    // legs
    this.legs = [];
    for (const side of [-1, 1]) {
      const hip = new THREE.Group();
      hip.position.set(side * 0.11, -0.04, 0);
      this.hips.add(hip);
      const thigh = add(hip, new THREE.CapsuleGeometry(0.082, 0.33, 4, 9), M.jeans, 0, -0.22, 0);
      thigh.scale.z = 0.95;
      const knee = new THREE.Group();
      knee.position.y = -0.45;
      hip.add(knee);
      const shin = add(knee, new THREE.CapsuleGeometry(0.062, 0.32, 4, 9), M.jeans, 0, -0.2, 0);
      const shoe = new THREE.Group();
      shoe.position.y = -0.42;
      knee.add(shoe);
      const shoeMesh = add(shoe, new THREE.BoxGeometry(0.1, 0.075, 0.24), M.shoe, 0, 0.035, 0.045);
      shoeMesh.geometry.translate(0, 0, 0);
      const toe = add(shoe, new THREE.SphereGeometry(0.052, 10, 8), M.shoe, 0, 0.045, 0.15);
      toe.scale.set(0.95, 0.75, 1.2);
      add(shoe, new THREE.BoxGeometry(0.105, 0.022, 0.26), M.sole, 0, 0.005, 0.05);
      this.legs.push({ hip, knee, side });
    }

    // subtle shirt collar
    const collar = add(this.torso, new THREE.TorusGeometry(0.075, 0.018, 6, 12), M.belt, 0, 0.51, 0);
    collar.rotation.x = Math.PI / 2;

    g.traverse((o) => {
      if (o.isMesh) {
        o.castShadow = true;
        o.receiveShadow = true;
      }
    });
  }

  setVisible(v) {
    this.group.visible = v;
  }

  update(dt, speed, moving, running) {
    const targetBlend = moving ? 1 : 0;
    this.blend = damp(this.blend, targetBlend, 8, dt);
    this.phase += dt * (moving ? (running ? 10.5 : 6.8) : 1.4);
    const p = this.phase;
    const amp = this.blend * (running ? 0.95 : 0.62);
    const bob = Math.abs(Math.sin(p)) * 0.045 * this.blend * (running ? 1.35 : 1);
    this.hips.position.y = 0.94 + bob;
    this.hips.rotation.z = Math.sin(p) * 0.03 * this.blend;
    // legs
    for (const leg of this.legs) {
      const ph = leg.side === 1 ? p : p + Math.PI;
      const swing = Math.sin(ph) * amp;
      leg.hip.rotation.x = swing;
      const kneeBend = Math.max(0, Math.sin(ph + Math.PI * 0.55)) * (running ? 1.15 : 0.75) * this.blend;
      leg.knee.rotation.x = kneeBend;
      leg.hip.rotation.z = leg.side * 0.02;
    }
    // arms swing opposite
    for (const arm of this.arms) {
      const ph = arm.side === 1 ? p + Math.PI : p;
      const swing = Math.sin(ph) * amp * 0.8;
      arm.shoulder.rotation.x = -swing;
      arm.shoulder.rotation.z = arm.side * (0.08 + (running ? 0.05 : 0));
      arm.elbow.rotation.x = -Math.max(0, Math.sin(ph)) * 0.55 * this.blend - 0.1;
    }
    // torso lean
    this.torso.rotation.x = -this.blend * (running ? 0.12 : 0.04);
    this.torso.rotation.y = Math.sin(p) * 0.04 * this.blend;
    this.headPivot.rotation.y = Math.sin(p * 0.5) * 0.05 * this.blend;
    // idle breathing
    if (!moving) {
      this.torso.position.y = 0.12 + Math.sin(this.phase * 0.7) * 0.005;
      for (const arm of this.arms) {
        arm.shoulder.rotation.x = Math.sin(this.phase * 0.7) * 0.02;
        arm.elbow.rotation.x = -0.12;
      }
    }
  }
}

export class PlayerController {
  constructor(world, character, startPos) {
    this.world = world;
    this.char = character;
    this.pos = new THREE.Vector3(startPos.x, world.height(startPos.x, startPos.z), startPos.z);
    this.heading = startPos.heading || 0;
    this.vel = new THREE.Vector2();
    this.speed = 0;
    this.vy = 0;
    this.onGround = true;
    this.inCar = false;
    this.running = false;
    this.visible = true;
    this.buildingPush = 0;
  }

  update(dt, input, cameraYaw) {
    const world = this.world;
    if (this.inCar) {
      this.char.update(dt, 0, false, false);
      return;
    }
    const f = input.forward || 0;
    const r = input.right || 0;
    const sprint = !!input.sprint;
    const len = Math.hypot(f, r);
    let targetSpeed = 0;
    let desired = new THREE.Vector2(0, 0);
    if (len > 0.01) {
      const nx = f / len;
      const nr = r / len;
      const sin = Math.sin(cameraYaw);
      const cos = Math.cos(cameraYaw);
      // camera forward = (sin, cos) in xz; screen right = (-cos, sin)
      desired.x = sin * nx - cos * nr;
      desired.y = cos * nx + sin * nr;
      targetSpeed = sprint ? 7.2 : len > 0.65 ? 4.4 : 2.4;
    }
    const accel = this.onGround ? 14 : 4;
    this.vel.x = damp(this.vel.x, desired.x * targetSpeed, accel, dt);
    this.vel.y = damp(this.vel.y, desired.y * targetSpeed, accel, dt);
    this.speed = Math.hypot(this.vel.x, this.vel.y);
    const nextX = this.pos.x + this.vel.x * dt;
    const nextZ = this.pos.z + this.vel.y * dt;
    const hit = world.collide(nextX, nextZ, 0.38);
    this.pos.x = nextX + hit.x;
    this.pos.z = nextZ + hit.z;
    if (hit.hit) {
      this.vel.multiplyScalar(0.4);
      this.buildingPush = 1;
    } else this.buildingPush = 0;

    const ground = world.height(this.pos.x, this.pos.z);
    const inWater = ground < 2.2;
    if (inWater) {
      this.vel.multiplyScalar(0.94);
      targetSpeed *= 0.45;
    }
    // jump
    if (input.jump && this.onGround) {
      this.vy = 5.2;
      this.onGround = false;
    }
    this.vy -= 22 * dt;
    this.pos.y += this.vy * dt;
    const floor = Math.max(ground, 0.02);
    if (this.pos.y <= floor) {
      this.pos.y = floor;
      this.vy = 0;
      this.onGround = true;
    }
    // face movement
    if (this.speed > 0.25) {
      const targetH = Math.atan2(this.vel.x, this.vel.y);
      this.heading = angleLerp(this.heading, targetH, 1 - Math.exp(-14 * dt));
    }
    this.running = sprint && this.speed > 3.5;
    this.char.group.position.copy(this.pos);
    this.char.group.rotation.y = this.heading;
    // lean into slopes
    const slopePitch = this.onGround ? -Math.atan2(world.height(this.pos.x + 0.5, this.pos.z) - world.height(this.pos.x - 0.5, this.pos.z), 1) * 0.5 : 0;
    this.char.group.rotation.x = damp(this.char.group.rotation.x, slopePitch, 6, dt);
    this.char.update(dt, this.speed, this.speed > 0.2, this.running);
  }
}

export class CameraRig {
  constructor(camera) {
    this.camera = camera;
    this.yaw = 0;
    this.lookYaw = 0;
    this.lookTimer = 0;
    this.pitch = -0.18;
    this.distance = 4.6;
    this.target = new THREE.Vector3();
    this.curPos = new THREE.Vector3();
    this.curTarget = new THREE.Vector3();
    this.mode = 'foot';
    this.shake = 0;
    this.fov = 62;
    this.cinematic = false;
    this.cinTime = 0;
    this.initialized = false;
  }

  addLook(dx, dy) {
    this.yaw -= dx * 0.0026;
    this.lookYaw -= dx * 0.0026;
    this.pitch = clamp(this.pitch - dy * 0.0022, -0.9, 0.55);
    this.lookTimer = 2.2;
  }

  update(dt, opts) {
    const { playerPos, playerHeading, car, carPhysics, speed, mode, world } = opts;
    this.mode = mode;
    let dist = 4.6;
    let height = 1.55;
    let lookHeight = 1.5;
    let baseYaw = this.yaw;
    let basePitch = this.pitch;
    this.lookTimer = Math.max(0, this.lookTimer - dt);
    if (this.lookTimer <= 0) this.lookYaw = damp(this.lookYaw, 0, 2.2, dt);

    if (mode === 'foot') {
      dist = 4.4;
      height = 1.55;
      lookHeight = 1.45;
      if (speed > 5.5) dist = 4.9;
    } else if (mode === 'car') {
      dist = 8.2 + clamp(speed * 0.04, 0, 1.6);
      height = 2.75;
      lookHeight = 1.35;
      baseYaw = this.yaw;
      basePitch = clamp(this.pitch, -0.55, 0.55);
    }

    if (mode === 'first' && car && carPhysics) {
      const seat = new THREE.Vector3(-0.34, 1.02, car.spec.L * 0.24 - 0.78);
      car.group.localToWorld(seat);
      const dir = new THREE.Vector3(Math.sin(carPhysics.heading + this.lookYaw), 0, Math.cos(carPhysics.heading + this.lookYaw));
      const pitch = clamp(this.pitch, -0.7, 0.7);
      const camPos = seat.clone();
      const targetPos = camPos.clone().add(new THREE.Vector3(dir.x * Math.cos(pitch), Math.sin(pitch) + 0.03, dir.z * Math.cos(pitch)).multiplyScalar(20));
      this.camera.position.copy(camPos);
      this.camera.lookAt(targetPos);
      this.camera.fov = damp(this.camera.fov, 68 + clamp(speed * 0.08, 0, 7), 4, dt);
      this.camera.updateProjectionMatrix();
      this.curTarget.copy(targetPos);
      return;
    }
    if (mode === 'hood' && car && carPhysics) {
      const p = new THREE.Vector3(0, 1.02, car.spec.L * 0.38);
      car.group.localToWorld(p);
      const dir = new THREE.Vector3(Math.sin(carPhysics.heading + this.lookYaw), 0, Math.cos(carPhysics.heading + this.lookYaw));
      this.camera.position.copy(p);
      this.camera.lookAt(p.clone().add(dir.multiplyScalar(20)).add(new THREE.Vector3(0, this.pitch * 12, 0)));
      this.camera.fov = damp(this.camera.fov, 74 + clamp(speed * 0.1, 0, 10), 4, dt);
      this.camera.updateProjectionMatrix();
      return;
    }

    let tx, ty, tz, heading;
    if (mode === 'car' && car && carPhysics) {
      tx = carPhysics.pos.x;
      ty = carPhysics.pos.y + lookHeight;
      tz = carPhysics.pos.z;
      heading = carPhysics.heading;
      this.yaw = carPhysics.heading + this.lookYaw;
    } else {
      tx = playerPos.x;
      ty = playerPos.y + lookHeight;
      tz = playerPos.z;
      heading = playerHeading;
    }
    const yaw = this.yaw;
    const pitch = basePitch;
    const cosP = Math.cos(pitch);
    const camOff = new THREE.Vector3(
      -Math.sin(yaw) * cosP * dist,
      height + Math.sin(-pitch) * dist * 0.62,
      -Math.cos(yaw) * cosP * dist
    );
    const desiredPos = new THREE.Vector3(tx, ty, tz).add(camOff);
    // collision: keep camera above ground and out of buildings
    const groundY = world.height(desiredPos.x, desiredPos.z) + 0.45;
    if (desiredPos.y < groundY) desiredPos.y = groundY;
    const bhit = world.collide(desiredPos.x, desiredPos.z, 0.5);
    if (bhit.hit) {
      desiredPos.x += bhit.x * 1.4;
      desiredPos.z += bhit.z * 1.4;
      desiredPos.y += 0.25;
    }
    if (!this.initialized) {
      this.curPos.copy(desiredPos);
      this.curTarget.set(tx, ty, tz);
      this.initialized = true;
    }
    const follow = mode === 'car' ? 9 : 12;
    this.curPos.lerp(desiredPos, 1 - Math.exp(-follow * dt));
    this.curTarget.lerp(new THREE.Vector3(tx, ty, tz), 1 - Math.exp(-follow * 1.4 * dt));
    // ground clamp for smoothed position
    const gy = world.height(this.curPos.x, this.curPos.z) + 0.4;
    if (this.curPos.y < gy) this.curPos.y = gy;

    // shake
    this.shake = damp(this.shake, clamp((speed - 20) / 60, 0, 1) * 0.09 + (mode === 'car' && carPhysics && carPhysics.offroad ? 0.05 : 0), 5, dt);
    const sh = this.shake;
    const t = performance.now() * 0.001;
    this.camera.position.copy(this.curPos);
    this.camera.position.x += Math.sin(t * 31) * sh;
    this.camera.position.y += Math.sin(t * 27) * sh * 0.7;
    this.camera.lookAt(this.curTarget);
    const targetFov = 62 + (mode === 'car' ? clamp(speed * 0.09, 0, 9) : 0);
    this.camera.fov = damp(this.camera.fov, targetFov, 3, dt);
    this.camera.updateProjectionMatrix();
  }

  // cinematic flyover used on the title screen
  updateIntro(dt, time, center) {
    this.cinTime += dt;
    const t = this.cinTime * 0.055;
    const radius = 1480 + Math.sin(t * 0.7) * 90;
    const ang = t + Math.sin(t * 0.35) * 0.6;
    const x = center.x + Math.cos(ang) * radius;
    const z = center.z + Math.sin(ang) * radius;
    const y = 235 + Math.sin(t * 0.5) * 55;
    this.camera.position.set(x, y, z);
    const target = new THREE.Vector3(center.x, 70 + Math.sin(t * 0.6) * 20, center.z);
    this.camera.lookAt(target);
    this.camera.fov = 55;
    this.camera.updateProjectionMatrix();
  }
}
