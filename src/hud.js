import { clamp, formatMoney, smoothstep } from './util.js';
import { WORLD_SIZE, HALF_WORLD, CITY, TOWN, WATER_LEVEL } from './world.js';

const $ = (id) => document.getElementById(id);

export class HUD {
  constructor(world, traffic) {
    this.world = world;
    this.traffic = traffic;
    this.minimap = $('minimap');
    this.mctx = this.minimap.getContext('2d');
    this.speedo = $('speedo');
    this.sctx = this.speedo.getContext('2d');
    this.fullmap = $('fullmap');
    this.fctx = this.fullmap.getContext('2d');
    this.mapOpen = false;
    this.photo = false;
    this.money = 500;
    this.wanted = 0;
    this.health = 100;
    this.armor = 0;
    this.timeOfDay = 16.5;
    this.dayIndex = 4;
    this.mission = null;
    this.promptText = '';
    this.mapTimer = 0;
    this.mapDirty = true;
    this.touch = { forward: 0, right: 0, lookDX: 0, lookDY: 0, brake: false, handbrake: false, sprint: false };
    this.touchMode = false;
    this._lastMinimap = 0;
    this._lastSpeedo = 0;
    this._buildMapBase();
    this._bind();
    this._buildStars();
    this.resizeMap();
  }

  _bind() {
    $('play-btn').addEventListener('click', () => this.onStart && this.onStart());
    $('title-help-btn').addEventListener('click', () => this.onHelp && this.onHelp());
    $('resume-btn').addEventListener('click', () => this.onResume && this.onResume());
    $('restart-btn').addEventListener('click', () => this.onRestart && this.onRestart());
    $('map-close').addEventListener('click', () => this.closeMap());
    document.querySelectorAll('#time-seg button').forEach((b) => {
      b.addEventListener('click', () => {
        document.querySelectorAll('#time-seg button').forEach((x) => x.classList.remove('active'));
        b.classList.add('active');
        this.onTime && this.onTime(parseFloat(b.dataset.hour));
      });
    });
    document.querySelectorAll('#quality-seg button').forEach((b) => {
      b.addEventListener('click', () => {
        document.querySelectorAll('#quality-seg button').forEach((x) => x.classList.remove('active'));
        b.classList.add('active');
        this.onQuality && this.onQuality(b.dataset.q);
      });
    });
    $('tgl-shadows').addEventListener('change', (e) => this.onShadows && this.onShadows(e.target.checked));
    $('tgl-bloom').addEventListener('change', (e) => this.onBloom && this.onBloom(e.target.checked));
    $('tgl-headlights').addEventListener('change', (e) => this.onHeadlights && this.onHeadlights(e.target.checked));
    this._bindTouch();
    window.addEventListener('resize', () => this.resizeMap());
  }

  _buildStars() {
    const el = $('wanted-stars');
    el.innerHTML = '';
    for (let i = 0; i < 5; i++) {
      const s = document.createElement('span');
      s.textContent = '★';
      el.appendChild(s);
    }
  }

  setTouchMode(v) {
    this.touchMode = v;
    $('mobile-controls').classList.toggle('hidden', !v || $('hud').classList.contains('hidden'));
  }

