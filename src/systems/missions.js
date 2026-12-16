import * as THREE from 'three';
import { clamp, rand, pick, formatMoney, TAU } from '../core/utils.js';

/**
 * Story missions + side jobs (deliveries and the beach race).
 * Mission markers, GPS routes and enemy waves are all wired here.
 */
export class Missions {
  constructor(game) {
    this.game = game;
    this.scene = game.scene;
    this.world = game.world;
    this.index = -1;
    this.mission = null;
    this.step = 0;
    this.killed = 0;
    this.spawned = false;
    this.finished = false;
    this.waitTimer = 0;
    this.completed = [];
    this.started = false;
    this.job = null;
    this.hintCd = 0;
    this.beacon = this._makeBeacon(0xffcf5c);
    this.jobBeacon = this._makeBeacon(0x2ee6d6);
    this.jobBeacon.group.visible = false;
    this.defs = this._defs();
  }

  /* ------------------------------------------------------------------ */
  _defs() {
    return [
      {
        id: 'first',
        title: 'PRIMEIROS PASSOS',
        code: 'RAFA · O BAR DO ZÉ',
        reward: 600,
        intro: 'Rafa mandou recado: apareça no Bar do Zé. Mas primeiro passe no Club Neon para pegar o envelope.',
        steps: [
          { type: 'goto', poi: 'club', radius: 13, text: 'Vá até o Club Neon, na Ocean Drive' },
          { type: 'goto', poi: 'bar', radius: 12, text: 'Encontre Rafa no Bar do Zé', line: 'Rafa: "Demorou, hein? Pega esse carro e leva o pacote pro morro. Sem perguntas."' },
          { type: 'drive', text: 'Entre em qualquer veículo (E perto de um carro)' },
        ],
      },
      {
        id: 'delivery',
        title: 'ENTREGA NO MORRO',
        code: 'RAFA · ENTREGA',
        reward: 1400,
        intro: 'O pacote precisa chegar inteiro no Morro do Sol. Vá dirigindo e não chame atenção.',
        steps: [
          { type: 'goto', pos: [520, 560], radius: 17, requireVehicle: true, text: 'Leve o pacote até o Morro do Sol (de carro)' },
          { type: 'goto', pos: [560, 620], radius: 11, requireFoot: true, text: 'Desça do carro e entregue o pacote' },
        ],
      },
      {
        id: 'casino',
        title: 'PROBLEMA NO CASSINO',
        code: 'RAFA · CASSINO SOL',
        reward: 3200,
        intro: 'A turma do Cassino Sol parou de pagar a proteção. Vá até lá e resolva o assunto.',
        steps: [
          { type: 'goto', poi: 'casino', radius: 14, text: 'Vá até o Cassino Sol' },
          { type: 'kill', poi: 'casino', count: 4, radius: 14, text: 'Elimine os capangas do cassino', spawn: { health: 95, speed: 3.3, range: 30, accuracy: .45 } },
          { type: 'goto', poi: 'bar', radius: 12, text: 'Volte ao Bar do Zé para receber', line: 'Rafa: "Trabalho limpo. O cassino agora é nosso. Pega tua parte."' },
        ],
      },
      {
        id: 'final',
        title: 'O ÚLTIMO ENCONTRO',
        code: 'RAFA · MANSÃO DEL SOL',
        reward: 15000,
        intro: 'O chefão da Mansão Del Sol quer te ver. É a última chance de acertar as contas — e a mais perigosa.',
        steps: [
          { type: 'goto', poi: 'mansion', radius: 15, text: 'Vá até a Mansão Del Sol' },
          { type: 'kill', poi: 'mansion', count: 6, radius: 16, text: 'Acabe com a segurança da mansão', spawn: { health: 120, speed: 3.6, range: 32, accuracy: .55 } },
          { type: 'goto', poi: 'safehouse', radius: 12, text: 'Volte para casa e desapareça por um tempo', line: 'Você: "Acabou. Vice Shores é minha agora."' },
        ],
      },
    ];
  }

