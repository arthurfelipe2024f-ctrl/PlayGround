import { formatMoney, formatTime, clamp } from './core/utils.js';

/** Handles every DOM element of the HUD, phone, map, journal and menus. */
export class GameUI {
  constructor(game) {
    this.game = game;
    this.$ = (id) => document.getElementById(id);
    this.hud = this.$('hud');
    this.menu = this.$('menu');
    this.loading = this.$('loading');
    this.phone = this.$('phone');
    this.mapOverlay = this.$('map-overlay');
    this.pause = this.$('pause');
    this.journal = this.$('journal');
    this.blocking = false;
    this._cache = {};
    this._speechTimer = 0;
    this._bigTimer = 0;
    this._bannerTimer = 0;
    this._radioTimer = 0;
    this._interiorTitle = null;

    this._buildWanted();
    this._buildFlashes();
    this._bindTabs();
  }

  _buildWanted() {
    this.wantedEl = this.$('wanted');
    this.wantedEl.innerHTML = '';
    this.wantedStars = [];
    for (let i = 0; i < 5; i++) {
      const s = document.createElement('span');
      s.className = 'star';
      s.textContent = '★';
      this.wantedEl.appendChild(s);
      this.wantedStars.push(s);
    }
  }

  _buildFlashes() {
    this.damageFlash = document.createElement('div');
    this.damageFlash.id = 'damage-flash';
    this.screenFlash = document.createElement('div');
    this.screenFlash.id = 'screen-flash';
    document.getElementById('app').appendChild(this.damageFlash);
    document.getElementById('app').appendChild(this.screenFlash);
  }

  _bindTabs() {
    for (const tab of document.querySelectorAll('.ptab')) {
      tab.addEventListener('click', () => this.showPauseTab(tab.dataset.tab));
    }
  }

  showPauseTab(name) {
    for (const t of document.querySelectorAll('.ptab')) t.classList.toggle('active', t.dataset.tab === name);
    for (const id of ['main', 'settings', 'audio', 'controls']) {
      this.$('ptab-' + id)?.classList.toggle('hidden', id !== name);
    }
  }

  /* ------------------------------------------------------------------ */
  showLoading(show) { this.loading?.classList.toggle('hidden', !show); }
  setLoading(p, text) {
    const fill = this.$('load-fill');
    if (fill) fill.style.width = Math.round(clamp(p, 0, 1) * 100) + '%';
    if (text) this.$('load-text').textContent = text;
  }
  showMenu(show) { this.menu?.classList.toggle('hidden', !show); }
  showHUD(show) { this.hud?.classList.toggle('hidden', !show); }
  showPhone(show) { this.phone?.classList.toggle('hidden', !show); }
  showMap(show) { this.mapOverlay?.classList.toggle('hidden', !show); }
  showPause(show) { this.pause?.classList.toggle('hidden', !show); }
  setJournalVisible(show) { this.journal?.classList.toggle('hidden', !show); }

  notify(text, kind = '') {
    const box = this.$('notifications');
    if (!box) return;
    const el = document.createElement('div');
    el.className = 'notif ' + kind;
    el.textContent = text;
    box.appendChild(el);
    while (box.children.length > 5) box.removeChild(box.firstChild);
    setTimeout(() => el.classList.add('out'), 3400);
    setTimeout(() => el.remove(), 3950);
  }

  speech(speaker, text, dur = 3.4) {
    const el = this.$('subtitle');
    if (!el) return;
    el.innerHTML = `<span class="speaker">${speaker}</span>${text}`;
    el.classList.remove('hidden');
    const id = Date.now() + Math.random();
    this._speechTimer = id;
    setTimeout(() => {
      if (this._speechTimer === id) el.classList.add('hidden');
    }, dur * 1000);
  }

  bigHint(title, sub, dur = 3) {
    const el = this.$('big-message');
    if (!el) return;
    el.innerHTML = `<h2>${title}</h2>${sub ? `<p>${sub}</p>` : ''}`;
    el.classList.remove('hidden');
    const id = Date.now() + Math.random();
    this._bigTimer = id;
    setTimeout(() => { if (this._bigTimer === id) el.classList.add('hidden'); }, dur * 1000);
  }