  _bindTouch() {
    const base = $('stick-base');
    const knob = $('stick-knob');
    let stickId = null;
    let cx = 0, cy = 0, radius = 46;
    const reset = () => {
      stickId = null;
      knob.style.transform = '';
      this.touch.forward = 0;
      this.touch.right = 0;
    };
    base.addEventListener('pointerdown', (e) => {
      stickId = e.pointerId;
      base.setPointerCapture(e.pointerId);
      const r = base.getBoundingClientRect();
      cx = r.left + r.width / 2;
      cy = r.top + r.height / 2;
      radius = r.width * 0.34;
      this._moveStick(e, knob, cx, cy, radius);
    });
    base.addEventListener('pointermove', (e) => {
      if (e.pointerId !== stickId) return;
      this._moveStick(e, knob, cx, cy, radius);
    });
    base.addEventListener('pointerup', reset);
    base.addEventListener('pointercancel', reset);
    base.addEventListener('pointerleave', (e) => { if (e.pointerId === stickId) reset(); });

    const look = $('look-zone');
    let lookId = null, lx = 0, ly = 0;
    look.addEventListener('pointerdown', (e) => {
      lookId = e.pointerId;
      look.setPointerCapture(e.pointerId);
      lx = e.clientX; ly = e.clientY;
    });
    look.addEventListener('pointermove', (e) => {
      if (e.pointerId !== lookId) return;
      this.touch.lookDX += e.clientX - lx;
      this.touch.lookDY += e.clientY - ly;
      lx = e.clientX; ly = e.clientY;
    });
    look.addEventListener('pointerup', () => { lookId = null; });
    look.addEventListener('pointercancel', () => { lookId = null; });

    const hold = (id, on, off) => {
      const el = $(id);
      el.addEventListener('pointerdown', (e) => { e.preventDefault(); on(); });
      el.addEventListener('pointerup', () => off());
      el.addEventListener('pointercancel', () => off());
      el.addEventListener('pointerleave', () => off());
    };
    hold('btn-brake', () => { this.touch.brake = true; }, () => { this.touch.brake = false; });
    hold('btn-boost', () => { this.touch.sprint = true; }, () => { this.touch.sprint = false; });
    $('btn-interact').addEventListener('pointerdown', (e) => { e.preventDefault(); this.onInteract && this.onInteract(); });
    $('btn-camera').addEventListener('pointerdown', (e) => { e.preventDefault(); this.onCamera && this.onCamera(); });
  }

  _moveStick(e, knob, cx, cy, radius) {
    let dx = e.clientX - cx;
    let dy = e.clientY - cy;
    const d = Math.hypot(dx, dy);
    if (d > radius) { dx = (dx / d) * radius; dy = (dy / d) * radius; }
    knob.style.transform = `translate(${dx}px, ${dy}px)`;
    this.touch.right = dx / radius;
    this.touch.forward = -dy / radius;
  }

  _buildMapBase() {
    const size = 1024;
    const cells = 150;
    const c = document.createElement('canvas');
    c.width = size; c.height = size;
    const ctx = c.getContext('2d');
    const img = ctx.createImageData(size, size);
    const data = img.data;
    const world = this.world;
    const step = WORLD_SIZE / cells;
    const px = size / cells;
    const color = { r: 0, g: 0, b: 0 };
    const grid = [];
    for (let j = 0; j < cells; j++) {
      for (let i = 0; i < cells; i++) {
        const x = -HALF_WORLD + (i + 0.5) * step;
        const z = -HALF_WORLD + (j + 0.5) * step;
        const h = world.height(x, z);
        let r, g, b;
        if (h < WATER_LEVEL) {
          const deep = smoothstep(WATER_LEVEL, -12, h);
          r = 22 + deep * 6; g = 54 + deep * 12; b = 72 + deep * 18;
        } else {
          const nx = world.height(x + 30, z) - world.height(x - 30, z);
          const nz = world.height(x, z + 30) - world.height(x, z - 30);
          const slope = Math.hypot(nx, nz) / 60;
          const col = world.colorAt(x, z, h, slope);
          r = col.r * 255; g = col.g * 255; b = col.b * 255;
          const shade = clamp(0.78 + (h / 800) * 0.3, 0.6, 1.25);
          r *= shade; g *= shade; b *= shade;
          if (world.cityWeight(x, z) > 0.3) { r = 118; g = 126; b = 132; }
          else if (world.townWeight(x, z) > 0.3) { r = 150; g = 126; b = 96; }
        }
        grid.push([r, g, b]);
      }
    }
    // smooth fill using cell rects
    for (let j = 0; j < cells; j++) {
      for (let i = 0; i < cells; i++) {
        const col = grid[j * cells + i];
        ctx.fillStyle = `rgb(${col[0] | 0},${col[1] | 0},${col[2] | 0})`;
        ctx.fillRect(i * px, j * px, px + 1, px + 1);
      }
    }
    // vignette / sea edge
    const g2 = ctx.createRadialGradient(size / 2, size / 2, size * 0.25, size / 2, size / 2, size * 0.72);
    g2.addColorStop(0, 'rgba(0,0,0,0)');
    g2.addColorStop(1, 'rgba(0,0,0,0.45)');
    ctx.fillStyle = g2;
    ctx.fillRect(0, 0, size, size);

    // roads
    const mapX = (x) => ((x + HALF_WORLD) / WORLD_SIZE) * size;
    const mapY = (z) => ((z + HALF_WORLD) / WORLD_SIZE) * size;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    for (const road of world.roads) {
      const isH = road.type === 'highway';
      ctx.strokeStyle = isH ? 'rgba(255,190,120,0.85)' : 'rgba(210,215,220,0.38)';
      ctx.lineWidth = isH ? 3.2 : 1.15;
      ctx.beginPath();
      const pts = road.samples;
      for (let i = 0; i < pts.length; i += 2) {
        const sx = mapX(pts[i].x), sy = mapY(pts[i].z);
        if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
      }
      ctx.stroke();
    }
    // city block glow
    ctx.fillStyle = 'rgba(255,220,170,0.10)';
    ctx.beginPath();
    ctx.arc(mapX(CITY.x), mapY(CITY.z), (CITY.r / WORLD_SIZE) * size, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,200,140,0.16)';
    ctx.beginPath();
    ctx.arc(mapX(TOWN.x), mapY(TOWN.z), (TOWN.r / WORLD_SIZE) * size, 0, Math.PI * 2);
    ctx.fill();

    this.mapBase = c;
    this.mapBaseSize = size;
  }

