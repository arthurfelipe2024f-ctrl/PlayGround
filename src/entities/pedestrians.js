import * as THREE from 'three';
import { clamp, damp, TAU, rand, pick, randInt } from '../core/utils.js';

const SKIN = [0xe0b48c, 0xc98d62, 0x9a6440, 0x6b452c, 0xf0c8a0, 0xb87a52];
const SHIRT = [0xffffff, 0xff5d7a, 0x2ee6d6, 0x2a6f9a, 0xffcf5c, 0x22262e, 0xd8d4c8, 0x7a3a8a, 0x3f7a4a, 0xff9e4a];
const PANTS = [0x2d4a63, 0x1c1e22, 0xb8a98a, 0x4a4e58, 0xe8e4da, 0x3a2a20, 0x2a5a7a];
const HAIR = [0x17120f, 0x3a2418, 0x6b4a2a, 0xd8c8a0, 0x8a1a1a, 0x2a2a2a];

const NAMES = ['Rafa', 'Bianca', 'Zeca', 'Lola', 'Tuca', 'Nanda', 'Dudu', 'Carla', 'Igor', 'Sofia', 'Mauro', 'Juju', 'Beto', 'Nina', 'Caio', 'Vivi', 'Dênis', 'Rita', 'Léo', 'Paula', 'Tati', 'Rui', 'Cacá', 'Malu', 'Bia', 'Zé', 'Lu', 'Gui', 'Sandra', 'Tião'];
const JOBS = ['turista', 'vendedor de água', 'músico de rua', 'garçom', 'salva-vidas', 'motorista de app', 'personal trainer', 'cabelereira', 'estudante', 'fotógrafo', 'vendedor de açaí', 'barman', 'dançarina', 'policial de folga', 'comerciante', 'entregador'];

const LINES = {
  greet: [
    'E aí, beleza?', 'Boa! Tudo certo?', 'Opa, cuidado aí na rua.', 'Fala, mano.', 'Oi! Tudo bem?',
    'Mais um dia lindo em Vice Shores, né?', 'Tá procurando alguma coisa?', 'Relaxa, eu não vi nada.',
  ],
  night: [
    'A noite aqui é outra história…', 'Depois das dez essa cidade vira um filme.', 'Cuidado com o que faz depois do escuro.',
    'Já viu o neon da Ocean Drive à noite? É outro mundo.',
  ],
  rain: [
    'Essa chuva não para mais…', 'Tempestade chegando, melhor se abrigar.', 'Quando chove assim, o mar fica furioso.',
    'Sorte que o bar do Zé tá aberto.',
  ],
  beach: [
    'Já foi na praia hoje? A água tá morna.', 'Cuidado com o sol, tá queimando.', 'A maré tá subindo rápido.',
    'Vi um cara de jet ski quase bater no píer.',
  ],
  downtown: [
    'O trânsito tá um caos hoje.', 'Essa cidade não para nunca.', 'Todo mundo correndo atrás de dinheiro.',
    'Já viu os preços dos apartamentos? Assustador.',
  ],
  favela: [
    'Aqui a gente se vira, né?', 'Cuidado com quem você olha.', 'O morro tem suas regras.',
    'Se precisar de algo, pergunta pro Rafa.',
  ],
  polite: [
    'Se precisar de ajuda, é só falar.', 'A cidade é grande, mas todo mundo se conhece.', 'Você é novo por aqui?',
  ],
  flee: ['Corre!', 'Sai daqui!', 'A polícia vem aí!', 'Ele tá armado!', 'Meu Deus!'],
  hit: ['Ai! Olha por onde anda!', 'Tá maluco?', 'Cuidado, cara!', 'Isso doeu!'],
  cop: ['A polícia tá atrás de você!', 'Você tá com estrelas, hein?', 'Melhor se entregar.'],
  lost: ['Precisa de informação?', 'Se tá perdido, o mapa é teu amigo.', 'A praia é pra lá.'],
};

export class Pedestrians {
  constructor(scene, world, count = 36) {
    this.scene = scene;
    this.world = world;
    this.count = count;
    this.list = [];
    this.parts = {};
    this.dummy = new THREE.Object3D();
    this.matrix = new THREE.Matrix4();
    this.local = new THREE.Matrix4();
    this.build();
  }

