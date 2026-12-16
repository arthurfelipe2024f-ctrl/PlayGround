import * as THREE from 'three';
import { clamp, damp, lerp, TAU } from '../core/utils.js';

export const VEHICLE_DEFS = {
  sedan: { name: 'Vice Sedan', kind: 'car', maxSpeed: 42, accel: 15, brake: 26, turn: 1.55, grip: 7.5, length: 4.5, width: 1.95, height: 1.45, mass: 1.2, price: 12000, fuelUse: .20 },
  sports: { name: 'Comet GT', kind: 'car', maxSpeed: 60, accel: 24, brake: 32, turn: 1.85, grip: 8.5, length: 4.4, width: 2.0, height: 1.15, mass: 1.0, price: 48000, fuelUse: .32 },
  suv: { name: 'Bravado SUV', kind: 'car', maxSpeed: 38, accel: 12, brake: 22, turn: 1.35, grip: 6.5, length: 4.9, width: 2.1, height: 1.85, mass: 1.6, price: 24000, fuelUse: .26 },
  truck: { name: 'Caminhão de Carga', kind: 'car', maxSpeed: 27, accel: 7, brake: 16, turn: .95, grip: 5.5, length: 7.2, width: 2.4, height: 3.0, mass: 3.2, price: 36000, fuelUse: .45 },
  motorcycle: { name: 'NRG 900', kind: 'bike', maxSpeed: 54, accel: 27, brake: 30, turn: 2.3, grip: 9.5, length: 2.2, width: .8, height: 1.3, mass: .5, price: 18000, fuelUse: .16 },
  boat: { name: 'Lancha Coral', kind: 'boat', maxSpeed: 32, accel: 9, brake: 12, turn: 1.15, grip: 2.6, length: 7, width: 2.6, height: 2.4, mass: 1.5, price: 30000, fuelUse: .35 },
  heli: { name: 'Maverick', kind: 'heli', maxSpeed: 42, accel: 12, brake: 10, turn: 1.25, grip: 2, length: 8, width: 2.6, height: 2.8, mass: 1.4, price: 120000, fuelUse: .5 },
};

const WHEEL_GEO = new THREE.CylinderGeometry(.36, .36, .26, 12);
WHEEL_GEO.rotateZ(Math.PI / 2);
const RIM_GEO = new THREE.CylinderGeometry(.18, .18, .28, 8);
RIM_GEO.rotateZ(Math.PI / 2);
const TIRE_MAT = new THREE.MeshStandardMaterial({ color: 0x141416, roughness: .85 });
const RIM_MAT = new THREE.MeshStandardMaterial({ color: 0xc8ccd0, roughness: .3, metalness: .9 });

function glassMat() { return new THREE.MeshStandardMaterial({ color: 0x16222c, roughness: .08, metalness: .8, transparent: true, opacity: .82 }); }
function lightMat(color) { return new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 1.4, roughness: .4 }); }