  resizeMap() {
    const w = Math.min(window.innerWidth * 0.74, 900);
    this.fullmap.width = 1400;
    this.fullmap.height = 1400;
    this._drawFullMap(null);
  }

  _drawFullMap(playerPos) {
    const ctx = this.fctx;
    const S = 1400;
    ctx.clearRect(0, 0, S, S);
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(this.mapBase, 0, 0, S, S);
    const mapX = (x) => ((x + HALF_WORLD) / WORLD_SIZE) * S;
    const mapY = (z) => ((z + HALF_WORLD) / WORLD_SIZE) * S;
    // grid
    ctx.strokeStyle = 'rgba(255,255,255,0.06)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 8; i++) {
      const p = (i / 8) * S;
      ctx.beginPath(); ctx.moveTo(p, 0); ctx.lineTo(p, S); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, p); ctx.lineTo(S, p); ctx.stroke();
    }
    // labels
    ctx.textAlign = 'center';
    ctx.font = '800 30px "Bahnschrift", "Liberation Sans", sans-serif';
    ctx.fillStyle = 'rgba(255,255,255,0.92)';
    ctx.shadowColor = 'rgba(0,0,0,0.9)';
    ctx.shadowBlur = 12;
    ctx.fillText('AURORA CITY', mapX(CITY.x), mapY(CITY.z) - 34);
    ctx.font = '700 20px "Bahnschrift", "Liberation Sans", sans-serif';
    ctx.fillStyle = 'rgba(255,215,170,0.95)';
    ctx.fillText('VALE SERENO', mapX(TOWN.x), mapY(TOWN.z) - 20);
    ctx.fillStyle = 'rgba(230,240,250,0.8)';
    ctx.fillText('PICOS NEVADOS', mapX(-5600), mapY(-6200));
    ctx.fillStyle = 'rgba(180,220,190,0.8)';
    ctx.fillText('PÂNTANO DO SUL', mapX(5400), mapY(5600));
    ctx.fillStyle = 'rgba(160,210,240,0.8)';
    ctx.fillText('LAGO ESPELHO', mapX(300), mapY(2500));
    ctx.shadowBlur = 0;

    if (playerPos) {
      const px = mapX(playerPos.x), py = mapY(playerPos.z);
      ctx.save();
      ctx.translate(px, py);
      ctx.fillStyle = '#4fd8ff';
      ctx.shadowColor = '#4fd8ff';
      ctx.shadowBlur = 22;
      ctx.beginPath();
      ctx.arc(0, 0, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = 'rgba(79,216,255,0.5)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, 20, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
      if (this.mission && this.mission.target) {
        const tx = mapX(this.mission.target.x), ty = mapY(this.mission.target.z);
        ctx.save();
        ctx.translate(tx, ty);
        ctx.rotate(Math.PI / 4);
        ctx.fillStyle = '#ffb15c';
        ctx.shadowColor = '#ff8a3d';
        ctx.shadowBlur = 18;
        ctx.fillRect(-9, -9, 18, 18);
        ctx.restore();
      }
    }
    // border
    ctx.strokeStyle = 'rgba(255,255,255,0.18)';
    ctx.lineWidth = 2;
    ctx.strokeRect(1, 1, S - 2, S - 2);
  }

  openMap(playerPos) {
    this.mapOpen = true;
    $('map-screen').classList.remove('hidden');
    this._drawFullMap(playerPos);
    this.onMapOpen && this.onMapOpen(true);
  }

  closeMap() {
    this.mapOpen = false;
    $('map-screen').classList.add('hidden');
    this.onMapOpen && this.onMapOpen(false);
  }

  toggleMap(playerPos) {
    if (this.mapOpen) this.closeMap();
    else this.openMap(playerPos);
  }

  showLoading(pct, text, sub) {
    $('loading').classList.remove('hidden', 'fade-out');
    $('load-bar').style.width = `${clamp(pct, 0, 100)}%`;
    if (text) $('load-text').textContent = text;
    if (sub) $('load-sub').textContent = sub;
  }

  hideLoading() {
    $('loading').classList.add('fade-out');
    setTimeout(() => $('loading').classList.add('hidden'), 750);
  }

  showTitle() {
    $('title-screen').classList.remove('hidden');
    $('hud').classList.add('hidden');
    $('mobile-controls').classList.add('hidden');
    $('pause').classList.add('hidden');
    $('map-screen').classList.add('hidden');
    this.mapOpen = false;
  }

  startGame() {
    $('title-screen').classList.add('hidden');
    $('hud').classList.remove('hidden');
    if (this.touchMode) $('mobile-controls').classList.remove('hidden');
  }

  showPause(v) {
    $('pause').classList.toggle('hidden', !v);
  }

  isPaused() {
    return !$('pause').classList.contains('hidden');
  }

  setPrompt(text) {
    const el = $('prompt');
    if (!text) {
      el.classList.add('hidden');
      return;
    }
    if (text !== this.promptText) {
      $('prompt-text').textContent = text;
      this.promptText = text;
    }
    el.classList.remove('hidden');
  }

  notify(msg, kind = '') {
    const el = document.createElement('div');
    el.className = `toast ${kind}`;
    el.textContent = msg;
    $('toasts').appendChild(el);
    setTimeout(() => el.remove(), 3800);
  }

  centerMsg(kicker, title, sub, duration = 3200) {
    const el = $('center-msg');
    $('cm-kicker').textContent = kicker || '';
    $('cm-title').textContent = title || '';
    $('cm-sub').textContent = sub || '';
    el.classList.remove('hidden');
    clearTimeout(this._cmTimer);
    this._cmTimer = setTimeout(() => el.classList.add('hidden'), duration);
  }

  setMoney(v) {
    this.money = v;
    $('money').textContent = formatMoney(v);
  }

  setHealth(v) {
    this.health = v;
    $('health-bar').style.width = `${clamp(v, 0, 100)}%`;
  }

  setArmor(v) {
    this.armor = v;
    $('armor-bar').style.width = `${clamp(v, 0, 100)}%`;
  }

  setWanted(v) {
    this.wanted = clamp(Math.round(v), 0, 5);
    const stars = $('wanted-stars').children;
    for (let i = 0; i < stars.length; i++) stars[i].classList.toggle('on', i < this.wanted);
  }

  setMission(mission) {
    this.mission = mission;
    const panel = $('mission-panel');
    if (!mission) {
      panel.classList.add('hidden');
      return;
    }
    panel.classList.remove('hidden');
    $('mission-name').textContent = mission.name || 'Missão';
    $('mission-objective').textContent = mission.objective || '';
    if (mission.distance != null) $('mission-distance').textContent = mission.distance < 1000 ? `${Math.round(mission.distance)} m` : `${(mission.distance / 1000).toFixed(2)} km`;
    if (mission.timer != null) {
      const t = Math.max(0, mission.timer);
      $('mission-timer').textContent = `${String(Math.floor(t / 60)).padStart(2, '0')}:${String(Math.floor(t % 60)).padStart(2, '0')}`;
    } else $('mission-timer').textContent = '';
    if (mission.progress != null) $('mission-progress').style.width = `${clamp(mission.progress * 100, 0, 100)}%`;
  }

  setCarInfo(name, cls) {
    const el = $('car-info');
    if (!name) { el.classList.add('hidden'); return; }
    el.classList.remove('hidden');
    $('car-name').textContent = name;
    $('car-class').textContent = cls || '';
  }

  setDistrict(text) {
    $('district').textContent = text;
  }

  togglePhoto(v) {
    this.photo = v;
    $('hud').classList.toggle('photo-mode', v);
    $('photo-frame').classList.toggle('hidden', !v);
    $('hud-top-left').style.opacity = v ? 0 : 1;
    $('speedo-wrap').style.opacity = v ? 0 : 1;
    $('mission-panel').style.opacity = v ? 0 : 1;
    $('bottom-left').style.opacity = v ? 0 : 1;
    $('top-right').style.opacity = v ? 0 : 1;
  }

  update(dt, state) {
    this.timeOfDay = state.timeOfDay;
    this.dayIndex = state.dayIndex ?? 4;
    const hour = Math.floor(state.timeOfDay);
    const min = Math.floor((state.timeOfDay - hour) * 60);
    $('clock').textContent = `${String(hour).padStart(2, '0')}:${String(min).padStart(2, '0')}`;
    const days = ['DOM', 'SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SÁB'];
    $('day-label').textContent = days[this.dayIndex % 7];

    if (state.money != null) this.setMoney(state.money);
    if (state.health != null) this.setHealth(state.health);
    if (state.armor != null) this.setArmor(state.armor);
    if (state.wanted != null) this.setWanted(state.wanted);
    if (state.mission !== undefined) this.setMission(state.mission);
    if (state.carName !== undefined) this.setCarInfo(state.carName, state.carClass);
    if (state.district) this.setDistrict(state.district);
    if (state.prompt !== undefined) this.setPrompt(state.prompt);

    const now = performance.now();
    if (now - this._lastMinimap > 50) {
      this._lastMinimap = now;
      this._drawMinimap(state);
    }
    if (now - this._lastSpeedo > 60) {
      this._lastSpeedo = now;
      this._drawSpeedo(state);
    }
    if (this.mapOpen && now - this.mapTimer > 500) {
      this.mapTimer = now;
      this._drawFullMap(state.playerPos);
    }
  }

  _drawMinimap(state) {
    const ctx = this.mctx;
    const W = 440;
    const cx = W / 2;
    const cy = W / 2;
    const radius = 210;
    const range = state.mode === 'car' ? 360 : 260;
    const scale = radius / range;
    const heading = state.heading || 0;
    const px = state.playerPos.x;
    const pz = state.playerPos.z;
    const cos = Math.cos(heading);
    const sin = Math.sin(heading);
    const toScreen = (x, z) => {
      const dx = x - px;
      const dz = z - pz;
      return [cx + (dx * cos - dz * sin) * scale, cy - (dx * sin + dz * cos) * scale];
    };
    ctx.clearRect(0, 0, W, W);
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.clip();
    // background tint by biome
    const biome = state.biome || 'plains';
    const bg = {
      city: ['#171c22', '#0d1115'],
      town: ['#1b1a16', '#0f0e0b'],
      forest: ['#101b12', '#080e09'],
      snow: ['#222b32', '#10151a'],
      swamp: ['#121a11', '#080d07'],
      mountain: ['#1a1b1a', '#0d0e0d'],
      plains: ['#161c12', '#0b0f09'],
    }[biome] || ['#151a17', '#0a0d0b'];
    const grad = ctx.createRadialGradient(cx, cy, 10, cx, cy, radius);
    grad.addColorStop(0, bg[0]);
    grad.addColorStop(1, bg[1]);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, W);

    // water bodies
    const drawEllipse = (x, z, rx, rz, color) => {
      ctx.beginPath();
      const pts = 28;
      for (let i = 0; i <= pts; i++) {
        const a = (i / pts) * Math.PI * 2;
        const [sx, sy] = toScreen(x + Math.cos(a) * rx, z + Math.sin(a) * rz);
        if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
      }
      ctx.closePath();
      ctx.fillStyle = color;
      ctx.fill();
    };
    drawEllipse(300, 2450, 1350, 1000, 'rgba(30,86,112,0.55)');
    drawEllipse(-2600, -900, 750, 560, 'rgba(30,86,112,0.5)');
    drawEllipse(5400, 5300, 2600, 2100, 'rgba(38,62,36,0.65)');

    // grid rings
    ctx.strokeStyle = 'rgba(255,255,255,0.06)';
    ctx.lineWidth = 1;
    for (let r = 60; r < radius; r += 60) {
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
    }

    // roads
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    for (const road of this.world.roads) {
      const pts = road.samples;
      const isH = road.type === 'highway';
      ctx.strokeStyle = isH ? 'rgba(255,190,120,0.72)' : 'rgba(200,210,220,0.4)';
      ctx.lineWidth = isH ? 5 : 2.6;
      ctx.beginPath();
      let started = false;
      for (let i = 0; i < pts.length; i += 2) {
        const d = (pts[i].x - px) ** 2 + (pts[i].z - pz) ** 2;
        if (d > (range * 1.25) ** 2) {
          started = false;
          continue;
        }
        const [sx, sy] = toScreen(pts[i].x, pts[i].z);
        if (!started) { ctx.moveTo(sx, sy); started = true; }
        else ctx.lineTo(sx, sy);
      }
      ctx.stroke();
    }

    // buildings
    ctx.fillStyle = 'rgba(150,170,190,0.35)';
    for (const b of this.world.buildings) {
      if ((b.x - px) ** 2 + (b.z - pz) ** 2 > (range * 1.15) ** 2) continue;
      const hw = b.w / 2, hd = b.d / 2;
      const corners = [[b.x - hw, b.z - hd], [b.x + hw, b.z - hd], [b.x + hw, b.z + hd], [b.x - hw, b.z + hd]];
      ctx.beginPath();
      for (let k = 0; k < 4; k++) {
        const [sx, sy] = toScreen(corners[k][0], corners[k][1]);
        if (k === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
      }
      ctx.closePath();
      ctx.fill();
    }

    // traffic dots
    if (this.traffic) {
      ctx.fillStyle = 'rgba(255,215,120,0.8)';
      for (const e of this.traffic.cars) {
        const p = e.car.group.position;
        if ((p.x - px) ** 2 + (p.z - pz) ** 2 > range * range) continue;
        const [sx, sy] = toScreen(p.x, p.z);
        ctx.fillRect(sx - 2, sy - 2, 4, 4);
      }
      ctx.fillStyle = 'rgba(230,240,255,0.55)';
      for (const p of this.traffic.peds) {
        if (!p.active) continue;
        if ((p.x - px) ** 2 + (p.z - pz) ** 2 > range * range) continue;
        const [sx, sy] = toScreen(p.x, p.z);
        ctx.fillRect(sx - 1.5, sy - 1.5, 3, 3);
      }
    }

    // mission marker
    if (state.mission && state.mission.target) {
      const t = state.mission.target;
      let [sx, sy] = toScreen(t.x, t.z);
      const dx = sx - cx, dy = sy - cy;
      const d = Math.hypot(dx, dy);
      if (d > radius - 16) {
        sx = cx + (dx / d) * (radius - 16);
        sy = cy + (dy / d) * (radius - 16);
      }
      const pulse = 0.7 + Math.sin(performance.now() * 0.006) * 0.3;
      ctx.save();
      ctx.translate(sx, sy);
      ctx.rotate(Math.PI / 4);
      ctx.shadowColor = 'rgba(255,138,61,0.9)';
      ctx.shadowBlur = 18 * pulse;
      ctx.fillStyle = '#ffb15c';
      ctx.fillRect(-8, -8, 16, 16);
      ctx.restore();
      ctx.shadowBlur = 0;
    }

    // player arrow
    ctx.save();
    ctx.translate(cx, cy);
    ctx.shadowColor = 'rgba(79,216,255,0.9)';
    ctx.shadowBlur = 20;
    ctx.fillStyle = '#eafcff';
    ctx.beginPath();
    ctx.moveTo(0, -15);
    ctx.lineTo(10, 11);
    ctx.lineTo(0, 5);
    ctx.lineTo(-10, 11);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#4fd8ff';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();

    ctx.restore();
    // north marker on rim
    const nx = cx + (-sin) * (radius - 20);
    const ny = cy - (cos) * (radius - 20);
    ctx.fillStyle = 'rgba(255,255,255,0.65)';
    ctx.font = '700 15px "Bahnschrift", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('N', nx, ny);
    // range text
    ctx.fillStyle = 'rgba(255,255,255,0.3)';
    ctx.font = '600 13px "Bahnschrift", sans-serif';
    ctx.fillText(state.mode === 'car' ? '360 m' : '260 m', cx, cy + radius - 16);
  }

  _drawSpeedo(state) {
    const ctx = this.sctx;
    const W = 360, cx = 180, cy = 180, R = 136;
    ctx.clearRect(0, 0, W, W);
    const kmh = Math.max(0, state.speed || 0);
    const maxKmh = 280;
    const a0 = Math.PI * 0.72;
    const a1 = Math.PI * 2.28;
    const t = clamp(kmh / maxKmh, 0, 1);
    // dark disc
    const bg = ctx.createRadialGradient(cx, cy, 30, cx, cy, R + 10);
    bg.addColorStop(0, 'rgba(8,12,17,0.55)');
    bg.addColorStop(1, 'rgba(6,9,13,0.88)');
    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.arc(cx, cy, R + 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.1)';
    ctx.lineWidth = 1;
    ctx.stroke();

    // ticks
    for (let i = 0; i <= 28; i++) {
      const a = a0 + (i / 28) * (a1 - a0);
      const major = i % 4 === 0;
      const r0 = R - (major ? 15 : 8);
      ctx.strokeStyle = major ? 'rgba(255,255,255,0.55)' : 'rgba(255,255,255,0.2)';
      ctx.lineWidth = major ? 2.5 : 1;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
      ctx.lineTo(cx + Math.cos(a) * (R - 1), cy + Math.sin(a) * (R - 1));
      ctx.stroke();
      if (major) {
        ctx.fillStyle = 'rgba(255,255,255,0.5)';
        ctx.font = '700 11px "Bahnschrift", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        const lx = cx + Math.cos(a) * (R - 30);
        const ly = cy + Math.sin(a) * (R - 30);
        ctx.fillText(String(i * 10), lx, ly);
      }
    }
    // progress arc
    const grad = ctx.createLinearGradient(cx - R, cy, cx + R, cy);
    grad.addColorStop(0, '#4fd8ff');
    grad.addColorStop(0.55, '#ffb15c');
    grad.addColorStop(1, '#ff3b4e');
    ctx.strokeStyle = grad;
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(cx, cy, R - 42, a0, a0 + (a1 - a0) * t);
    ctx.stroke();
    // rpm inner
    ctx.strokeStyle = 'rgba(255,255,255,0.12)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(cx, cy, R - 54, a0, a1);
    ctx.stroke();
    ctx.strokeStyle = state.rpm > 0.85 ? '#ff3b4e' : 'rgba(255,138,61,0.85)';
    ctx.beginPath();
    ctx.arc(cx, cy, R - 54, a0, a0 + (a1 - a0) * clamp(state.rpm || 0, 0, 1));
    ctx.stroke();

    // needle
    const na = a0 + (a1 - a0) * t;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(na);
    ctx.fillStyle = '#ff8a3d';
    ctx.shadowColor = 'rgba(255,138,61,0.9)';
    ctx.shadowBlur = 16;
    ctx.beginPath();
    ctx.moveTo(-4, 6);
    ctx.lineTo(R - 46, -2);
    ctx.lineTo(R - 46, 2);
    ctx.lineTo(-4, 10);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
    ctx.shadowBlur = 0;
    // center hub
    ctx.fillStyle = '#0d1218';
    ctx.beginPath();
    ctx.arc(cx, cy, 34, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,138,61,0.6)';
    ctx.lineWidth = 2;
    ctx.stroke();

    // digits
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#f4f8fc';
    ctx.font = '900 64px "Bahnschrift", "Liberation Sans", sans-serif';
    ctx.fillText(String(Math.round(kmh)), cx, cy + 2);
    ctx.fillStyle = 'rgba(255,255,255,0.45)';
    ctx.font = '700 12px "Bahnschrift", sans-serif';
    ctx.fillText('KM/H', cx, cy + 38);
    // gear
    ctx.fillStyle = '#ffb15c';
    ctx.font = '900 26px "Bahnschrift", sans-serif';
    ctx.fillText(state.gear || 'N', cx, cy - 54);
    ctx.fillStyle = 'rgba(255,255,255,0.35)';
    ctx.font = '700 9px "Bahnschrift", sans-serif';
    ctx.fillText('MARCHA', cx, cy - 74);
  }
}