  showBanner(title, reward) {
    const el = this.$('mission-banner');
    if (!el) return;
    el.querySelector('.mb-title').textContent = title;
    el.querySelector('.mb-reward').textContent = reward ? '+ ' + reward : '';
    el.classList.remove('hidden');
    const id = Date.now() + Math.random();
    this._bannerTimer = id;
    setTimeout(() => { if (this._bannerTimer === id) el.classList.add('hidden'); }, 3600);
  }

  showMissionIntro(title, intro) {
    this.bigHint(title, intro, 4.2);
  }

  radioToast(text) {
    const el = this.$('radio-toast');
    if (!el) return;
    el.textContent = text;
    el.classList.remove('hidden');
    const id = Date.now() + Math.random();
    this._radioTimer = id;
    setTimeout(() => { if (this._radioTimer === id) el.classList.add('hidden'); }, 2600);
  }

  setInteractHint(text, key = 'E') {
    const el = this.$('interact-hint');
    if (!el) return;
    if (!text) { el.classList.add('hidden'); return; }
    el.classList.remove('hidden');
    const k = el.querySelector('kbd'); if (k) k.textContent = key || 'E';
    const t = this.$('interact-text'); if (t) t.textContent = text;
  }

  setInteriorTitle(name) {
    this._interiorTitle = name;
    const badge = this.$('district-badge');
    if (badge && name) badge.textContent = 'INTERIOR';
  }

  flashDamage() {
    this.damageFlash.style.transition = 'none';
    this.damageFlash.style.opacity = '.85';
    requestAnimationFrame(() => {
      this.damageFlash.style.transition = 'opacity .5s ease';
      this.damageFlash.style.opacity = '0';
    });
  }

  flashScreen() {
    this.screenFlash.style.transition = 'none';
    this.screenFlash.style.opacity = '.8';
    requestAnimationFrame(() => {
      this.screenFlash.style.transition = 'opacity .45s ease';
      this.screenFlash.style.opacity = '0';
    });
  }

  fadeOut(cb, dur = 450) {
    const f = this.$('fade');
    if (!f) { cb?.(); return; }
    f.style.transition = `opacity ${dur}ms ease`;
    f.classList.add('on');
    setTimeout(() => cb?.(), dur);
  }

  fadeIn(dur = 500) {
    const f = this.$('fade');
    if (!f) return;
    f.style.transition = `opacity ${dur}ms ease`;
    f.classList.remove('on');
  }

  /* ------------------------------------------------------------------ */
  /*  HUD                                                               */
  /* ------------------------------------------------------------------ */
  updateHUD(game, dt) {
    const p = game.player;
    const s = game.state;
    const st = p.stats;

    const clock = formatTime(game.world.time);
    this._set('clock', clock);
    this._set('weather-label', game.weather.label);
    this._set('district-name', this._interiorTitle || game.world.districtAt(p.position.x, p.position.z).name);
    this._set('district-badge', this._interiorTitle ? 'INTERIOR' : game.world.districtAt(p.position.x, p.position.z).name);
    this._set('money', formatMoney(s.money));
    this._set('bank', 'Banco: ' + formatMoney(s.bank));
    this._set('phone-time', clock);

    // wanted
    if (s.wanted > 0) {
      this.wantedEl.classList.remove('hidden');
      for (let i = 0; i < this.wantedStars.length; i++) {
        const on = i < s.wanted;
        this.wantedStars[i].classList.toggle('on', on);
        this.wantedStars[i].classList.toggle('flash', on && i === s.wanted - 1);
      }
    } else {
      this.wantedEl.classList.add('hidden');
    }

    // bars
    this._bar('bar-health', st.health / st.maxHealth * 100);
    this._bar('bar-armor', st.armor);
    this._bar('bar-hunger', st.hunger);
    this._bar('bar-energy', st.energy);

    // weapon
    const wep = game.weaponDef();
    this._set('weapon-name', wep.name);
    const ammo = s.ammo[p.weapon] ?? 0;
    if (p.weapon === 'fists') this._set('weapon-ammo', '—');
    else this._set('weapon-ammo', `${ammo} / ${s.reserve[p.weapon] ?? 0}`);
    const weaponPanel = this.$('weapon-panel');
    if (weaponPanel) weaponPanel.style.display = p.mode === 'vehicle' ? 'none' : '';
    const cross = this.$('crosshair');
    if (cross) cross.classList.toggle('hidden', !(p.mode === 'foot' && p.aiming && p.weapon !== 'fists'));

    // speedometer
    const speedo = this.$('speedo');
    if (p.mode === 'vehicle' && p.vehicle) {
      speedo?.classList.remove('hidden');
      this._set('speed-num', Math.round(p.vehicle.speedKmh));
      const fill = this.$('speed-fill');
      if (fill) fill.style.width = clamp(p.vehicle.speedKmh / 200 * 100, 0, 100) + '%';
      this._set('fuel-pct', Math.round(p.vehicle.fuel) + '%');
      this._set('veh-name', p.vehicle.def.name.toUpperCase());
    } else {
      speedo?.classList.add('hidden');
    }

    // mission / job panel
    const panel = this.$('mission-panel');
    if (panel) {
      const job = game.missions.jobInfo();
      const obj = game.missions.objective();
      if (job) {
        panel.classList.remove('hidden');
        this._set('mission-title', 'TRABALHO · ' + job.title);
        this._set('mission-objective', job.text);
        this._set('mission-dist', `${Math.round(job.dist)} m · ${Math.ceil(job.time)}s restantes`);
        panel.style.borderLeftColor = '#2ee6d6';
      } else if (obj) {
        panel.classList.remove('hidden');
        this._set('mission-title', obj.title);
        this._set('mission-objective', obj.text);
        const d = game.missions.distance();
        this._set('mission-dist', d > 0 ? `~${Math.round(d)} m até o objetivo` : '');
        panel.style.borderLeftColor = '';
      } else {
        panel.classList.add('hidden');
      }
    }
  }