export function makeVehicleMesh(type, color = 0xd94a4a, opts = {}) {
  const def = VEHICLE_DEFS[type];
  const g = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({ color, roughness: .35, metalness: .55 });
  const trimMat = new THREE.MeshStandardMaterial({ color: 0x15171b, roughness: .6, metalness: .3 });
  const glass = glassMat();
  const wheels = [];
  const frontWheels = [];
  let wheelRadius = .36;

  if (def.kind === 'car') {
    const L = def.length, W = def.width, H = def.height;
    const body = new THREE.Mesh(new THREE.BoxGeometry(W, H * .48, L), bodyMat);
    body.position.y = .55 + H * .1; body.castShadow = true; g.add(body);
    // hood + trunk taper
    const hood = new THREE.Mesh(new THREE.BoxGeometry(W * .94, H * .28, L * .3), bodyMat);
    hood.position.set(0, .58 + H * .28, L * .32); hood.castShadow = true; g.add(hood);
    const cabin = new THREE.Mesh(new THREE.BoxGeometry(W * .82, H * .42, L * .42), bodyMat);
    cabin.position.set(0, .72 + H * .45, -L * .04); cabin.castShadow = true; g.add(cabin);
    const wind = new THREE.Mesh(new THREE.BoxGeometry(W * .84, H * .3, L * .4), glass);
    wind.position.set(0, .76 + H * .47, -L * .04); g.add(wind);
    const roof = new THREE.Mesh(new THREE.BoxGeometry(W * .8, .08, L * .3), bodyMat);
    roof.position.set(0, .95 + H * .45, -L * .06); g.add(roof);
    // bumpers
    const fb = new THREE.Mesh(new THREE.BoxGeometry(W * .98, .22, .3), trimMat); fb.position.set(0, .45, L / 2 - .05); g.add(fb);
    const rb = new THREE.Mesh(new THREE.BoxGeometry(W * .98, .22, .3), trimMat); rb.position.set(0, .45, -L / 2 + .05); g.add(rb);
    // lights
    const hl = new THREE.Mesh(new THREE.BoxGeometry(.42, .16, .08), lightMat(0xfff3cf));
    hl.position.set(-W * .3, .62, L / 2 - .01); g.add(hl);
    const hr = hl.clone(); hr.position.x = W * .3; g.add(hr);
    const tl = new THREE.Mesh(new THREE.BoxGeometry(.38, .14, .06), lightMat(0xff2a2a));
    tl.position.set(-W * .32, .64, -L / 2 + .01); g.add(tl);
    const tr = tl.clone(); tr.position.x = W * .32; g.add(tr);
    // plate
    const plate = new THREE.Mesh(new THREE.BoxGeometry(.5, .16, .03), new THREE.MeshStandardMaterial({ color: 0xe8e8e0 }));
    plate.position.set(0, .4, -L / 2 - .015); g.add(plate);
    // mirrors
    for (const s of [-1, 1]) {
      const mir = new THREE.Mesh(new THREE.BoxGeometry(.1, .1, .22), trimMat);
      mir.position.set(s * (W / 2 + .08), .85 + H * .35, L * .12); g.add(mir);
    }
    if (type === 'sports') {
      const spoiler = new THREE.Mesh(new THREE.BoxGeometry(W * .9, .06, .35), trimMat);
      spoiler.position.set(0, .82 + H * .5, -L * .46); g.add(spoiler);
      for (const s of [-1, 1]) {
        const post = new THREE.Mesh(new THREE.BoxGeometry(.06, .2, .1), trimMat);
        post.position.set(s * W * .3, .72 + H * .45, -L * .46); g.add(post);
      }
    }
    if (type === 'suv') {
      const rack = new THREE.Mesh(new THREE.BoxGeometry(W * .7, .08, L * .4), trimMat);
      rack.position.set(0, 1.0 + H * .45, -L * .02); g.add(rack);
    }
    if (type === 'truck') {
      const box = new THREE.Mesh(new THREE.BoxGeometry(W, H * 1.1, L * .55), new THREE.MeshStandardMaterial({ color: 0xd8d4c8, roughness: .7 }));
      box.position.set(0, .9 + H * .45, -L * .18); box.castShadow = true; g.add(box);
    }
    wheelRadius = .36;
    const wx = W / 2 - .12, wz = L * .31;
    for (const [sx, sz, front] of [[-1, 1, true], [1, 1, true], [-1, -1, false], [1, -1, false]]) {
      const pivot = new THREE.Group();
      pivot.position.set(sx * wx, wheelRadius, sz * wz);
      const wheel = new THREE.Mesh(WHEEL_GEO, TIRE_MAT);
      wheel.castShadow = true;
      const rim = new THREE.Mesh(RIM_GEO, RIM_MAT);
      wheel.add(rim);
      pivot.add(wheel);
      g.add(pivot);
      wheels.push(wheel);
      if (front) frontWheels.push(pivot);
    }
  } else if (def.kind === 'bike') {
    const bodyMat2 = new THREE.MeshStandardMaterial({ color, roughness: .3, metalness: .7 });
    const body = new THREE.Mesh(new THREE.BoxGeometry(.4, .4, 1.4), bodyMat2);
    body.position.y = .72; body.castShadow = true; g.add(body);
    const tank = new THREE.Mesh(new THREE.BoxGeometry(.44, .34, .6), bodyMat2);
    tank.position.set(0, .92, .1); g.add(tank);
    const seat = new THREE.Mesh(new THREE.BoxGeometry(.34, .16, .6), trimMat);
    seat.position.set(0, .92, -.45); g.add(seat);
    const fork = new THREE.Mesh(new THREE.BoxGeometry(.12, .9, .12), RIM_MAT);
    fork.position.set(0, .62, .8); fork.rotation.x = -.25; g.add(fork);
    // rider silhouette
    const rider = new THREE.Mesh(new THREE.BoxGeometry(.4, .7, .3), new THREE.MeshStandardMaterial({ color: 0x22252c }));
    rider.position.set(0, 1.35, -.15); g.add(rider);
    const helmet = new THREE.Mesh(new THREE.SphereGeometry(.19, 8, 6), new THREE.MeshStandardMaterial({ color: 0xff3d81, metalness: .4, roughness: .3 }));
    helmet.position.set(0, 1.78, -.1); g.add(helmet);
    wheelRadius = .42;
    for (const sz of [.82, -.82]) {
      const pivot = new THREE.Group(); pivot.position.set(0, wheelRadius, sz);
      const wheel = new THREE.Mesh(WHEEL_GEO, TIRE_MAT); wheel.scale.set(.6, 1.2, 1.2); wheel.castShadow = true;
      pivot.add(wheel); g.add(pivot); wheels.push(wheel);
      if (sz > 0) frontWheels.push(pivot);
    }
    const hl = new THREE.Mesh(new THREE.BoxGeometry(.2, .14, .06), lightMat(0xfff3cf));
    hl.position.set(0, .95, .92); g.add(hl);
    const tl = new THREE.Mesh(new THREE.BoxGeometry(.18, .1, .05), lightMat(0xff2a2a));
    tl.position.set(0, .9, -.92); g.add(tl);
  } else if (def.kind === 'boat') {
    const hullMat = new THREE.MeshStandardMaterial({ color, roughness: .35, metalness: .2 });
    const hull = new THREE.Mesh(new THREE.CylinderGeometry(1.5, .9, 7, 8, 1), hullMat);
    hull.rotation.x = Math.PI / 2; hull.scale.set(1, 1, .55);
    hull.position.y = .9; hull.castShadow = true; g.add(hull);
    const bow = new THREE.Mesh(new THREE.ConeGeometry(1.2, 2.6, 8), hullMat);
    bow.rotation.x = Math.PI / 2; bow.scale.set(1, .5, 1);
    bow.position.set(0, .85, 4.4); g.add(bow);
    const deck = new THREE.Mesh(new THREE.BoxGeometry(2.6, .22, 5.6), new THREE.MeshStandardMaterial({ color: 0xd8cfbc, roughness: .8 }));
    deck.position.y = 1.6; g.add(deck);
    const cabin = new THREE.Mesh(new THREE.BoxGeometry(2, 1.5, 2.4), new THREE.MeshStandardMaterial({ color: 0xf0ebe0, roughness: .7 }));
    cabin.position.set(0, 2.4, -.4); g.add(cabin);
    const glassB = new THREE.Mesh(new THREE.BoxGeometry(2.04, .7, 2.0), glass);
    glassB.position.set(0, 2.55, -.4); g.add(glassB);
    const motor = new THREE.Mesh(new THREE.BoxGeometry(.8, .9, .6), trimMat);
    motor.position.set(0, 1.4, -3.6); g.add(motor);
    const hl = new THREE.Mesh(new THREE.BoxGeometry(.4, .2, .1), lightMat(0xfff3cf));
    hl.position.set(0, 1.8, 4.3); g.add(hl);
    // wake plane
    const wake = new THREE.Mesh(new THREE.PlaneGeometry(5, 14), new THREE.MeshBasicMaterial({ color: 0xcfeff5, transparent: true, opacity: 0, depthWrite: false }));
    wake.rotation.x = -Math.PI / 2; wake.position.set(0, .15, -8); g.add(wake);
    g.userData.wake = wake;
  } else if (def.kind === 'heli') {
    const bodyMat3 = new THREE.MeshStandardMaterial({ color, roughness: .3, metalness: .6 });
    const body = new THREE.Mesh(new THREE.SphereGeometry(1.4, 10, 8), bodyMat3);
    body.scale.set(1, .9, 1.7); body.position.y = 2.2; body.castShadow = true; g.add(body);
    const cabin = new THREE.Mesh(new THREE.SphereGeometry(1.1, 10, 8), glass);
    cabin.scale.set(1, .85, 1.2); cabin.position.set(0, 2.3, .7); g.add(cabin);
    const tail = new THREE.Mesh(new THREE.BoxGeometry(.5, .5, 5), bodyMat3);
    tail.position.set(0, 2.2, -4); g.add(tail);
    const tailFin = new THREE.Mesh(new THREE.BoxGeometry(.15, 1.6, .8), bodyMat3);
    tailFin.position.set(0, 2.9, -6.2); g.add(tailFin);
    const rotor = new THREE.Mesh(new THREE.BoxGeometry(9, .08, .5), trimMat);
    rotor.position.set(0, 3.4, 0); g.add(rotor);
    const rotor2 = rotor.clone(); rotor2.rotation.y = Math.PI / 2; g.add(rotor2);
    g.userData.rotor = rotor;
    const tailRotor = new THREE.Mesh(new THREE.BoxGeometry(.08, 2.2, .2), trimMat);
    tailRotor.position.set(.3, 2.9, -6.2); g.add(tailRotor);
    g.userData.tailRotor = tailRotor;
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(.12, .14, .6, 6), trimMat);
    mast.position.y = 3.15; g.add(mast);
    for (const s of [-1, 1]) {
      const skid = new THREE.Mesh(new THREE.BoxGeometry(.12, .12, 3.4), trimMat);
      skid.position.set(s * 1.1, .25, 0); g.add(skid);
      const strut = new THREE.Mesh(new THREE.BoxGeometry(.1, .9, .1), trimMat);
      strut.position.set(s * .9, .7, .8); g.add(strut);
    }
    const hl = new THREE.Mesh(new THREE.BoxGeometry(.3, .25, .2), lightMat(0xfff3cf));
    hl.position.set(0, 2.0, 1.9); g.add(hl);
  }

  // police livery
  if (opts.police) {
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(def.width * 1.01, .35, def.length * .55), new THREE.MeshStandardMaterial({ color: 0x1b2a4a, roughness: .5 }));
    stripe.position.y = .78; g.add(stripe);
    const bar = new THREE.Mesh(new THREE.BoxGeometry(.9, .16, .3), new THREE.MeshStandardMaterial({ color: 0x111318, emissive: 0x220000 }));
    bar.position.set(0, 1.42, -.1); g.add(bar);
    const red = new THREE.Mesh(new THREE.BoxGeometry(.4, .14, .28), new THREE.MeshStandardMaterial({ color: 0xff2020, emissive: 0xff2020, emissiveIntensity: 2 }));
    red.position.set(-.22, 1.44, -.1); g.add(red);
    const blue = new THREE.Mesh(new THREE.BoxGeometry(.4, .14, .28), new THREE.MeshStandardMaterial({ color: 0x2050ff, emissive: 0x2050ff, emissiveIntensity: 2 }));
    blue.position.set(.22, 1.44, -.1); g.add(blue);
    g.userData.policeRed = red; g.userData.policeBlue = blue;
  }

  g.userData.wheels = wheels;
  g.userData.frontWheels = frontWheels;
  g.userData.wheelRadius = wheelRadius;
  g.userData.bodyMat = bodyMat;
  return g;
}