  build() {
    const max = 80;
    const geos = {
      head: new THREE.SphereGeometry(.17, 8, 6),
      hair: new THREE.SphereGeometry(.178, 8, 6, 0, TAU, 0, Math.PI * .56),
      torso: new THREE.BoxGeometry(.42, .58, .25),
      arm: new THREE.BoxGeometry(.11, .5, .12).translate(0, -.25, 0),
      leg: new THREE.BoxGeometry(.14, .76, .16).translate(0, -.38, 0),
    };
    const mat = new THREE.MeshStandardMaterial({ roughness: .85 });
    for (const [k, geo] of Object.entries(geos)) {
      const m = new THREE.InstancedMesh(geo, mat, max);
      m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      m.castShadow = true;
      m.frustumCulled = false;
      m.count = max;
      this.scene.add(m);
      this.parts[k] = m;
    }
    // hair uses a different material (no per-instance color needed? use colors anyway)
    this.parts.hair.material = new THREE.MeshStandardMaterial({ roughness: .9 });
    // hide all initially
    this.dummy.position.set(0, -1000, 0); this.dummy.updateMatrix();
    for (const m of Object.values(this.parts)) {
      for (let i = 0; i < max; i++) m.setMatrixAt(i, this.dummy.matrix);
    }
  }

  setCount(n) {
    this.count = clamp(n, 4, 70);
  }

  spawnNear(playerPos, existing = null) {
    let p = existing;
    let pos = null;
    for (let tries = 0; tries < 20; tries++) {
      const s = this.world.randomSidewalk();
      const d = Math.hypot(s.x - playerPos.x, s.z - playerPos.z);
      if (d < 12 || d > 190) continue;
      if (this.world.isWater(s.x, s.z)) continue;
      pos = s; break;
    }
    if (!pos) pos = { x: 930, z: 40 };
    const district = this.world.districtAt(pos.x, pos.z);
    const ped = p || { slot: this._freeSlot() };
    if (ped.slot < 0) ped.slot = 0;
    ped.position = new THREE.Vector3(pos.x, 0.12, pos.z);
    ped.home = { x: pos.x, z: pos.z };
    ped.heading = rand(0, TAU);
    ped.target = this._pickTarget(ped);
    ped.speed = rand(1.1, 1.9);
    ped.phase = rand(0, TAU);
    ped.mode = 'walk';
    ped.timer = 0;
    ped.down = false;
    ped.dead = false;
    ped.downTime = 0;
    ped.skin = new THREE.Color(pick(SKIN));
    ped.shirt = new THREE.Color(pick(SHIRT));
    ped.pants = new THREE.Color(pick(PANTS));
    ped.hairColor = new THREE.Color(pick(HAIR));
    ped.name = pick(NAMES);
    ped.job = pick(JOBS);
    ped.district = district.name;
    ped.flee = 0;
    ped.talked = 0;
    ped.greetCd = rand(2, 14);
    ped.active = true;
    ped.downRot = 0;
    return ped;
  }

  _freeSlot() {
    const used = new Set(this.list.map((p) => p.slot));
    for (let i = 0; i < 80; i++) if (!used.has(i)) return i;
    return 0;
  }

  _pickTarget(ped) {
    for (let tries = 0; tries < 12; tries++) {
      const s = this.world.randomSidewalk();
      const d = Math.hypot(s.x - ped.position.x, s.z - ped.position.z);
      if (d < 8 || d > 55) continue;
      if (this.world.isWater(s.x, s.z)) continue;
      return { x: s.x, z: s.z };
    }
    return { x: ped.position.x + rand(-8, 8), z: ped.position.z + rand(-8, 8) };
  }