  _set(id, text) {
    if (this._cache[id] === text) return;
    this._cache[id] = text;
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  }

  _bar(id, pct) {
    const v = clamp(pct, 0, 100);
    if (this._cache[id] === v) return;
    this._cache[id] = v;
    const el = document.getElementById(id);
    if (el) el.style.width = v + '%';
  }

  /* ------------------------------------------------------------------ */
  /*  MAPS                                                              */
  /* ------------------------------------------------------------------ */
  drawMinimap(game) {
    const c = this.$('minimap');
    if (!c || !game.world.mapCanvas) return;
    const ctx = c.getContext('2d');
    const w = c.width, h = c.height;
    const map = game.world.mapCanvas;
    const worldMin = game.world.mapWorldMin;
    const scale = game.world.mapScale;
    const p = game.player.position;
    const spanWorld = 380;
    const spanPx = spanWorld * scale;
    let sx = (p.x - worldMin) * scale - spanPx / 2;
    let sy = (p.z - worldMin) * scale - spanPx / 2;
    sx = clamp(sx, 0, map.width - spanPx);
    sy = clamp(sy, 0, map.height - spanPx);
    ctx.clearRect(0, 0, w, h);
    ctx.drawImage(map, sx, sy, spanPx, spanPx, 0, 0, w, h);
    ctx.fillStyle = 'rgba(4,8,16,.28)';
    ctx.fillRect(0, 0, w, h);
    const toScreen = (x, z) => ({
      x: ((x - worldMin) * scale - sx) / spanPx * w,
      y: ((z - worldMin) * scale - sy) / spanPx * h,
    });
    // police
    ctx.fillStyle = '#ff4d5e';
    for (const off of game.police.officers) {
      if (off.removed) continue;
      const q = toScreen(off.position.x, off.position.z);
      if (q.x < 0 || q.y < 0 || q.x > w || q.y > h) continue;
      ctx.beginPath(); ctx.arc(q.x, q.y, 4, 0, Math.PI * 2); ctx.fill();
    }
    // pois
    for (const poi of game.world.pois) {
      const q = toScreen(poi.position.x, poi.position.z);
      if (q.x < 4 || q.y < 4 || q.x > w - 4 || q.y > h - 4) continue;
      ctx.fillStyle = poi.color || '#2ee6d6';
      ctx.beginPath(); ctx.arc(q.x, q.y, 3.2, 0, Math.PI * 2); ctx.fill();
    }
    // job
    const job = game.missions.job;
    if (job) {
      const q = toScreen(job.target.x, job.target.z);
      ctx.strokeStyle = '#2ee6d6'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(q.x, q.y, 9, 0, Math.PI * 2); ctx.stroke();
    }
    // mission
    const mt = game.missions.target();
    if (mt) {
      const q = toScreen(mt.x, mt.z);
      ctx.strokeStyle = '#ffcf5c'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(q.x, q.y, 9, 0, Math.PI * 2); ctx.stroke();
    }
    this._playerArrow(ctx, w / 2, h / 2, game.player.mode === 'vehicle' && game.player.vehicle ? game.player.vehicle.heading : game.player.heading);
  }