export class Vehicle {
  constructor(scene, world, type, color, opts = {}) {
    this.scene = scene;
    this.world = world;
    this.type = type;
    this.def = VEHICLE_DEFS[type];
    this.color = color;
    this.mesh = makeVehicleMesh(type, color, opts);
    this.scene.add(this.mesh);
    this.position = new THREE.Vector3();
    this.heading = 0;
    this.speed = 0;
    this.velocity = new THREE.Vector3();
    this.steer = 0;
    this.health = 1000;
    this.maxHealth = 1000;
    this.fuel = 100;
    this.occupied = false;
    this.driver = null;
    this.damage = 0;
    this.wheelSpin = 0;
    this.smokeTime = 0;
    this.siren = false;
    this.sirenPhase = 0;
    this.police = !!opts.police;
    this.engineOn = true;
    this.airborne = false;
    this.vy = 0;
    this.altitude = 0;
    this.camYaw = 0;
    this.camPitch = .12;
    this.camShake = 0;
    this.lastCrash = 0;
    this.headlight = null;
    this.headlightTarget = null;
    this._buildHeadlights();
    this._buildSmoke();
    this.sync(0);
  }

  _buildHeadlights() {
    if (this.def.kind === 'heli') return;
    this.headlight = new THREE.SpotLight(0xfff0cc, 0, 70, .55, .45, 1.1);
    this.headlight.position.set(0, .8, this.def.length * .4);
    this.headlight.target.position.set(0, -1, 30);
    this.mesh.add(this.headlight);
    this.mesh.add(this.headlight.target);
  }