  _makeBeacon(color) {
    const group = new THREE.Group();
    const cyl = new THREE.Mesh(
      new THREE.CylinderGeometry(2.4, 2.4, 26, 20, 1, true),
      new THREE.MeshBasicMaterial({ color, transparent: true, opacity: .085, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending })
    );
    cyl.position.y = 13;
    group.add(cyl);
    const inner = new THREE.Mesh(
      new THREE.CylinderGeometry(.55, .55, 24, 12, 1, true),
      new THREE.MeshBasicMaterial({ color, transparent: true, opacity: .22, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending })
    );
    inner.position.y = 12;
    group.add(inner);
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(2.6, 3.3, 40),
      new THREE.MeshBasicMaterial({ color, transparent: true, opacity: .75, depthWrite: false, side: THREE.DoubleSide })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = .15;
    group.add(ring);
    const ring2 = ring.clone();
    ring2.scale.setScalar(1.7);
    ring2.material = ring.material.clone();
    ring2.material.opacity = .25;
    group.add(ring2);
    const light = new THREE.PointLight(color, 1.4, 22, 2);
    light.position.y = 2;
    group.add(light);
    group.visible = false;
    this.scene.add(group);
    return { group, cyl, inner, ring, ring2, color };
  }

  _setBeacon(beacon, pos, visible = true) {
    beacon.group.visible = visible;
    if (pos) beacon.group.position.set(pos.x, 0.1, pos.z);
  }

  _stepPos(step) {
    if (!step) return null;
    if (step.poi) {
      const poi = this.world.poi(step.poi);
      if (poi) {
        const d = poi.door || poi.position;
        if (step.type === 'kill') {
          // enemies around the door/plaza
          return new THREE.Vector3(d.x, 0.12, d.z);
        }
        return new THREE.Vector3(d.x, 0.12, d.z);
      }
    }
    if (step.pos) {
      const n = this.world.nearestNode(step.pos[0], step.pos[1]);
      return new THREE.Vector3(n ? n.x : step.pos[0], 0.12, n ? n.z : step.pos[1]);
    }
    return null;
  }

  start(index) {
    if (index >= this.defs.length) return;
    this.index = index;
    this.mission = this.defs[index];
    this.step = 0;
    this.killed = 0;
    this.spawned = false;
    this.finished = false;
    this.waitTimer = 0;
    this.started = true;
    this.hintCd = 0;
    this.game.enemies.clear();
    this.game.ui.showMissionIntro(this.mission.title, this.mission.intro);
    this.game.ui.speech(this.mission.code.split('·')[0].trim(), this.mission.intro, 5);
    this.game.audio.playAlert();
    this._enterStep();
  }

  _enterStep() {
    const step = this.mission?.steps[this.step];
    if (!step) return;
    this.killed = 0;
    this.spawned = false;
    const pos = this._stepPos(step);
    if (step.type === 'kill') {
      this._spawnWave(pos, step);
    }
    if (step.line) {
      const [speaker, ...rest] = step.line.split(':');
      this.game.ui.speech(speaker.trim(), rest.join(':').trim(), 4.5);
    }
    this._setBeacon(this.beacon, pos, true);
  }

  _spawnWave(pos, step) {
    if (!pos) return;
    const count = step.count || 3;
    const away = this.game.player.position.distanceTo(pos) < 28;
    const def = step.spawn || {};
    for (let i = 0; i < count; i++) {
      let spot = null;
      for (let t = 0; t < 40; t++) {
        const a = rand(0, TAU);
        const r = rand(7, 19);
        const x = pos.x + Math.cos(a) * r;
        const z = pos.z + Math.sin(a) * r;
        if (this.world.isWater(x, z)) continue;
        if (this.world.collidersNear(x, z, 1.4).length) continue;
        spot = { x, z };
        break;
      }
      if (!spot) spot = { x: pos.x + rand(-8, 8), z: pos.z + rand(-8, 8) };
      const e = this.game.enemies.spawn(spot.x, spot.z, {
        health: def.health ?? 90,
        speed: def.speed ?? 3.2,
        range: def.range ?? 28,
        accuracy: def.accuracy ?? .45,
        mission: this.mission.id,
        name: 'Capanga',
      });
      if (e) e.mission = this.mission.id;
    }
    this.spawned = true;
    if (away) this.game.ui.notify('Os capangas estão armados. Cuidado.', 'warn');
  }

  onEnemyKilled(enemy) {
    const step = this.mission?.steps[this.step];
    if (!step || step.type !== 'kill') return;
    if (enemy.mission && enemy.mission !== this.mission.id) return;
    this.killed++;
    if (this.killed >= step.count) {
      this._advance();
    }
  }

  _advance() {
    this.step++;
    if (this.step >= this.mission.steps.length) {
      this._complete();
    } else {
      this.game.audio.playSuccess();
      this._enterStep();
    }
  }