  _playerArrow(ctx, x, y, heading) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(Math.PI - heading);
    ctx.fillStyle = '#fff';
    ctx.strokeStyle = 'rgba(0,0,0,.7)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, -11); ctx.lineTo(7, 8); ctx.lineTo(0, 4); ctx.lineTo(-7, 8);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();
  }

  drawBigMap(game) {
    const c = this.$('bigmap');
    if (!c || !game.world.mapCanvas) return;
    const ctx = c.getContext('2d');
    const w = c.width, h = c.height;
    const map = game.world.mapCanvas;
    const worldMin = game.world.mapWorldMin;
    ctx.clearRect(0, 0, w, h);
    ctx.drawImage(map, 0, 0, w, h);
    const toScreen = (x, z) => ({
      x: (x - worldMin) / 2800 * w,
      y: (z - worldMin) / 2800 * h,
    });
    for (const poi of game.world.pois) {
      const q = toScreen(poi.position.x, poi.position.z);
      ctx.fillStyle = poi.color || '#2ee6d6';
      ctx.beginPath(); ctx.arc(q.x, q.y, 7, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.8)';
      ctx.font = '600 15px system-ui';
      ctx.fillText(poi.name, q.x + 11, q.y + 5);
    }
    for (const off of game.police.officers) {
      if (off.removed) continue;
      const q = toScreen(off.position.x, off.position.z);
      ctx.fillStyle = '#ff4d5e';
      ctx.beginPath(); ctx.arc(q.x, q.y, 6, 0, Math.PI * 2); ctx.fill();
    }
    const job = game.missions.job;
    if (job) {
      const q = toScreen(job.target.x, job.target.z);
      ctx.strokeStyle = '#2ee6d6'; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.arc(q.x, q.y, 18, 0, Math.PI * 2); ctx.stroke();
    }
    const mt = game.missions.target();
    if (mt) {
      const q = toScreen(mt.x, mt.z);
      ctx.strokeStyle = '#ffcf5c'; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.arc(q.x, q.y, 20, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = '#ffcf5c';
      ctx.beginPath(); ctx.arc(q.x, q.y, 6, 0, Math.PI * 2); ctx.fill();
    }
    const pq = toScreen(game.player.position.x, game.player.position.z);
    this._playerArrow(ctx, pq.x, pq.y, game.player.mode === 'vehicle' && game.player.vehicle ? game.player.vehicle.heading : game.player.heading);
    // scale up arrow
  }

  /* ------------------------------------------------------------------ */
  /*  PHONE                                                             */
  /* ------------------------------------------------------------------ */
  openPhoneApp(app, game) {
    const view = this.$('phone-app-view');
    const home = this.$('phone-home');
    if (!view) return;
    if (!app) {
      view.classList.remove('open');
      home?.classList.remove('hidden');
      view.innerHTML = '';
      return;
    }
    home?.classList.add('hidden');
    view.classList.add('open');
    view.innerHTML = this._phoneHTML(app, game);
  }

  _phoneHTML(app, game) {
    const s = game.state;
    if (app === 'map') {
      return `<h3>🗺️ MAPA</h3>
        <p style="opacity:.7">Navegue pela cidade, veja lojas, missões e a delegacia.</p>
        <button class="mini" data-phone-action="open-map">Abrir mapa completo</button>`;
    }
    if (app === 'bank') {
      return `<h3>💳 BANCO VICE</h3>
        <div class="row"><span>Dinheiro em mãos</span><b>${formatMoney(s.money)}</b></div>
        <div class="row"><span>Conta bancária</span><b>${formatMoney(s.bank)}</b></div>
        <div class="row"><span>Procurado</span><b>${s.wanted} estrela(s)</b></div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:12px">
          <button class="mini" data-phone-action="deposit:500">Depositar $500</button>
          <button class="mini" data-phone-action="deposit:all">Depositar tudo</button>
          <button class="mini" data-phone-action="withdraw:500">Sacar $500</button>
          <button class="mini" data-phone-action="withdraw:all">Sacar tudo</button>
        </div>`;
    }
    if (app === 'music') {
      return `<h3>🎵 RÁDIO</h3>
        <div class="row"><span>Rádio</span><b>${game.audio.radioOn ? 'LIGADO' : 'DESLIGADO'}</b></div>
        <div style="display:flex;flex-direction:column;gap:6px;margin-top:10px">
          ${game.audio.stations.map((st, i) => `<button class="mini" data-phone-action="radio:${i}">${st.name} — ${st.genre}</button>`).join('')}
          <button class="mini" data-phone-action="radio-toggle">${game.audio.radioOn ? 'Desligar rádio' : 'Ligar rádio'}</button>
        </div>`;
    }
    if (app === 'jobs') {
      const j = game.missions.job;
      return `<h3>💼 TRABALHOS</h3>
        ${j ? `<div class="row"><span>Ativo</span><b>${j.title} · ${Math.ceil(j.time)}s</b></div>` : '<p style="opacity:.65">Nenhum trabalho ativo.</p>'}
        <div style="display:flex;flex-direction:column;gap:6px;margin-top:10px">
          <button class="mini" data-phone-action="job:delivery">Entrega Vice — $480</button>
          <button class="mini" data-phone-action="job:race">Corrida da Praia — $1.800</button>
        </div>
        <p style="opacity:.5;font-size:10px;margin-top:10px">Dirija até o marcador antes do tempo acabar.</p>`;
    }
    if (app === 'messages') {
      const obj = game.missions.objective();
      const thread = game.missions.active ? `Rafa: ${obj ? obj.text : 'Me chama quando terminar.'}` : 'Rafa: A cidade é sua. Aparece no bar quando quiser.';
      return `<h3>💬 MENSAGENS</h3>
        <div class="msg-bubble">${thread}<small>Rafa · agora</small></div>
        <div class="msg-bubble me">Tô indo. <small>você · agora</small></div>
        <div class="row"><span>Bianca</span><b>Vista a praia hoje?</b></div>
        <div class="row"><span>Zeca</span><b>O cassino tá pagando bem…</b></div>`;
    }
    if (app === 'contacts') {
      return `<h3>👤 CONTATOS</h3>
        <div class="row"><span>Rafa</span><b>Chefe</b></div>
        <div class="row"><span>Bianca</span><b>Praia</b></div>
        <div class="row"><span>Zeca</span><b>Bar do Zé</b></div>
        <div class="row"><span>Tuca</span><b>Mecânico</b></div>
        <div class="row"><span>Delegacia Vice</span><b>911</b></div>
        <p style="opacity:.5;font-size:10px;margin-top:10px">Ligações e mensagens são ambiente. Missões aparecem no diário (Tab).</p>`;
    }
    if (app === 'camera') {
      const photos = game.photos || [];
      return `<h3>📷 CÂMERA</h3>
        <div class="camera-view"><canvas id="photo-preview" width="320" height="190" style="width:100%;height:100%"></canvas></div>
        <button class="mini" data-phone-action="snap">Tirar foto</button>
        <div class="gallery" style="margin-top:10px">${photos.map((p) => `<img src="${p}" alt="foto">`).join('')}</div>`;
    }
    if (app === 'settings') {
      return `<h3>⚙️ AJUSTES</h3>
        <div class="row"><span>Qualidade</span><b>${game.settings.quality.toUpperCase()}</b></div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:10px">
          ${['low', 'medium', 'high'].map((q) => `<button class="mini" data-phone-action="quality:${q}">${q.toUpperCase()}</button>`).join('')}
          <button class="mini" data-phone-action="open-settings">Mais ajustes</button>
          <button class="mini" data-phone-action="save">Salvar jogo</button>
        </div>`;
    }
    return '<h3>VICE OS</h3><p style="opacity:.6">Escolha um aplicativo.</p>';
  }

  showJournal(html) {
    const content = this.$('journal-content');
    if (content) content.innerHTML = html;
    this.setJournalVisible(true);
  }
}