  _buildSmoke() {
    const c = document.createElement('canvas'); c.width = c.height = 64;
    const ctx = c.getContext('2d');
    const grd = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
    grd.addColorStop(0, 'rgba(80,80,80,.55)'); grd.addColorStop(1, 'rgba(60,60,60,0)');
    ctx.fillStyle = grd; ctx.fillRect(0, 0, 64, 64);
    const tex = new THREE.CanvasTexture(c);
    this.smokeSprites = [];
    for (let i = 0; i < 4; i++) {
      const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, opacity: 0 }));
      s.scale.set(2.5, 2.5, 1);
      this.scene.add(s);
      this.smokeSprites.push(s);
    }
  }

  place(x, z, heading = 0, y = null) {
    this.position.set(x, y ?? (this.def.kind === 'boat' ? -0.1 : 0.12), z);
    this.heading = heading;
    this.velocity.set(0, 0, 0);
    this.speed = 0;
    this.sync(0);
  }

  get forward() { return new THREE.Vector3(Math.sin(this.heading), 0, Math.cos(this.heading)); }
  get right() { return new THREE.Vector3(Math.cos(this.heading), 0, -Math.sin(this.heading)); }
  get speedKmh() { return Math.abs(this.speed) * 3.6; }

  update(dt, controls, game, driven = false) {
    const def = this.def;
    const c = controls || { throttle: 0, steer: 0, brake: 0, handbrake: false, ascend: 0 };
    this.lastCrash = Math.max(0, this.lastCrash - dt);
    this.camShake = Math.max(0, this.camShake - dt * 2);

    if (this.fuel <= 0) { c.throttle = 0; this.engineOn = false; } else this.engineOn = true;

    if (def.kind === 'heli') this._updateHeli(dt, c, game, driven);
    else if (def.kind === 'boat') this._updateBoat(dt, c, game, driven);
    else this._updateCar(dt, c, game, driven);

    if (this.def.kind !== 'heli') {
      this._resolveBuildings(game);
      this._resolveWater();
    }
    this._updateDamage(dt, game);
    this._updateLights(dt, game);
    this.sync(dt);
    if (driven) {
      this.fuel = Math.max(0, this.fuel - def.fuelUse * dt * (.4 + Math.abs(this.speed) / def.maxSpeed));
      game.audio.setEngine(true, this.speed, Math.abs(c.throttle), def.kind === 'heli' ? 'heli' : def.kind === 'boat' ? 'boat' : def.kind === 'bike' ? 'bike' : 'car');
      if (this.speed > 12) game.audio.setSqueal(Math.max(0, Math.abs(this.steer) * Math.abs(this.speed) / def.maxSpeed - .55));
      else game.audio.setSqueal(0);
    }
    this.updateSmoke(dt);
  }

  _updateCar(dt, c, game, driven) {
    const def = this.def;
    const onGrass = false;
    const maxSpeed = def.maxSpeed * (this.health < 250 ? .65 : 1) * (1 - this.damage * .15);
    let throttle = clamp(c.throttle, -1, 1);
    // reverse is weaker
    if (throttle < 0) throttle *= .55;
    const fwd = this.forward, right = this.right;
    let vF = this.velocity.dot(fwd);
    let vR = this.velocity.dot(right);
    const speedAbs = Math.abs(vF);

    const accel = def.accel * (this.engineOn ? 1 : 0);
    if (c.throttle > 0) vF += accel * throttle * dt;
    else if (c.throttle < 0) vF += accel * throttle * dt;
    if (c.brake > 0) {
      const b = Math.sign(vF) * Math.min(Math.abs(vF), def.brake * dt);
      vF -= b;
    }
    // drag + rolling resistance
    vF -= vF * (0.35 + Math.abs(vF) * 0.012) * dt;
    if (c.handbrake) vF -= Math.sign(vF) * Math.min(Math.abs(vF), 8 * dt);
    vF = clamp(vF, -maxSpeed * .4, maxSpeed);

    const grip = c.handbrake ? def.grip * .12 : def.grip;
    vR *= Math.exp(-grip * dt);

    // steering
    const steerTarget = clamp(c.steer, -1, 1);
    this.steer = damp(this.steer, steerTarget, 10, dt);
    const speedFactor = clamp(speedAbs / 7, 0, 1);
    const turnRate = def.turn * (1 - clamp(speedAbs / maxSpeed, 0, 1) * .45);
    const dirSign = vF >= 0 ? 1 : -1;
    this.heading += this.steer * turnRate * speedFactor * dirSign * dt * 2.2;
    this.heading = (this.heading + TAU) % TAU;

    // recompose velocity
    const nf = this.forward, nr = this.right;
    this.velocity.copy(nf).multiplyScalar(vF).addScaledVector(nr, vR);
    this.speed = vF;
    this.position.addScaledVector(this.velocity, dt);
    this.position.y = 0.12;

    // wheel spin
    this.wheelSpin += vF * dt / .36;
    // body lean
    const body = this.mesh;
    const targetRoll = -this.steer * speedFactor * .06 * (def.kind === 'bike' ? 4 : 1);
    body.rotation.z = damp(body.rotation.z, targetRoll, 8, dt);
    body.rotation.x = damp(body.rotation.x, -clamp(vF / maxSpeed, -1, 1) * .015, 6, dt);
    body.position.y = .03 + Math.sin(this.wheelSpin * .7) * .01 * clamp(speedAbs / 20, 0, 1);
  }

  _updateBoat(dt, c, game, driven) {
    const def = this.def;
    const inWater = this.world.isWater(this.position.x, this.position.z);
    let throttle = clamp(c.throttle, -1, 1);
    if (!inWater) throttle *= .2;
    this.speed += throttle * def.accel * dt;
    this.speed -= this.speed * .55 * dt;
    if (c.brake > 0) this.speed -= Math.sign(this.speed) * Math.min(Math.abs(this.speed), def.brake * dt);
    this.speed = clamp(this.speed, -def.maxSpeed * .3, def.maxSpeed);
    this.steer = damp(this.steer, clamp(c.steer, -1, 1), 5, dt);
    this.heading += this.steer * def.turn * dt * clamp(Math.abs(this.speed) / 8, 0, 1) * (this.speed >= 0 ? 1 : -1);
    this.velocity.copy(this.forward).multiplyScalar(this.speed);
    this.position.addScaledVector(this.velocity, dt);
    this.position.y = -0.28 + Math.sin(performance.now() * .002) * .06 + Math.abs(this.speed) * .004;
    this.mesh.rotation.z = damp(this.mesh.rotation.z, -this.steer * .12, 4, dt);
    this.mesh.rotation.x = damp(this.mesh.rotation.x, Math.sin(performance.now() * .0015) * .02, 4, dt);
    const wake = this.mesh.userData.wake;
    if (wake) {
      wake.material.opacity = clamp(Math.abs(this.speed) / 12, 0, 1) * .5;
      wake.scale.setScalar(1 + Math.abs(this.speed) * .05);
    }
    // spray particles occasionally
    if (Math.abs(this.speed) > 8 && Math.random() < dt * 18) {
      game.spawnWaterSpray(this.position, this.velocity);
    }
  }

  _updateHeli(dt, c, game, driven) {
    const def = this.def;
    // altitude
    const ascend = clamp(c.ascend || 0, -1, 1);
    this.vy += ascend * 14 * dt;
    this.vy -= 4.5 * dt; // gravity-ish
    this.vy *= Math.exp(-1.8 * dt);
    this.altitude = Math.max(0, this.altitude + this.vy * dt);
    // horizontal
    const fwd = this.forward;
    let accel = 0;
    if (c.throttle > 0) accel = def.accel;
    else if (c.throttle < 0) accel = -def.accel * .6;
    this.speed += accel * dt;
    this.speed -= this.speed * .7 * dt;
    this.speed = clamp(this.speed, -def.maxSpeed * .4, def.maxSpeed);
    this.steer = damp(this.steer, clamp(c.steer, -1, 1), 4, dt);
    this.heading += this.steer * def.turn * dt * (0.4 + Math.abs(this.speed) / def.maxSpeed);
    this.velocity.copy(fwd).multiplyScalar(this.speed);
    this.position.addScaledVector(this.velocity, dt);
    const ground = this.world.groundHeightAt(this.position.x, this.position.z);
    this.position.y = ground + this.altitude;
    this.mesh.rotation.z = damp(this.mesh.rotation.z, -this.steer * .18, 4, dt);
    this.mesh.rotation.x = damp(this.mesh.rotation.x, -this.speed / def.maxSpeed * .18, 4, dt);
    const rotor = this.mesh.userData.rotor, tailRotor = this.mesh.userData.tailRotor;
    if (rotor) rotor.rotation.y += dt * 28;
    if (tailRotor) tailRotor.rotation.x += dt * 40;
    if (this.altitude < .4 && Math.abs(this.speed) < 3) this.position.y = ground + .05;
    if (this.altitude < 2 && this.speed > 6) this.camShake = Math.max(this.camShake, .2);
    // rotor wash dust
    if (this.altitude < 6 && Math.random() < dt * 30) game.spawnDust(this.position, this.altitude < 1 ? 2 : 1);
  }

  _resolveBuildings(game) {
    const def = this.def;
    const halfL = def.length * .42;
    const radius = def.width * .52;
    const fwd = this.forward;
    for (const off of [halfL, -halfL]) {
      const px = this.position.x + fwd.x * off;
      const pz = this.position.z + fwd.z * off;
      const list = this.world.collidersNear(px, pz, radius + 1);
      for (const b of list) {
        if (this.position.y > b.h) continue;
        const cx = clamp(px, b.minX, b.maxX), cz = clamp(pz, b.minZ, b.maxZ);
        let dx = px - cx, dz = pz - cz;
        let d2 = dx * dx + dz * dz;
        if (d2 < radius * radius) {
          let nx, nz, pen;
          if (d2 < 1e-6) {
            const edges = [
              [px - b.minX, -1, 0], [b.maxX - px, 1, 0], [pz - b.minZ, 0, -1], [b.maxZ - pz, 0, 1],
            ].sort((a, c) => a[0] - c[0]);
            nx = edges[0][1]; nz = edges[0][2]; pen = edges[0][0] + radius;
          } else {
            const d = Math.sqrt(d2);
            nx = dx / d; nz = dz / d; pen = radius - d;
          }
          this.position.x += nx * pen; this.position.z += nz * pen;
          const impact = Math.abs(this.speed);
          if (impact > 3 && this.lastCrash <= 0) {
            this.lastCrash = .35;
            this.damage = Math.min(.6, this.damage + impact * .006);
            this.health -= impact * 7;
            this.speed *= .25;
            this.velocity.multiplyScalar(.25);
            this.camShake = Math.max(this.camShake, clamp(impact / 30, .2, 1.2));
            game.onVehicleCrash(this, impact);
          }
          this.speed *= .6;
        }
      }
    }
  }

  _resolveWater() {
    if (this.def.kind === 'boat') {
      if (!this.world.isWater(this.position.x, this.position.z)) this.speed *= .9;
      return;
    }
    if (this.world.isWater(this.position.x, this.position.z)) {
      // cars stall in deep water
      this.speed *= .7;
      this.health -= 4;
      this.damage = Math.min(.9, this.damage + .002);
    }
  }

  _updateDamage(dt, game) {
    if (this.health <= 0 && !this.exploded) {
      this.exploded = true;
      game.explodeVehicle(this);
    }
    if (this.health < 300) this.damage = Math.max(this.damage, .18);
    if (this.health < 120) this.damage = Math.max(this.damage, .32);
    // tilt when damaged
    if (this.health < 500) {
      this.mesh.rotation.z += Math.sin(performance.now() * .004) * .0006;
    }
    if (this.police) {
      this.sirenPhase += dt;
      const red = this.mesh.userData.policeRed, blue = this.mesh.userData.policeBlue;
      if (red && blue) {
        const on = Math.sin(this.sirenPhase * 9) > 0;
        red.material.emissiveIntensity = on ? 3.5 : .2;
        blue.material.emissiveIntensity = on ? .2 : 3.5;
      }
    }
  }

  _updateLights(dt, game) {
    if (!this.headlight) return;
    const night = game.world.litFactor ?? 0;
    this.headlight.intensity = damp(this.headlight.intensity, (night > .2 || game.weather?.rain > .3) ? 3.2 : 0, 4, dt);
  }

  updateSmoke(dt) {
    if (!this.smokeSprites) return;
    this.smokeTime += dt;
    const damaged = this.health < 400;
    for (let i = 0; i < this.smokeSprites.length; i++) {
      const s = this.smokeSprites[i];
      if (!damaged) { s.material.opacity = 0; continue; }
      const t = (this.smokeTime * .6 + i / this.smokeSprites.length) % 1;
      const fwd = this.forward;
      s.position.set(
        this.position.x - fwd.x * this.def.length * .35 + (Math.random() - .5) * .4,
        this.position.y + .8 + t * 3.5,
        this.position.z - fwd.z * this.def.length * .35 + (Math.random() - .5) * .4
      );
      s.material.opacity = (1 - t) * .4;
      s.scale.setScalar(1 + t * 3);
    }
  }

  sync(dt) {
    this.mesh.position.copy(this.position);
    this.mesh.rotation.y = this.heading;
    const wheels = this.mesh.userData.wheels || [];
    const radius = this.mesh.userData.wheelRadius || .36;
    this.wheelSpin = (this.wheelSpin || 0) + this.speed * dt / radius;
    for (const w of wheels) w.rotation.x = this.wheelSpin;
    const front = this.mesh.userData.frontWheels || [];
    for (const p of front) p.rotation.y = this.steer * .5;
    // health tint
    const bm = this.mesh.userData.bodyMat;
    if (bm) {
      bm.color.offsetHSL(0, 0, 0);
    }
  }

  applyDamage(n, game) {
    this.health -= n;
    this.damage = clamp(this.damage + n / 2500, 0, .9);
    this.camShake = Math.max(this.camShake, .3);
    if (this.health <= 0 && !this.exploded) {
      this.exploded = true;
      game.explodeVehicle(this);
    }
  }

  updateCamera(dt, camera, game, input) {
    const def = this.def;
    const look = game.ui.blocking ? { dx: 0, dy: 0 } : input.takeLook();
    const sens = game.settings.sensitivity ?? .0024;
    this.camYaw -= look.dx * sens;
    this.camPitch = clamp(this.camPitch - look.dy * sens, -.35, .8);
    // auto-center behind vehicle while moving
    if (Math.abs(look.dx) < .5) {
      this.camYaw = damp(this.camYaw, 0, Math.abs(this.speed) > 3 ? 2.2 : .6, dt);
    }
    const yaw = this.heading + this.camYaw;
    const baseDist = def.kind === 'heli' ? 14 : def.kind === 'boat' ? 11 : def.kind === 'bike' ? 6.5 : 7.4;
    const dist = baseDist + clamp(Math.abs(this.speed) / def.maxSpeed, 0, 1) * 2.5;
    const pivot = new THREE.Vector3(this.position.x, this.position.y + (def.kind === 'heli' ? 3 : 1.4), this.position.z);
    const cosP = Math.cos(this.camPitch), sinP = Math.sin(this.camPitch);
    const dir = new THREE.Vector3(-Math.sin(yaw) * cosP, sinP, -Math.cos(yaw) * cosP);
    let desired = pivot.clone().addScaledVector(dir, -dist).add(new THREE.Vector3(0, 1.1 + dist * .08, 0));
    // collision clamp
    const from = pivot;
    const to = desired;
    const d = to.clone().sub(from); const len = d.length(); d.normalize();
    let best = len;
    const list = this.world.collidersNear((from.x + to.x) / 2, (from.z + to.z) / 2, len + 5);
    for (const b of list) {
      const t = this._rayBox(from, d, b);
      if (t !== null && t < best) best = t;
    }
    if (best < len) desired = from.clone().addScaledVector(d, Math.max(1.2, best - .4));
    camera.position.lerp(desired, clamp(dt * 6, 0, 1));
    const lookAt = pivot.clone().add(new THREE.Vector3(-Math.sin(yaw) * 6, .2, -Math.cos(yaw) * 6));
    if (this.camShake > 0) {
      lookAt.x += (Math.random() - .5) * this.camShake * .4;
      lookAt.y += (Math.random() - .5) * this.camShake * .4;
    }
    camera.lookAt(lookAt);
    camera.fov = damp(camera.fov, 66 + clamp(Math.abs(this.speed) / def.maxSpeed, 0, 1) * 14, 4, dt);
    camera.updateProjectionMatrix();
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

  exitPosition() {
    const right = this.right;
    const side = 1.8 + this.def.width * .3;
    return new THREE.Vector3(this.position.x + right.x * side, 0.12, this.position.z + right.z * side);
  }

  destroy() {
    this.scene.remove(this.mesh);
    for (const s of this.smokeSprites || []) this.scene.remove(s);
  }
}

export function createVehicleAt(world, scene, type, x, z, heading, color, opts) {
  const v = new Vehicle(scene, world, type, color, opts);
  v.place(x, z, heading);
  return v;
}