  _complete() {
    const m = this.mission;
    this.finished = true;
    this.started = false;
    this.completed.push(m.id);
    this.game.state.money += m.reward;
    this.game.state.bank += Math.floor(m.reward * .25);
    this.game.ui.showBanner(m.title, formatMoney(m.reward));
    this.game.ui.notify(`Missão concluída! ${formatMoney(m.reward)} em dinheiro.`, 'money');
    this.game.audio.playSuccess();
    this.game.saveGame(true);
    this._setBeacon(this.beacon, null, false);
    this.world.clearRoute();
    this.waitTimer = 6;
    this.mission = null;
  }

  get active() { return this.started && !!this.mission; }

  objective() {
    const step = this.mission?.steps[this.step];
    if (!step) return null;
    let text = step.text;
    if (step.type === 'kill') text = `${step.text} (${this.killed}/${step.count})`;
    return { title: this.mission.title, text, step };
  }

  target() {
    if (!this.active) return null;
    return this._stepPos(this.mission.steps[this.step]);
  }

  distance() {
    const t = this.target();
    if (!t) return 0;
    const p = this.game.player.position;
    return Math.hypot(t.x - p.x, t.z - p.z);
  }

  /* ------------------------------------------------------------------ */
  /*  SIDE JOBS                                                         */
  /* ------------------------------------------------------------------ */
  startDelivery() {
    if (this.job) { this.game.ui.notify('Você já tem um trabalho ativo.', 'warn'); return false; }
    const options = this.world.pois.filter((p) => p.door && p.id !== 'mansion' && p.type !== 'island');
    const target = pick(options);
    const d = target.door;
    this.job = {
      kind: 'delivery',
      title: 'ENTREGA VICE',
      text: `Entregue o pacote em ${target.name}`,
      target: new THREE.Vector3(d.x, .12, d.z),
      radius: 9,
      time: 190,
      maxTime: 190,
      reward: 480,
    };
    this.game.ui.notify('Trabalho iniciado: entrega em ' + target.name + '.', 'mission');
    this.game.audio.playAlert();
    this._setBeacon(this.jobBeacon, this.job.target, true);
    return true;
  }

  startRace() {
    if (this.job) { this.game.ui.notify('Você já tem um trabalho ativo.', 'warn'); return false; }
    const checkpoints = [];
    for (let i = 0; i < 3; i++) {
      const pose = this.world.randomRoadPose();
      checkpoints.push(new THREE.Vector3(pose.x, .12, pose.z));
    }
    this.job = {
      kind: 'race',
      title: 'CORRIDA DA PRAIA',
      text: 'Passe pelo checkpoint 1 de 3',
      target: checkpoints[0],
      checkpoints,
      cp: 0,
      radius: 18,
      time: 130,
      maxTime: 130,
      reward: 1800,
      needVehicle: true,
    };
    this.game.ui.notify('Corrida iniciada! Passe por 3 checkpoints antes do tempo acabar.', 'mission');
    this.game.audio.playAlert();
    this._setBeacon(this.jobBeacon, this.job.target, true);
    return true;
  }

  get jobActive() { return !!this.job; }

  jobInfo() {
    if (!this.job) return null;
    return {
      title: this.job.title,
      text: this.job.text,
      time: this.job.time,
      dist: Math.hypot(this.job.target.x - this.game.player.position.x, this.job.target.z - this.game.player.position.z),
      accent: '#2ee6d6',
    };
  }

  _completeJob(success) {
    const j = this.job;
    if (!j) return;
    if (success) {
      this.game.state.money += j.reward;
      this.game.ui.showBanner(j.title, formatMoney(j.reward));
      this.game.ui.notify(`Trabalho concluído! +${formatMoney(j.reward)}`, 'money');
      this.game.audio.playSuccess();
    } else {
      this.game.ui.notify('Trabalho falhou. Tente de novo pelo celular.', 'bad');
      this.game.audio.playFail();
    }
    this.job = null;
    this._setBeacon(this.jobBeacon, null, false);
  }