  update(dt, game) {
    const playerPos = game.player.position;
    while (this.list.length < this.count) this.list.push(this.spawnNear(playerPos));
    while (this.list.length > this.count) {
      const p = this.list.pop();
      this._hide(p);
    }
    for (const ped of this.list) {
      if (!ped.active) continue;
      const dp = Math.hypot(ped.position.x - playerPos.x, ped.position.z - playerPos.z);
      if (dp > 240 && !ped.dead) {
        Object.assign(ped, this.spawnNear(playerPos, ped));
        continue;
      }
      ped.greetCd -= dt;
      if (ped.down) {
        ped.downTime += dt;
        ped.downRot = damp(ped.downRot, Math.PI / 2, 6, dt);
        if (!ped.dead && ped.downTime > 6) {
          ped.down = false; ped.downTime = 0; ped.downRot = 0;
          ped.mode = 'walk';
          ped.target = this._pickTarget(ped);
        }
        this._write(ped, dt);
        continue;
      }
      if (ped.flee > 0) {
        ped.flee -= dt;
        const away = new THREE.Vector3(ped.position.x - playerPos.x, 0, ped.position.z - playerPos.z);
        if (away.lengthSq() < .01) away.set(1, 0, 0);
        away.normalize();
        ped.target = { x: ped.position.x + away.x * 25, z: ped.position.z + away.z * 25 };
        ped.speed = 4.6;
      }
      // move toward target
      const dx = ped.target.x - ped.position.x, dz = ped.target.z - ped.position.z;
      const dist = Math.hypot(dx, dz);
      if (dist < 1.6) {
        ped.timer -= dt;
        ped.speed = 0;
        if (ped.timer <= 0) {
          ped.target = this._pickTarget(ped);
          ped.speed = rand(1.1, 1.9);
          ped.timer = rand(1, 5);
        }
        if (ped.flee <= 0) ped.mode = 'idle';
      } else {
        const h = Math.atan2(dx, dz);
        ped.heading = this._dampAngle(ped.heading, h, 5, dt);
        const vx = Math.sin(ped.heading) * ped.speed;
        const vz = Math.cos(ped.heading) * ped.speed;
        ped.position.x += vx * dt;
        ped.position.z += vz * dt;
        ped.phase += dt * (2.6 + ped.speed * 1.6);
        ped.mode = 'walk';
      }
      // greet player
      if (dp < 4.2 && ped.greetCd <= 0 && game.mode === 'foot' && !game.ui.blocking && ped.flee <= 0) {
        ped.greetCd = rand(16, 40);
        if (Math.random() < .7) {
          ped.heading = Math.atan2(playerPos.x - ped.position.x, playerPos.z - ped.position.z);
          const line = this._contextLine(ped, game);
          game.ui.speech(ped.name, line, 2.8);
        }
      }
      // avoid buildings
      const near = this.world.collidersNear(ped.position.x, ped.position.z, .6);
      for (const b of near) {
        if (ped.position.x > b.minX - .3 && ped.position.x < b.maxX + .3 && ped.position.z > b.minZ - .3 && ped.position.z < b.maxZ + .3) {
          ped.target = this._pickTarget(ped);
          ped.position.x -= Math.sin(ped.heading) * .2;
          ped.position.z -= Math.cos(ped.heading) * .2;
          break;
        }
      }
      this._write(ped, dt);
    }
    for (const [k, mesh] of Object.entries(this.parts)) {
      mesh.instanceMatrix.needsUpdate = true;
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    }
  }

  _dampAngle(a, b, lambda, dt) {
    let d = (b - a + Math.PI) % TAU - Math.PI;
    if (d < -Math.PI) d += TAU;
    return a + d * (1 - Math.exp(-lambda * dt));
  }

  _contextLine(ped, game) {
    const w = game.weather;
    if (game.state.wanted > 0 && Math.random() < .5) return pick(LINES.cop);
    if (ped.flee > 0) return pick(LINES.flee);
    if (w.rain > .35) return pick(LINES.rain);
    const hour = game.world.time;
    if (hour > 21 || hour < 5) return Math.random() < .7 ? pick(LINES.night) : pick(LINES.greet);
    const d = ped.district;
    if (d.includes('PRAIA') || d.includes('OCEAN')) return pick(LINES.beach);
    if (d.includes('CENTRO') || d.includes('MIDTOWN')) return pick(LINES.downtown);
    if (d.includes('MORRO')) return pick(LINES.favela);
    return pick(LINES.greet);
  }

