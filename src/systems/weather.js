import * as THREE from 'three';
import { clamp, damp, rand, pick, TAU } from '../core/utils.js';

const TYPES = {
  clear: { label: 'CÉU LIMPO', rain: 0, wind: .22, fog: .0015, temp: 30, dur: [100, 190] },
  cloudy: { label: 'NUBLADO', rain: 0, wind: .35, fog: .002, temp: 27, dur: [80, 150] },
  rain: { label: 'CHUVA', rain: .55, wind: .5, fog: .0028, temp: 24, dur: [70, 140] },
  storm: { label: 'TEMPESTADE', rain: 1, wind: .85, fog: .0038, temp: 22, dur: [60, 110] },
  fog: { label: 'NEVOEIRO', rain: .05, wind: .15, fog: .0055, temp: 23, dur: [60, 100] },
  hurricane: { label: 'FURACÃO TROPICAL', rain: 1, wind: 1.4, fog: .0045, temp: 21, dur: [45, 70] },
};

export class Weather {
  constructor(scene, world, audio) {
    this.scene = scene;
    this.world = world;
    this.audio = audio;
    this.type = 'clear';
    this.target = TYPES.clear;
    this.rain = 0;
    this.wind = .22;
    this.fog = .0015;
    this.temp = 30;
    this.timer = 120;
    this.flash = 0;
    this.lightningTimer = rand(8, 18);
    this.buildRain();
    this.buildLightning();
    this.lastNotified = '';
  }

  buildRain() {
    this.dropCount = 1500;
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(this.dropCount * 6);
    const speeds = new Float32Array(this.dropCount);
    for (let i = 0; i < this.dropCount; i++) {
      const x = rand(-70, 70), y = rand(0, 60), z = rand(-70, 70);
      positions[i * 6] = x; positions[i * 6 + 1] = y; positions[i * 6 + 2] = z;
      positions[i * 6 + 3] = x; positions[i * 6 + 4] = y - 1.6; positions[i * 6 + 5] = z;
      speeds[i] = rand(38, 62);
    }
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    this.rainSpeeds = speeds;
    this.rainMat = new THREE.LineBasicMaterial({ color: 0xaac8dd, transparent: true, opacity: 0, depthWrite: false });
    this.rainMesh = new THREE.LineSegments(geo, this.rainMat);
    this.rainMesh.frustumCulled = false;
    this.rainMesh.visible = false;
    this.scene.add(this.rainMesh);
    this.rainPositions = positions;
  }

  buildLightning() {
    this.lightningLight = new THREE.DirectionalLight(0xd8e8ff, 0);
    this.scene.add(this.lightningLight);
  }

  setType(type, silent = false) {
    if (!TYPES[type]) return;
    this.type = type;
    this.target = TYPES[type];
    this.timer = rand(this.target.dur[0], this.target.dur[1]);
    if (!silent) this.lastNotified = type;
  }

  update(dt, game) {
    const player = game.player.position;
    this.timer -= dt;
    if (this.timer <= 0) {
      const options = ['clear', 'clear', 'cloudy', 'rain', 'storm', 'fog'];
      if (Math.random() < .07) options.push('hurricane');
      const next = pick(options);
      this.setType(next);
      game.ui.notify(`Clima: ${TYPES[next].label.toLowerCase()}`, next === 'hurricane' ? 'bad' : next === 'storm' ? 'warn' : '');
    }
    // smooth values
    this.rain = damp(this.rain, this.target.rain, .4, dt);
    this.wind = damp(this.wind, this.target.wind, .4, dt);
    this.fog = damp(this.fog, this.target.fog, .4, dt);
    const hour = this.world.time;
    const tempTarget = this.target.temp + Math.sin((hour - 6) / 24 * TAU) * 4 - (hour < 6 || hour > 20 ? 3 : 0);
    this.temp = damp(this.temp, tempTarget, .2, dt);
    this.world.rain = this.rain;
    this.world.wind = this.wind;
    this.world.fogDensity = this.fog;
    this.audio.setRain(this.rain);
    this.audio.setWind(this.wind);
    const distOcean = Math.abs(player.x - this.world.constructor?.oceanStart ?? 0);
    this.audio.setWaves(clamp(1 - Math.abs(player.x - 1020) / 500, .08, 1));

    // rain particles
    this.rainMesh.visible = this.rain > .03;
    if (this.rainMesh.visible) {
      this.rainMat.opacity = clamp(this.rain * .55, 0, .6);
      const arr = this.rainPositions;
      const slantX = this.wind * 6, slantZ = this.wind * 2;
      for (let i = 0; i < this.dropCount; i++) {
        const k = i * 6;
        const fall = this.rainSpeeds[i] * dt;
        arr[k + 1] -= fall; arr[k + 4] -= fall;
        arr[k] += slantX * dt; arr[k + 3] += slantX * dt;
        arr[k + 2] += slantZ * dt; arr[k + 5] += slantZ * dt;
        if (arr[k + 1] < -3) {
          const x = player.x + rand(-70, 70), z = player.z + rand(-70, 70);
          const y = player.y + rand(25, 55);
          arr[k] = x; arr[k + 1] = y; arr[k + 2] = z;
          arr[k + 3] = x - slantX * .03; arr[k + 4] = y - 1.8; arr[k + 5] = z - slantZ * .03;
        }
        // keep near player
        if (Math.abs(arr[k] - player.x) > 80) {
          const x = player.x + rand(-70, 70);
          arr[k] = x; arr[k + 3] = x;
        }
        if (Math.abs(arr[k + 2] - player.z) > 80) {
          const z = player.z + rand(-70, 70);
          arr[k + 2] = z; arr[k + 5] = z;
        }
      }
      this.rainMesh.geometry.attributes.position.needsUpdate = true;
    }

    // lightning
    if (this.type === 'storm' || this.type === 'hurricane') {
      this.lightningTimer -= dt;
      if (this.lightningTimer <= 0) {
        this.lightningTimer = rand(4, 14);
        this.flash = 1;
        this.lightningLight.position.set(player.x + rand(-100, 100), 120, player.z + rand(-100, 100));
        this.audio.playThunder();
        game.ui.flashScreen();
      }
    }
    if (this.flash > 0) {
      this.flash = Math.max(0, this.flash - dt * 5);
      this.lightningLight.intensity = this.flash * 6;
      this.world.flash = this.flash;
    } else {
      this.lightningLight.intensity = 0;
      this.world.flash = 0;
    }
  }

  get label() { return this.target.label; }
  get isStorm() { return this.type === 'storm' || this.type === 'hurricane'; }
}