  update(dt) {
    this.hintCd = Math.max(0, this.hintCd - dt);
    // animations
    const t = performance.now() * .001;
    for (const b of [this.beacon, this.jobBeacon]) {
      if (!b.group.visible) continue;
      b.ring.rotation.z = t * .8;
      b.ring2.rotation.z = -t * .5;
      b.cyl.material.opacity = .06 + Math.sin(t * 2) * .025;
      b.group.position.y = .1 + Math.sin(t * 1.7) * .05;
    }

    if (this.finished) {
      this.waitTimer -= dt;
      if (this.waitTimer <= 0 && this.index < this.defs.length - 1) {
        this.finished = false;
        this.start(this.index + 1);
      }
      return;
    }

    if (this.active) {
      const step = this.mission.steps[this.step];
      const pos = this._stepPos(step);
      const p = this.game.player.position;
      const d = pos ? Math.hypot(pos.x - p.x, pos.z - p.z) : 0;

      // GPS route (quantized inside world.setRoute)
      if (pos && step.type !== 'drive' && !this.job) this.world.setRoute(p, pos, this.scene);

      if (step.type === 'goto') {
        if (d < (step.radius ?? 12)) {
          if (step.requireVehicle && this.game.player.mode !== 'vehicle') {
            if (this.hintCd <= 0) { this.game.ui.notify('Pegue um veículo para fazer a entrega.', 'warn'); this.hintCd = 5; }
          } else if (step.requireFoot && this.game.player.mode !== 'foot') {
            if (this.hintCd <= 0) { this.game.ui.notify('Saia do veículo para entregar o pacote.', 'warn'); this.hintCd = 5; }
          } else {
            this._advance();
          }
        }
      } else if (step.type === 'drive') {
        if (this.game.player.mode === 'vehicle') this._advance();
        else if (d === 0 && this.hintCd <= 0) {
          this.game.ui.notify('Aproxime-se de um carro e pressione E.', 'warn');
          this.hintCd = 6;
        }
      }
    }

    // side job
    const j = this.job;
    if (j) {
      j.time -= dt;
      if (j.time <= 0) {
        this._completeJob(false);
      } else {
        const p = this.game.player.position;
        const d = Math.hypot(j.target.x - p.x, j.target.z - p.z);
        if (j.kind === 'race') {
          if (d < j.radius && this.game.player.mode === 'vehicle') {
            j.cp++;
            this.game.audio.playClick();
            if (j.cp >= j.checkpoints.length) {
              this._completeJob(true);
            } else {
              j.target = j.checkpoints[j.cp];
              j.text = `Passe pelo checkpoint ${j.cp + 1} de ${j.checkpoints.length}`;
              this._setBeacon(this.jobBeacon, j.target, true);
              this.game.ui.notify(`Checkpoint ${j.cp}/${j.checkpoints.length} • ${Math.ceil(j.time)}s restantes`, 'mission');
            }
          }
        } else if (d < j.radius) {
          this._completeJob(true);
        }
      }
      if (this.job) this.game.world.setRoute(this.game.player.position, this.job.target, this.scene);
    }
  }

  clear() {
    this.started = false;
    this.mission = null;
    this._setBeacon(this.beacon, null, false);
    this._setBeacon(this.jobBeacon, null, false);
    this.world.clearRoute();
    this.game.enemies.clear();
  }

  restore(data) {
    if (!data) { this.start(0); return; }
    const idx = clamp(data.index ?? 0, 0, this.defs.length - 1);
    this.completed = data.completed || [];
    this.start(idx);
    this.step = clamp(data.step ?? 0, 0, (this.mission?.steps.length ?? 1) - 1);
    this._enterStep();
  }

  journalHTML() {
    const rows = this.defs.map((m, i) => {
      const done = this.completed.includes(m.id);
      const current = this.active && this.index === i;
      const status = done ? 'CONCLUÍDA' : current ? 'EM ANDAMENTO' : 'BLOQUEADA';
      const cls = done ? 'done' : current ? 'current' : 'locked';
      let obj = '';
      if (current) {
        const o = this.objective();
        obj = `<div class="j-obj">▸ ${o.text}</div>`;
      }
      return `<div class="j-row ${cls}">
        <div class="j-top"><b>${String(i + 1).padStart(2, '0')} · ${m.title}</b><span>${status}</span></div>
        <div class="j-desc">${m.intro}</div>${obj}
      </div>`;
    }).join('');
    const job = this.job ? `<div class="j-row current"><div class="j-top"><b>TRABALHO · ${this.job.title}</b><span>ATIVO</span></div><div class="j-obj">▸ ${this.job.text} · ${Math.ceil(this.job.time)}s</div></div>` : '';
    return `<h2>DIÁRIO DE MISSÕES</h2><div class="j-sub">História de Vice Shores · ${this.completed.length}/${this.defs.length} concluídas</div>${rows}${job}`;
  }
}