  _write(ped, dt) {
    const bob = ped.down ? 0 : Math.abs(Math.sin(ped.phase)) * .035;
    const base = new THREE.Matrix4();
    base.makeTranslation(ped.position.x, ped.position.y + bob, ped.position.z);
    base.multiply(new THREE.Matrix4().makeRotationY(ped.heading));
    if (ped.down) {
      base.multiply(new THREE.Matrix4().makeRotationX(ped.downRot));
    }
    const swing = ped.down ? 0 : Math.sin(ped.phase) * (ped.mode === 'walk' ? .55 : .05);
    const armSwing = ped.down ? 0 : Math.sin(ped.phase) * (ped.mode === 'walk' ? .45 : .03);
    const parts = [
      ['head', 0, 1.62, 0, 0, 0, 0, ped.skin],
      ['hair', 0, 1.66, 0, 0, 0, 0, ped.hairColor],
      ['torso', 0, 1.2, 0, 0, 0, 0, ped.shirt],
      ['arm', -.27, 1.44, 0, armSwing, 0, 0, ped.shirt],
      ['arm', .27, 1.44, 0, -armSwing, 0, 0, ped.shirt],
      ['leg', -.13, .82, 0, -swing, 0, 0, ped.pants],
      ['leg', .13, .82, 0, swing, 0, 0, ped.pants],
    ];
    const partNames = ['head', 'hair', 'torso', 'arm', 'arm', 'leg', 'leg'];
    for (let i = 0; i < parts.length; i++) {
      const [_, x, y, z, rx, ry, rz, color] = parts[i];
      this.dummy.position.set(x, y, z);
      this.dummy.rotation.set(rx, ry, rz);
      this.dummy.scale.setScalar(1);
      this.dummy.updateMatrix();
      this.local.copy(this.dummy.matrix);
      const m = new THREE.Matrix4().multiplyMatrices(base, this.local);
      const mesh = this.parts[partNames[i]];
      mesh.setMatrixAt(ped.slot, m);
      mesh.setColorAt(ped.slot, color);
    }
  }

  _hide(ped) {
    this.dummy.position.set(0, -1000, 0); this.dummy.scale.setScalar(.001); this.dummy.updateMatrix();
    for (const mesh of Object.values(this.parts)) {
      mesh.setMatrixAt(ped.slot, this.dummy.matrix);
    }
    ped.active = false;
  }

  nearest(pos, radius = 3) {
    let best = null, bd = radius;
    for (const p of this.list) {
      if (!p.active || p.dead) continue;
      const d = Math.hypot(p.position.x - pos.x, p.position.z - pos.z);
      if (d < bd) { bd = d; best = p; }
    }
    return best;
  }

  nearby(pos, radius = 30) {
    return this.list.filter((p) => p.active && !p.dead && Math.hypot(p.position.x - pos.x, p.position.z - pos.z) < radius);
  }

  panic(pos, radius = 22) {
    for (const p of this.list) {
      if (!p.active || p.down) continue;
      if (Math.hypot(p.position.x - pos.x, p.position.z - pos.z) < radius) {
        p.flee = rand(3, 8);
        p.speed = 4.6;
      }
    }
  }

  hit(ped, dir, game, killed = false) {
    if (!ped || ped.down) return;
    ped.down = true;
    ped.downTime = 0;
    ped.downRot = 0;
    ped.dead = killed;
    ped.flee = 0;
    if (dir) {
      ped.position.x += dir.x * .3;
      ped.position.z += dir.z * .3;
    }
    this.panic(ped.position, 18);
    game.spawnBlood(ped.position);
  }

  interact(ped, game) {
    if (!ped) return;
    ped.talked++;
    ped.heading = Math.atan2(game.player.position.x - ped.position.x, game.player.position.z - ped.position.z);
    const line = ped.talked > 1 ? this._contextLine(ped, game) : `${this._contextLine(ped, game)} (${ped.name}, ${ped.job})`;
    game.ui.speech(ped.name, line, 3.6);
    game.audio.playClick();
  }

  nearestToRay(origin, dir, maxDist = 80) {
    let best = null, bestT = maxDist;
    for (const p of this.list) {
      if (!p.active || p.down) continue;
      const t = this._raySphere(origin, dir, p.position.clone().setY(p.position.y + 1.1), .6);
      if (t !== null && t < bestT) { bestT = t; best = p; }
    }
    return best ? { ped: best, dist: bestT } : null;
  }

  _raySphere(o, d, c, r) {
    const oc = c.clone().sub(o);
    const t = oc.dot(d);
    if (t < 0) return null;
    const d2 = oc.lengthSq() - t * t;
    if (d2 > r * r) return null;
    return t - Math.sqrt(Math.max(0, r * r - d2));
  }
}
