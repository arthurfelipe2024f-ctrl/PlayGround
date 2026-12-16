import './styles.css';
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

import { clamp, formatMoney, formatTime, rand } from './core/utils.js';
import { Input, isMobileViewport } from './core/input.js';
import { AudioEngine } from './core/audio.js';
import { World, CITY } from './world/world.js';
import { Player, WEAPONS } from './entities/player.js';
import { Vehicle, VEHICLE_DEFS, createVehicleAt } from './entities/vehicles.js';
import { Traffic } from './entities/traffic.js';
import { Pedestrians } from './entities/pedestrians.js';
import { Police } from './entities/police.js';
import { Enemies } from './entities/enemies.js';
import { Interiors } from './systems/interiors.js';
import { Weather } from './systems/weather.js';
import { Missions } from './systems/missions.js';
import { Effects } from './systems/effects.js';
import { GameUI } from './ui.js';

const SAVE_KEY = 'vice-shores-save-v1';
const SETTINGS_KEY = 'vice-shores-settings-v1';
const MAG = { pistol: 12, smg: 30 };
const SHIRTS = [0xf2ede2, 0xff5d7a, 0x2ee6d6, 0xffcf5c, 0x22262e, 0x7a3a8a, 0x3f7a4a, 0xff9e4a];

function freshState() {
  return {
    money: 2500,
    bank: 12000,
    wanted: 0,
    heat: 0,
    ammo: { pistol: 12, smg: 0 },
    reserve: { pistol: 36, smg: 0 },
    owned: { pistol: true, smg: false },
  };
}

function freshStats() {
  return { health: 100, maxHealth: 100, armor: 0, hunger: 100, energy: 100 };
}

class Game {
  constructor() {
    this.canvas = document.getElementById('game-canvas');
    this.mobile = isMobileViewport();
    this.settings = this._loadSettings();
    this.state = freshState();
    this.stats = freshStats();
    this.photos = [];
    this.vehicles = [];
    this.started = false;
    this.paused = false;
    this.menuMode = true;
    this.elapsed = 0;
    this.lastCrime = -999;
    this.lastShotCrime = -999;
    this.autoReloadCd = 0;
    this.respawning = false;
    this.hudTimer = 0;
    this.mapTimer = 0;
    this.nearVehicle = null;
    this.nearTrafficCar = null;
    this.nearPOI = null;
    this.menuAngle = 0;
    this.lastTime = performance.now();
    this.missionHintCd = 0;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x0a1020);
    this.camera = new THREE.PerspectiveCamera(68, innerWidth / innerHeight, 0.2, 4600);

    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: !this.mobile,
      powerPreference: 'high-performance',
      preserveDrawingBuffer: true,
    });
    this.renderer.setPixelRatio(Math.min(devicePixelRatio || 1, this.mobile ? 1.5 : 2));
    this.renderer.setSize(innerWidth, innerHeight);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.05;

    this.ui = new GameUI(this);
    this.input = new Input(this.canvas);
    this.audio = new AudioEngine();
    this.effects = null;

    this._setupComposer();
    this._bindUI();
    this._bindResize();
    this._emitStartup();
  }

  _emitStartup() {
    // Visual hint while the world finishes loading.
    this.ui.setLoading(0.02, 'Iniciando Vice Shores…');
  }

  _loadSettings() {
    const defaults = {
      quality: this.mobile ? 'low' : 'medium',
      draw: 70,
      shadows: !this.mobile,
      bloom: !this.mobile,
      traffic: this.mobile ? 18 : 30,
      peds: this.mobile ? 20 : 32,
      cine: false,
      vol: 60,
      music: 45,
      sfx: 70,
      radio: true,
      sensitivity: 0.0024,
    };
    try {
      const raw = localStorage.getItem(SETTINGS_KEY);
      if (raw) return { ...defaults, ...JSON.parse(raw) };
    } catch { /* ignore */ }
    return defaults;
  }

  _saveSettings() {
    try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(this.settings)); } catch { /* ignore */ }
  }

  _setupComposer() {
    this.composer = new EffectComposer(this.renderer);
    this.renderPass = new RenderPass(this.scene, this.camera);
    this.composer.addPass(this.renderPass);
    this.bloomPass = new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), 0.5, 0.42, 0.86);
    this.composer.addPass(this.bloomPass);
    this.outputPass = new OutputPass();
    this.composer.addPass(this.outputPass);
    this.useBloom = false;
  }

  _refreshBloom() {
    this.useBloom = !!this.settings.bloom && this.settings.quality !== 'low';
    this.bloomPass.enabled = this.useBloom;
  }

  /* ------------------------------------------------------------------ */
  /*  INIT                                                              */
  /* ------------------------------------------------------------------ */
  async init() {
    this.ui.applySettings?.();
    this.world = new World(this.scene, this.settings.quality);
    this.camera.far = 600 + this.settings.draw * 8;
    this.camera.updateProjectionMatrix();
    await this.world.build((p, text) => this.ui.setLoading(p * 0.86, text));

    this.ui.setLoading(0.88, 'Dando vida à cidade…');
    await new Promise((r) => requestAnimationFrame(r));

    this.player = new Player(this.scene, this.world, this.stats);
    this.weather = new Weather(this.scene, this.world, this.audio);
    this.traffic = new Traffic(this.scene, this.world, Math.min(34, this.settings.traffic));
    this.pedestrians = new Pedestrians(this.scene, this.world, Math.min(70, this.settings.peds));
    this.police = new Police(this.scene, this.world, this);
    this.enemies = new Enemies(this.scene, this.world, this);
    this.interiors = new Interiors(this.scene, this.world, this);
    this.missions = new Missions(this);
    this.effects = new Effects(this.scene, this.world);

    this._buildDoorMarkers();
    this._spawnStarterVehicles();
    this._applyQuality(true);
    this._syncSettingsUI();
    this._enableContinue();
    this.ui.setLoading(1, 'Pronto');
    this.ui.showLoading(false);
    this.ui.showMenu(true);
    this.ui.showHUD(false);

    this.menuFocus = new THREE.Vector3(CITY.spawn.x, 1.2, CITY.spawn.z);
    this.camera.position.set(CITY.spawn.x + 26, 12, CITY.spawn.z + 22);
    this.camera.lookAt(CITY.spawn.x - 12, 3, CITY.spawn.z - 6);

    this.ready = true;
    requestAnimationFrame((t) => this._loop(t));
  }

  _buildDoorMarkers() {
    const geo = new THREE.RingGeometry(1.0, 1.35, 24);
    for (const poi of this.world.pois) {
      if (!poi.interior) continue;
      const mat = new THREE.MeshBasicMaterial({
        color: poi.color ? new THREE.Color(poi.color) : new THREE.Color(0xffcf5c),
        transparent: true, opacity: .42, side: THREE.DoubleSide, depthWrite: false,
      });
      const m = new THREE.Mesh(geo, mat);
      m.rotation.x = -Math.PI / 2;
      const d = poi.door || poi.position;
      m.position.set(d.x, 0.14, d.z);
      this.scene.add(m);
    }
  }

  _spawnStarterVehicles() {
    for (const v of this.vehicles) v.destroy();
    this.vehicles.length = 0;
    const spawn = CITY.spawn;
    this.spawnVehicle('sedan', spawn.x - 14, spawn.z + 10, -Math.PI / 2, 0x2a8a9a);
    this.spawnVehicle('boat', 1046, 455, Math.PI * 0.9, 0xf0ede4);
  }

  spawnVehicle(type, x, z, heading = 0, color = 0xd94a4a, opts = {}) {
    const v = new Vehicle(this.scene, this.world, type, color, opts);
    v.place(x, z, heading);
    this.vehicles.push(v);
    return v;
  }

  removeVehicle(v) {
    const i = this.vehicles.indexOf(v);
    if (i >= 0) this.vehicles.splice(i, 1);
    v.destroy();
  }

  /* ------------------------------------------------------------------ */
  /*  UI BINDINGS                                                       */
  /* ------------------------------------------------------------------ */
  _bindUI() {
    const $ = (id) => document.getElementById(id);
    $('btn-play')?.addEventListener('click', () => this.play(false));
    $('btn-continue')?.addEventListener('click', () => this.play(true));
    $('btn-menu-settings')?.addEventListener('click', () => this.openPause('settings', true));
    $('btn-menu-controls')?.addEventListener('click', () => this.openPause('controls', true));
    $('btn-menu-credits')?.addEventListener('click', () => {
      this.ui.bigHint('VICE SHORES', 'Projeto original de mundo aberto. Three.js + Vite, 100% procedural.© 2026', 5);
    });

    $('btn-pause')?.addEventListener('click', () => this.openPause('main'));
    $('btn-resume')?.addEventListener('click', () => this.closePause());
    $('btn-pause-close')?.addEventListener('click', () => this.closePause());
    $('btn-save')?.addEventListener('click', () => { this.saveGame(); this.updatePauseStats(); });
    $('btn-load')?.addEventListener('click', () => {
      if (!this.started) { this.play(true); return; }
      this.loadGame(); this.closePause();
    });
    $('btn-quit')?.addEventListener('click', () => this.quitToMenu());

    $('btn-phone')?.addEventListener('click', () => this.togglePhone());
    $('btn-map')?.addEventListener('click', () => this.toggleMap());
    $('phone-close')?.addEventListener('click', () => this.togglePhone(false));
    $('map-close')?.addEventListener('click', () => this.toggleMap(false));
    document.getElementById('journal-close')?.addEventListener('click', () => this.toggleJournal(false));

    for (const app of document.querySelectorAll('#phone-home .app')) {
      app.addEventListener('click', () => this.ui.openPhoneApp(app.dataset.app, this));
    }
    $('phone-app-view')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-phone-action]');
      if (!btn) return;
      this._phoneAction(btn.dataset.phoneAction);
    });

    // touch-only top actions
    for (const btn of document.querySelectorAll('.tbtn[data-act="phone"], .tbtn[data-act="map"]')) {
      const act = btn.dataset.act;
      const fn = (e) => { e.preventDefault(); if (act === 'phone') this.togglePhone(); else this.toggleMap(); };
      btn.addEventListener('click', fn);
    }

    $('set-quality')?.addEventListener('change', (e) => { this.settings.quality = e.target.value; this._applyQuality(); this._saveSettings(); });
    $('set-draw')?.addEventListener('input', (e) => {
      this.settings.draw = +e.target.value;
      const val = $('set-draw-val'); if (val) val.textContent = e.target.value + '%';
      this._applyDraw();
      this._saveSettings();
    });
    $('set-shadows')?.addEventListener('change', (e) => { this.settings.shadows = e.target.checked; this._applyQuality(); this._saveSettings(); });
    $('set-bloom')?.addEventListener('change', (e) => { this.settings.bloom = e.target.checked; this._refreshBloom(); this._saveSettings(); });
    $('set-traffic')?.addEventListener('input', (e) => {
      this.settings.traffic = +e.target.value;
      const val = $('set-traffic-val'); if (val) val.textContent = e.target.value;
      this.traffic?.setCount(Math.min(34, +e.target.value));
      this._saveSettings();
    });
    $('set-peds')?.addEventListener('input', (e) => {
      this.settings.peds = +e.target.value;
      const val = $('set-peds-val'); if (val) val.textContent = e.target.value;
      this.pedestrians?.setCount(+e.target.value);
      this._saveSettings();
    });
    $('set-cine')?.addEventListener('change', (e) => {
      this.settings.cine = e.target.checked;
      document.getElementById('cinematic-bars')?.classList.toggle('on', this.settings.cine && this.started && !this.ui.blocking);
      this._saveSettings();
    });
    $('set-vol')?.addEventListener('input', (e) => {
      this.settings.vol = +e.target.value;
      const val = $('set-vol-val'); if (val) val.textContent = e.target.value;
      this.audio.setVolumes({ master: +e.target.value / 100 });
      this._saveSettings();
    });
    $('set-music')?.addEventListener('input', (e) => {
      this.settings.music = +e.target.value;
      const val = $('set-music-val'); if (val) val.textContent = e.target.value;
      this.audio.setVolumes({ music: +e.target.value / 100 });
      this._saveSettings();
    });
    $('set-sfx')?.addEventListener('input', (e) => {
      this.settings.sfx = +e.target.value;
      const val = $('set-sfx-val'); if (val) val.textContent = e.target.value;
      this.audio.setVolumes({ sfx: +e.target.value / 100 });
      this._saveSettings();
    });
    $('set-radio')?.addEventListener('change', (e) => {
      this.settings.radio = e.target.checked;
      this.audio.toggleRadio(e.target.checked);
      this._saveSettings();
    });

    this.input.onKey = (code) => this._hotkey(code);
    this.canvas.addEventListener('mousedown', () => {
      if (this.started && !this.paused && !this.ui.blocking) this.input.lockPointer();
    });
  }

  _syncSettingsUI() {
    const s = this.settings;
    const $ = (id) => document.getElementById(id);
    if ($('set-quality')) $('set-quality').value = s.quality;
    if ($('set-draw')) { $('set-draw').value = s.draw; const v = $('set-draw-val'); if (v) v.textContent = s.draw + '%'; }
    if ($('set-shadows')) $('set-shadows').checked = s.shadows;
    if ($('set-bloom')) $('set-bloom').checked = s.bloom;
    if ($('set-traffic')) { $('set-traffic').value = s.traffic; const v = $('set-traffic-val'); if (v) v.textContent = s.traffic; }
    if ($('set-peds')) { $('set-peds').value = s.peds; const v = $('set-peds-val'); if (v) v.textContent = s.peds; }
    if ($('set-cine')) $('set-cine').checked = s.cine;
    if ($('set-vol')) { $('set-vol').value = s.vol; const v = $('set-vol-val'); if (v) v.textContent = s.vol; }
    if ($('set-music')) { $('set-music').value = s.music; const v = $('set-music-val'); if (v) v.textContent = s.music; }
    if ($('set-sfx')) { $('set-sfx').value = s.sfx; const v = $('set-sfx-val'); if (v) v.textContent = s.sfx; }
    if ($('set-radio')) $('set-radio').checked = s.radio;
    this._refreshBloom();
  }

  _applyDraw() {
    if (!this.camera) return;
    this.camera.far = 600 + this.settings.draw * 8;
    this.camera.updateProjectionMatrix();
  }

  _applyQuality(initial = false) {
    if (!this.world) return;
    const q = this.settings.quality;
    this.world.setQuality(q);
    const ratio = q === 'low' ? 1 : q === 'high' ? Math.min(devicePixelRatio || 1, 2) : Math.min(devicePixelRatio || 1, 1.5);
    this.renderer.setPixelRatio(this.mobile && q === 'high' ? Math.min(ratio, 1.75) : ratio);
    this.renderer.setSize(innerWidth, innerHeight);
    this.composer.setSize(innerWidth, innerHeight);
    if (this.world.sun) this.world.sun.castShadow = this.settings.shadows && q !== 'low';
    this.renderer.shadowMap.enabled = !!this.settings.shadows;
    if (!initial) {
      this.scene.traverse((o) => {
        if (o.material) {
          const mats = Array.isArray(o.material) ? o.material : [o.material];
          for (const m of mats) m.needsUpdate = true;
        }
      });
    }
    this._refreshBloom();
    this._applyDraw();
  }

  _bindResize() {
    addEventListener('resize', () => {
      this.camera.aspect = innerWidth / innerHeight;
      this.camera.updateProjectionMatrix();
      this.renderer.setPixelRatio(Math.min(devicePixelRatio || 1, this.settings.quality === 'high' ? 2 : this.settings.quality === 'medium' ? 1.5 : 1));
      this.renderer.setSize(innerWidth, innerHeight);
      this.composer.setSize(innerWidth, innerHeight);
    });
  }

  /* ------------------------------------------------------------------ */
  /*  FLOW                                                              */
  /* ------------------------------------------------------------------ */
  async play(loadSave) {
    if (!this.ready) return;
    try { await this.audio.init(); } catch { /* audio is optional */ }
    this.audio.setVolumes({ master: this.settings.vol / 100, music: this.settings.music / 100, sfx: this.settings.sfx / 100 });
    this.audio.toggleRadio(this.settings.radio);
    this.audio.setStation(this.settings.radio ? 0 : 3);

    this.ui.showMenu(false);
    this.ui.showHUD(true);
    this.started = true;
    this.menuMode = false;
    this.paused = false;
    this.ui.blocking = false;
    this.ui.showPause(false);
    this.ui.setJournalVisible(false);

    if (loadSave && this._hasSave()) {
      this.loadGame();
    } else if (!loadSave) {
      this.newGame();
    }
    if (this.mobile) {
      document.getElementById('mobile-controls')?.classList.remove('hidden');
    }
    document.getElementById('cinematic-bars')?.classList.toggle('on', this.settings.cine);
    if (!this.mobile) this.input.lockPointer();
    this.ui.notify('Bem-vindo a Vice Shores. Tab abre o diário de missões.', 'mission');
  }

  newGame() {
    this.state = freshState();
    Object.assign(this.stats, freshStats());
    this.player.dead = false;
    this.player.swimming = false;
    this.player.setWeapon('fists');
    if (this.player.mode === 'vehicle' || this.player.mode === 'interior') {
      this.player.vehicle = null;
      this.player.interior = null;
      this.player.mode = 'foot';
      this.player.group.visible = true;
    }
    this.mode = 'foot';
    this.police.clear();
    this.enemies.clear();
    this.missions.clear();
    this.missions.completed = [];
    this.world.time = 15.6;
    this.world.dayCount = 1;
    this.world.clearRoute();
    this._teleportSpawn();
    this._spawnStarterVehicles();
    this.photos = [];
    this.lastCrime = -999;
    this.elapsed = 0;
    this._snapCamera();
    this.missions.start(0);
    this.audio.playAlert();
    this.updatePauseStats();
  }

  _teleportSpawn() {
    const s = CITY.spawn;
    this.player.teleport(s.x, 0.14, s.z, s.heading);
    this.player.yaw = s.heading + Math.PI;
    this.player.pitch = -0.08;
    this.player.heading = s.heading;
    this.player.velocity.set(0, 0, 0);
  }

  _snapCamera() {
    const p = this.player;
    const pivot = new THREE.Vector3(p.position.x, p.position.y + 1.5, p.position.z);
    const cosP = Math.cos(p.pitch), sinP = Math.sin(p.pitch);
    const dir = new THREE.Vector3(-Math.sin(p.yaw) * cosP, sinP, -Math.cos(p.yaw) * cosP);
    this.camera.position.copy(pivot).addScaledVector(dir, -5.2).add(new THREE.Vector3(0, 1.1, 0));
    this.camera.lookAt(pivot.clone().add(new THREE.Vector3(-Math.sin(p.yaw) * 3, .2, -Math.cos(p.yaw) * 3)));
  }

  quitToMenu() {
    if (this.started) this.saveGame(true);
    this.started = false;
    this.menuMode = true;
    this.paused = false;
    this.ui.blocking = false;
    this.ui.showPause(false);
    this.ui.showHUD(false);
    this.ui.showMenu(true);
    this.ui.showPhone(false);
    this.ui.showMap(false);
    this.ui.setJournalVisible(false);
    this.audio.setEngine(false, 0, 0, 'car');
    this.audio.setSiren(false);
    this.input.unlockPointer();
    this.audio.setStation(3);
    this._enableContinue();
  }

  openPause(tab = 'main', fromMenu = false) {
    if (!this.started && !fromMenu) return;
    this._pauseFromMenu = fromMenu && !this.started;
    this.paused = true;
    this.ui.showPause(true);
    this.ui.showPauseTab(tab);
    this.updatePauseStats();
    this.input.unlockPointer();
    if (fromMenu) this.ui.showMenu(false);
  }

  closePause() {
    this.ui.showPause(false);
    if (this._pauseFromMenu) {
      this._pauseFromMenu = false;
      this.paused = false;
      if (!this.started) this.ui.showMenu(true);
      return;
    }
    if (!this.started) { this.ui.showMenu(true); return; }
    this.paused = false;
    this.ui.blocking = false;
    if (!this.mobile) this.input.lockPointer();
  }

  updatePauseStats() {
    const el = document.getElementById('pause-stats');
    if (!el || !this.started) return;
    const obj = this.missions?.objective();
    const job = this.missions?.jobInfo();
    el.innerHTML = `
      <div>Dinheiro: <b>${formatMoney(this.state.money)}</b> · Banco: <b>${formatMoney(this.state.bank)}</b></div>
      <div>Dia ${this.world?.dayCount ?? 1} · ${formatTime(this.world?.time ?? 0)} · ${this.world?.districtAt(this.player.position.x, this.player.position.z).name ?? ''}</div>
      <div>Missão: <b>${job ? job.title : obj ? obj.text : 'nenhuma'}</b></div>
      <div>Veículos na garagem: <b>${this.vehicles.length}</b> · Procurado: <b>${this.state.wanted}★</b></div>`;
  }

  /* ------------------------------------------------------------------ */
  /*  HOTKEYS / OVERLAYS                                                */
  /* ------------------------------------------------------------------ */
  _hotkey(code) {
    if (!this.started) return;
    const phoneOpen = !this.ui.phone?.classList.contains('hidden');
    const mapOpen = !this.ui.mapOverlay?.classList.contains('hidden');
    const journalOpen = !this.ui.journal?.classList.contains('hidden');

    if (code === 'Escape') {
      if (phoneOpen) { this.togglePhone(false); return; }
      if (mapOpen) { this.toggleMap(false); return; }
      if (journalOpen) { this.toggleJournal(false); return; }
      if (this.paused) this.closePause(); else this.openPause('main');
      return;
    }
    if (this.paused) return;

    if (code === 'KeyP') { this.togglePhone(); return; }
    if (code === 'KeyM') { this.toggleMap(); return; }
    if (code === 'Tab') { this.toggleJournal(); return; }
    if (this.ui.blocking) return;

    if (code === 'KeyE') { this.interact(); return; }
    if (code === 'KeyF') { this.toggleVehicle(); return; }
    if (code === 'KeyQ') { this.cycleRadio(); return; }
    if (code === 'KeyR') { this.reloadWeapon(true); return; }
    if (code === 'Digit1') { this.switchWeapon('fists'); return; }
    if (code === 'Digit2') { this.switchWeapon('pistol'); return; }
    if (code === 'Digit3') { this.switchWeapon('smg'); return; }
    if (code === 'KeyH' && this.player.mode === 'vehicle') { this.audio.playHorn(); return; }
    if (code === 'Space' && this.player.mode === 'vehicle' && this.player.vehicle?.def.kind === 'heli') {
      // Space is routed through the vehicle controls; nothing to do here.
    }
  }

  setBlocking(v) {
    this.ui.blocking = v;
    if (v) this.input.unlockPointer();
    else if (this.started && !this.paused && !this.mobile) this.input.lockPointer();
    document.getElementById('cinematic-bars')?.classList.toggle('on', this.settings.cine && !v && this.started);
  }

  togglePhone(force) {
    if (!this.started || this.paused) return;
    const show = force === undefined ? this.ui.phone.classList.contains('hidden') : force;
    this.ui.showPhone(show);
    this.ui.openPhoneApp(null, this);
    this.setBlocking(show);
    this.audio.playClick();
  }

  toggleMap(force) {
    if (!this.started || this.paused) return;
    const show = force === undefined ? this.ui.mapOverlay.classList.contains('hidden') : force;
    this.ui.showMap(show);
    this.setBlocking(show);
    if (show) this.ui.drawBigMap(this);
    this.audio.playClick();
  }

  toggleJournal(force) {
    if (!this.started || this.paused) return;
    const show = force === undefined ? this.ui.journal.classList.contains('hidden') : force;
    if (show) this.ui.showJournal(this.missions.journalHTML());
    else this.ui.setJournalVisible(false);
    this.setBlocking(show);
    this.audio.playClick();
  }

  cycleRadio() {
    const st = this.audio.cycleStation();
    this.settings.radio = this.audio.station < 3;
    this.audio.toggleRadio(this.settings.radio);
    this.ui.radioToast(`📻 ${st.name} · ${st.genre}`);
    this._saveSettings();
  }

  _phoneAction(action) {
    const [cmd, arg] = action.split(':');
    if (cmd === 'open-map') { this.togglePhone(false); this.toggleMap(true); return; }
    if (cmd === 'open-settings') { this.togglePhone(false); this.openPause('settings'); return; }
    if (cmd === 'save') { this.saveGame(); this.ui.openPhoneApp('settings', this); return; }
    if (cmd === 'snap') { this.snapPhoto(); this.ui.openPhoneApp('camera', this); this._drawPhotoPreview(); return; }
    if (cmd === 'quality') { this.settings.quality = arg; this._applyQuality(); this._saveSettings(); this._syncSettingsUI(); this.ui.openPhoneApp('settings', this); return; }
    if (cmd === 'radio') {
      const i = +arg;
      const st = this.audio.setStation(i);
      this.settings.radio = i < 3;
      this.audio.toggleRadio(i < 3);
      this.ui.radioToast(`📻 ${st.name}`);
      this.ui.openPhoneApp('music', this);
      this._saveSettings();
      return;
    }
    if (cmd === 'radio-toggle') {
      this.settings.radio = !this.settings.radio;
      this.audio.toggleRadio(this.settings.radio);
      this.ui.openPhoneApp('music', this);
      this._saveSettings();
      return;
    }
    if (cmd === 'deposit' || cmd === 'withdraw') {
      const amount = arg === 'all' ? Infinity : +arg;
      if (cmd === 'deposit') {
        const v = Math.min(this.state.money, amount);
        if (v <= 0) this.ui.notify('Sem dinheiro em mãos.', 'warn');
        else { this.state.money -= v; this.state.bank += v; this.audio.playCash(); this.ui.notify(`Depositado ${formatMoney(v)}`, 'money'); }
      } else {
        const v = Math.min(this.state.bank, amount);
        if (v <= 0) this.ui.notify('Saldo bancário insuficiente.', 'warn');
        else { this.state.bank -= v; this.state.money += v; this.audio.playCash(); this.ui.notify(`Sacado ${formatMoney(v)}`, 'money'); }
      }
      this.ui.openPhoneApp('bank', this);
      return;
    }
    if (cmd === 'job') {
      const ok = arg === 'delivery' ? this.missions.startDelivery() : this.missions.startRace();
      if (ok) this.togglePhone(false);
      return;
    }
  }

  _drawPhotoPreview() {
    const c = document.getElementById('photo-preview');
    if (!c || !this.photos[0]) return;
    const ctx = c.getContext('2d');
    const img = new Image();
    img.onload = () => ctx.drawImage(img, 0, 0, c.width, c.height);
    img.src = this.photos[0];
  }

  snapPhoto() {
    try {
      if (this.useBloom) this.composer.render(); else this.renderer.render(this.scene, this.camera);
      const url = this.canvas.toDataURL('image/jpeg', .55);
      this.photos.unshift(url);
      this.photos = this.photos.slice(0, 6);
      this.audio.playClick();
      this.ui.notify('Foto salva na galeria.', 'mission');
    } catch {
      this.ui.notify('Não foi possível capturar a foto.', 'warn');
    }
  }

  /* ------------------------------------------------------------------ */
  /*  GAMEPLAY HELPERS                                                  */
  /* ------------------------------------------------------------------ */
  weaponDef() { return WEAPONS[this.player.weapon] || WEAPONS.fists; }

  switchWeapon(name) {
    if (!WEAPONS[name]) return;
    if (name !== 'fists' && !this.state.owned[name]) {
      this.ui.notify('Você não tem essa arma. Compre na Armas Vice.', 'warn');
      this.audio.playClick();
      return;
    }
    this.player.setWeapon(name);
    this.audio.playClick();
    this.ui.notify('Arma: ' + WEAPONS[name].name, '');
  }

  reloadWeapon(manual = false) {
    const w = this.player.weapon;
    if (w === 'fists') return;
    const mag = MAG[w] || 12;
    const cur = this.state.ammo[w] ?? 0;
    const reserve = this.state.reserve[w] ?? 0;
    if (cur >= mag) { if (manual) this.ui.notify('Carregador cheio.', ''); return; }
    if (reserve <= 0) { if (manual) this.ui.notify('Sem munição reserva.', 'warn'); return; }
    const take = Math.min(mag - cur, reserve);
    this.state.ammo[w] = cur + take;
    this.state.reserve[w] = reserve - take;
    this.audio.playClick();
    this.autoReloadCd = .7;
  }

  commitCrime(stars = 1) {
    this.state.wanted = clamp(this.state.wanted + stars, 0, 5);
    this.lastCrime = this.elapsed;
    if (stars > 0) this.audio.playAlert();
  }

  onGunshot(pos) {
    this.pedestrians.panic(pos, 34);
    if (this.elapsed - this.lastShotCrime > 7) {
      this.lastShotCrime = this.elapsed;
      this.commitCrime(1);
    }
    const nearCop = this.police.officers.some((o) => !o.removed && Math.hypot(o.position.x - pos.x, o.position.z - pos.z) < 38);
    if (nearCop) this.commitCrime(1);
  }

  playerMelee() {
    const p = this.player;
    const origin = new THREE.Vector3(p.position.x, p.position.y + 1.2, p.position.z);
    const dir = new THREE.Vector3(-Math.sin(p.yaw), 0, -Math.cos(p.yaw));
    let best = null, bd = 2.6;
    for (const e of this.enemies.list) {
      if (e.down || e.removed) continue;
      const d = e.position.distanceTo(p.position);
      if (d < bd) {
        const to = new THREE.Vector3(e.position.x - origin.x, 0, e.position.z - origin.z).normalize();
        if (to.dot(dir) > .25) { bd = d; best = { type: 'enemy', e }; }
      }
    }
    if (!best) {
      const ped = this.pedestrians.nearest(p.position, 2.4);
      if (ped) best = { type: 'ped', ped };
    }
    if (best?.type === 'enemy') {
      this.enemies.damage(best.e, WEAPONS.fists.damage, this);
      this.effects.spawnSparks(best.e.position.clone().setY(1.2), 0xffcf5c);
      this.audio.playPunch();
    } else if (best?.type === 'ped') {
      this.pedestrians.hit(best.ped, dir, this, false);
      this.audio.playPunch();
      this.commitCrime(1);
    } else {
      this.audio.playPunch();
    }
  }

  playerShoot(origin, dir, def, assist) {
    const shootDir = dir.clone().normalize();
    if (assist) {
      const target = this._aimAssist(origin, shootDir, def.range);
      if (target) shootDir.copy(target).sub(origin).normalize();
    }
    // spread
    if (def.spread) {
      shootDir.x += rand(-def.spread, def.spread);
      shootDir.y += rand(-def.spread * .5, def.spread * .5);
      shootDir.z += rand(-def.spread, def.spread);
      shootDir.normalize();
    }

    let best = null;
    const eHit = this.enemies.hitScan(origin, shootDir, def.range);
    if (eHit) best = { dist: eHit.dist, kind: 'enemy', target: eHit.enemy };
    const pHit = this.police.hitScan(origin, shootDir, def.range);
    if (pHit && (!best || pHit.dist < best.dist)) best = { dist: pHit.dist, kind: 'police', target: pHit.officer };
    const pedHit = this.pedestrians.nearestToRay(origin, shootDir, def.range);
    if (pedHit && (!best || pedHit.dist < best.dist)) best = { dist: pedHit.dist, kind: 'ped', target: pedHit.ped };
    for (const v of this.vehicles) {
      const center = v.position.clone().setY(v.position.y + 1);
      const oc = center.clone().sub(origin);
      const t = oc.dot(shootDir);
      if (t < 0 || t > (best ? best.dist : def.range)) continue;
      const d2 = oc.lengthSq() - t * t;
      if (d2 < 2.1 * 2.1) { best = { dist: t, kind: 'vehicle', target: v }; break; }
    }
    for (const car of this.police.cars) {
      if (car.removed) continue;
      const oc = car.position.clone().setY(car.position.y + 1).sub(origin);
      const t = oc.dot(shootDir);
      if (t < 0 || t > (best ? best.dist : def.range)) continue;
      const d2 = oc.lengthSq() - t * t;
      if (d2 < 2.2 * 2.2) { best = { dist: t, kind: 'policeCar', target: car }; break; }
    }

    const hitPoint = best
      ? origin.clone().addScaledVector(shootDir, best.dist)
      : origin.clone().addScaledVector(shootDir, def.range);
    this.effects.spawnTracer(origin, hitPoint, 0xffe6a0);

    if (best) {
      if (best.kind === 'enemy') {
        this.enemies.damage(best.target, def.damage, this);
        this.effects.spawnBlood(hitPoint.clone().setY(hitPoint.y - .2));
        this.ui.notify('', '');
      } else if (best.kind === 'police') {
        this.police.damageOfficer(best.target, def.damage, this);
        this.effects.spawnBlood(hitPoint);
      } else if (best.kind === 'ped') {
        const killed = def.damage > 16 || Math.random() < .5;
        this.pedestrians.hit(best.target, shootDir, this, killed);
        this.commitCrime(1);
      } else if (best.kind === 'vehicle') {
        best.target.applyDamage(def.damage, this);
        this.effects.spawnSparks(hitPoint);
      } else if (best.kind === 'policeCar') {
        best.target.applyDamage(def.damage, this);
        this.effects.spawnSparks(hitPoint);
        if (best.target.health <= 0) this.commitCrime(1);
      }
    } else {
      if (this.world.isWater(hitPoint.x, hitPoint.z)) this.effects.spawnWaterSpray(hitPoint, shootDir.clone().negate());
      else this.effects.spawnSparks(hitPoint, 0xffffff);
    }
  }

  _aimAssist(origin, dir, range) {
    const maxDist = Math.min(46, range);
    let best = null, bestScore = .18;
    const consider = (pos) => {
      const to = pos.clone().sub(origin);
      const dist = to.length();
      if (dist > maxDist) return;
      to.normalize();
      const dot = to.dot(dir);
      const angle = Math.acos(clamp(dot, -1, 1));
      const score = angle + dist / maxDist * .05;
      if (dot > .9 && score < bestScore) { bestScore = score; best = pos.clone(); }
    };
    for (const e of this.enemies.list) {
      if (e.down || e.removed) continue;
      consider(e.position.clone().setY(e.position.y + 1.1));
    }
    for (const o of this.police.officers) {
      if (o.removed || o.down) continue;
      consider(o.position.clone().setY(1.1));
    }
    for (const ped of this.pedestrians.list) {
      if (ped.down) continue;
      consider(ped.position.clone().setY(1.05));
    }
    return best;
  }

  onEnemyKilled(enemy) {
    this.ui.notify('Capanga abatido.', '');
    this.audio.playHit();
    this.missions.onEnemyKilled(enemy);
    if (!enemy.mission) this.commitCrime(1);
    this.state.money += 40;
  }

  onVehicleCrash(vehicle, impact) {
    if (impact > 8) {
      this.effects.spawnSparks(vehicle.position.clone().setY(1), 0xffcf5c);
      this.audio.playHit();
      if (vehicle === this.player.vehicle) this.player.camShake = Math.max(this.player.camShake, .5);
    }
  }

  onTrafficBump(car, playerVeh) {
    this.audio.playHit();
    this.effects.spawnSparks(playerVeh.position.clone().setY(.9), 0xffcf5c);
    playerVeh.applyDamage(12, this);
  }

  onPoliceRam(car, vehicle) {
    this.audio.playHit();
    this.effects.spawnSparks(vehicle.position.clone().setY(1), 0xff8a4a);
    vehicle.applyDamage(30, this);
    this.player.camShake = Math.max(this.player.camShake, .6);
  }

  spawnTracer(a, b, color) { this.effects.spawnTracer(a, b, color); }
  spawnWaterSpray(pos, vel) { this.effects.spawnWaterSpray(pos, vel); }
  spawnDust(pos, amt) { this.effects.spawnDust(pos, amt); }
  spawnBlood(pos) { this.effects.spawnBlood(pos); }

  explodeVehicle(v) {
    this.effects.explosion(v.position.clone());
    this.audio.playThunder();
    const pos = v.position.clone();
    if (this.player.vehicle === v) {
      if (this.player.mode === 'vehicle') {
        const exit = v.exitPosition();
        this.player.exitVehicle(exit, v.heading);
        this.mode = 'foot';
        this.player.takeDamage(45, this);
      }
    }
    for (const e of this.enemies.list) {
      if (!e.removed && !e.down && e.position.distanceTo(pos) < 8) this.enemies.damage(e, 80, this);
    }
    for (const o of this.police.officers) {
      if (!o.removed && !o.down && o.position.distanceTo(pos) < 7) this.police.damageOfficer(o, 90, this);
    }
    this.pedestrians.panic(pos, 30);
    this.removeVehicle(v);
    this.commitCrime(1);
  }

  onPlayerWasted() {
    if (this.respawning) return;
    this.respawning = true;
    this.audio.playFail();
    this.ui.bigHint('APAGADO', 'A cidade não perdoa. Você acordou no hospital.', 4);
    this.ui.fadeOut(() => {
      const hospital = this.world.poi('hospital');
      const d = hospital?.door || { x: -315, z: 315 };
      this.police.clear();
      this.enemies.clear();
      if (this.player.vehicle) {
        this.player.vehicle.occupied = false;
        this.player.vehicle = null;
        this.player.mode = 'foot';
        this.player.group.visible = true;
      }
      this.player.dead = false;
      Object.assign(this.stats, { health: this.stats.maxHealth, armor: 0, hunger: Math.max(35, this.stats.hunger), energy: 100 });
      this.player.teleport(d.x, .14, d.z, 0);
      this.player.yaw = Math.PI;
      this.state.wanted = 0;
      this.state.money = Math.max(0, Math.floor(this.state.money * .9));
      this.mode = 'foot';
      this._snapCamera();
      if (this.missions.active && this.missions.mission.steps[this.missions.step].type === 'kill') {
        // restart the wave so the objective is still reachable
        this.missions._enterStep();
      }
      this.ui.fadeIn();
      this.ui.notify('Conta do hospital: ' + formatMoney(Math.floor(this.state.money / .9 * .1)), 'bad');
      this.respawning = false;
    }, 1300);
  }

  onBusted() {
    if (this.respawning) return;
    this.respawning = true;
    this.audio.playFail();
    this.ui.bigHint('DETIDO', 'A polícia te levou para a delegacia.', 4);
    this.ui.fadeOut(() => {
      const poi = this.world.poi('police');
      const d = poi?.door || { x: 0, z: 0 };
      if (this.player.vehicle) {
        this.player.vehicle.occupied = false;
        this.player.vehicle = null;
        this.player.mode = 'foot';
        this.player.group.visible = true;
      }
      this.police.clear();
      this.state.wanted = 0;
      this.state.money = Math.max(0, this.state.money - Math.floor(this.state.money * .08));
      this.stats.health = Math.max(45, this.stats.health);
      this.player.teleport(d.x, .14, d.z, 0);
      this.player.yaw = Math.PI;
      this.mode = 'foot';
      this._snapCamera();
      this.ui.fadeIn();
      this.respawning = false;
    }, 1200);
  }

  /* ------------------------------------------------------------------ */
  /*  VEHICLES                                                          */
  /* ------------------------------------------------------------------ */
  toggleVehicle() {
    if (this.player.mode === 'vehicle' && this.player.vehicle) { this.exitVehicle(); return; }
    if (this.player.mode !== 'foot') return;
    if (this.nearVehicle) { this.enterVehicle(this.nearVehicle); return; }
    if (this.nearTrafficCar) { this.carjack(this.nearTrafficCar); return; }
    this.ui.notify('Nenhum veículo por perto.', 'warn');
  }

  enterVehicle(v) {
    if (!v || v.occupied) return;
    v.occupied = true;
    v.driver = this.player;
    this.player.enterVehicle(v);
    this.mode = 'vehicle';
    v.camYaw = 0;
    this.audio.playDoor();
    this.ui.notify(`Entrou no ${v.def.name}.`, '');
  }

  exitVehicle() {
    const v = this.player.vehicle;
    if (!v) return;
    let pos = v.exitPosition();
    if (this.world.isWater(pos.x, pos.z) && v.def.kind !== 'boat') {
      const right = v.right;
      pos = new THREE.Vector3(v.position.x - right.x * 2, .14, v.position.z - right.z * 2);
    }
    v.occupied = false;
    v.driver = null;
    this.player.exitVehicle(pos, v.heading);
    this.mode = 'foot';
    this.audio.setEngine(false, 0, 0, 'car');
    this.audio.setSqueal(0);
    this.audio.playDoor();
  }

  carjack(car) {
    const map = { sedan: 'sedan', suv: 'suv', van: 'truck' };
    const type = map[car.type] || 'sedan';
    const v = this.spawnVehicle(type, car.position.x, car.position.z, car.heading, car.color.getHex());
    this.traffic.remove(car);
    this.enterVehicle(v);
    this.ui.notify('Carro tomado. Ninguém viu nada… provavelmente.', 'warn');
    this.commitCrime(1);
  }

  vehicleControls() {
    const input = this.input;
    const axes = input.moveAxes();
    const v = this.player.vehicle;
    const heli = v?.def.kind === 'heli';
    return {
      throttle: axes.y,
      steer: axes.x,
      brake: input.isDown('Space') && !heli ? 1 : 0,
      handbrake: input.isDown('Space') && !heli,
      ascend: heli ? ((input.isDown('Space') ? 1 : 0) - (input.isDown('ControlLeft') || input.isDown('ControlRight') ? 1 : 0)) : 0,
    };
  }

  /* ------------------------------------------------------------------ */
  /*  INTERACTION                                                       */
  /* ------------------------------------------------------------------ */
  _computeNearby() {
    this.nearVehicle = null;
    this.nearTrafficCar = null;
    this.nearPOI = null;
    if (!this.player || this.player.mode !== 'foot') return;
    const p = this.player.position;
    let bd = 5.2;
    for (const v of this.vehicles) {
      if (v.occupied || v.removed) continue;
      const d = Math.hypot(v.position.x - p.x, v.position.z - p.z);
      if (d < bd) { bd = d; this.nearVehicle = v; }
    }
    if (!this.nearVehicle) {
      const car = this.traffic.nearestCar(p, 5.5);
      if (car) this.nearTrafficCar = car;
    }
    let poiBest = null, poiD = 7.5;
    for (const poi of this.world.pois) {
      const dpos = poi.door || poi.position;
      const d = Math.hypot(dpos.x - p.x, dpos.z - p.z);
      if (d < poiD) { poiD = d; poiBest = poi; }
    }
    this.nearPOI = poiBest;
  }

  interact() {
    if (this.player.mode === 'interior') { this.interiors.use(this); return; }
    if (this.player.mode === 'vehicle') { this.exitVehicle(); return; }
    this._computeNearby();
    if (this.nearVehicle) { this.enterVehicle(this.nearVehicle); return; }
    if (this.nearTrafficCar) { this.carjack(this.nearTrafficCar); return; }
    if (this.nearPOI) { this._poiAction(this.nearPOI); return; }
    const ped = this.pedestrians.nearest(this.player.position, 3.4);
    if (ped) { this.pedestrians.interact(ped, this); return; }
    this.ui.notify('Nada para interagir aqui.', '');
  }

  _poiAction(poi) {
    if (poi.interior) {
      this.lastDoorPOI = poi;
      this.interiors.enter(poi.interior, this);
      this.mode = 'interior';
      this.ui.setInteractHint(null);
      return;
    }
    if (poi.id === 'pier') { this._fish(); return; }
    if (poi.id === 'race') { this.missions.startRace(); return; }
    if (poi.id === 'helipad') {
      const v = this.spawnVehicle('heli', poi.position.x + 8, poi.position.z, Math.PI / 2, 0x2a8a9a);
      this.enterVehicle(v);
      this.ui.notify('Maverick liberado. Espaço sobe, Ctrl desce.', 'mission');
      return;
    }
    if (poi.id === 'basketball') {
      this.stats.energy = Math.max(0, this.stats.energy - 12);
      this.stats.health = Math.min(this.stats.maxHealth, this.stats.health + 2);
      this.audio.playPunch();
      this.ui.notify('Você mandou uma enterrada. A energia desceu um pouco.', '');
      return;
    }
    if (poi.id === 'police') {
      this.ui.notify(this.state.wanted > 0 ? 'Melhor não entrar aí com estrelas.' : 'A delegacia está fechada para visitas.', this.state.wanted > 0 ? 'warn' : '');
      return;
    }
    if (poi.id === 'mansion') {
      this.ui.notify('A Mansão Del Sol está sob vigilância. Siga a história.', '');
      return;
    }
    if (poi.id === 'airport') {
      this.ui.notify('Aeroporto Vice — voos cancelados nesta versão.', '');
      return;
    }
    if (poi.id === 'island') { this.ui.notify('Ilha Coral: chegue de barco ou helicóptero.', ''); return; }
    this.ui.notify(poi.desc || poi.name, '');
  }

  _fish() {
    if (this._fishing) return;
    this._fishing = true;
    this.audio.playClick();
    this.ui.notify('Você lançou a linha…', '');
    setTimeout(() => {
      this.audio.playSplash();
      const r = Math.random();
      if (r < .18) this.ui.notify('Fisgou uma bota velha.', 'warn');
      else if (r < .5) {
        const v = 40 + Math.floor(Math.random() * 80);
        this.state.money += v;
        this.ui.notify(`Pescou um peixe! +${formatMoney(v)}`, 'money');
        this.audio.playCash();
      } else {
        const v = 120 + Math.floor(Math.random() * 260);
        this.state.money += v;
        this.ui.notify(`Peixe raro! +${formatMoney(v)}`, 'money');
        this.audio.playCash();
      }
      this._fishing = false;
    }, 2400);
  }

  interiorAction(station, interior) {
    const price = station.price || 0;
    const pay = (mult = 1) => {
      const v = Math.round(price * mult);
      if (this.state.money < v) { this.ui.notify('Dinheiro insuficiente.', 'warn'); this.audio.playFail(); return false; }
      this.state.money -= v;
      return true;
    };
    const nearestOwned = () => {
      const p = this.lastDoorPOI?.door || this.player.position;
      let best = null, bd = 1e9;
      for (const v of this.vehicles) {
        const d = Math.hypot(v.position.x - p.x, v.position.z - p.z);
        if (d < bd) { bd = d; best = v; }
      }
      return best;
    };
    switch (station.action) {
      case 'exit': this.interiors.leave(); this.mode = 'foot'; break;
      case 'sleep':
        this._sleep(false); break;
      case 'wardrobe': {
        const c = SHIRTS[Math.floor(Math.random() * SHIRTS.length)];
        this.player.torso.material.color.setHex(c);
        const arm = this.player.armR.children[0];
        if (arm?.material) arm.material.color.setHex(c);
        this.ui.notify('Roupa trocada.', '');
        this.audio.playClick();
        break;
      }
      case 'tv': this.ui.notify('Você assistiu a um clássico de ação. O tempo passou.', ''); this.world.time = (this.world.time + .35) % 24; break;
      case 'safe':
        if (this.state.money <= 0) this.ui.notify('Nada para guardar.', 'warn');
        else { const v = this.state.money; this.state.bank += v; this.state.money = 0; this.audio.playCash(); this.ui.notify(`Cofre: ${formatMoney(v)} depositados.`, 'money'); }
        break;
      case 'drink':
        if (!pay()) break;
        this.stats.energy = Math.min(100, this.stats.energy + 22);
        this.stats.hunger = Math.min(100, this.stats.hunger + 6);
        this.audio.playCash(); this.ui.notify('Bebida gelada. Energia recuperada.', '');
        break;
      case 'dance':
        this.stats.energy = Math.max(0, this.stats.energy - 8);
        this.world.time = (this.world.time + .18) % 24;
        this.ui.notify('A batida tomou conta. Você dançou um pouco.', '');
        break;
      case 'vip':
        if (!pay()) break;
        this.stats.energy = 100;
        this.world.time = (this.world.time + .25) % 24;
        this.audio.playCash(); this.ui.notify('Mesa VIP liberada.', 'money');
        break;
      case 'buyPistol':
        if (this.state.owned.pistol) { this.ui.notify('Você já tem uma pistola.', ''); break; }
        if (!pay()) break;
        this.state.owned.pistol = true;
        this.state.ammo.pistol = MAG.pistol;
        this.state.reserve.pistol += 36;
        this.player.setWeapon('pistol');
        this.audio.playCash(); this.ui.notify('Pistola comprada.', 'money');
        break;
      case 'buySmg':
        if (this.state.owned.smg) { this.ui.notify('Você já tem uma SMG.', ''); break; }
        if (!pay()) break;
        this.state.owned.smg = true;
        this.state.ammo.smg = MAG.smg;
        this.state.reserve.smg += 60;
        this.player.setWeapon('smg');
        this.audio.playCash(); this.ui.notify('SMG comprada.', 'money');
        break;
      case 'buyAmmo':
        if (!pay()) break;
        this.state.reserve.pistol += 36;
        this.state.reserve.smg += 60;
        this.audio.playCash(); this.ui.notify('Munição comprada.', 'money');
        break;
      case 'buyArmor':
        if (!pay()) break;
        this.player.addArmor(50);
        this.audio.playCash(); this.ui.notify('Colete equipado.', 'money');
        break;
      case 'clothes':
        if (!pay()) break;
        this._wardrobeRandom();
        this.audio.playCash(); this.ui.notify('Roupa nova.', 'money');
        break;
      case 'haircut':
        if (!pay()) break;
        this.audio.playCash(); this.ui.notify('Corte de cabelo feito.', 'money');
        break;
      case 'tattoo':
        if (!pay()) break;
        this.stats.maxHealth = Math.min(150, this.stats.maxHealth + 5);
        this.stats.health = this.stats.maxHealth;
        this.audio.playCash(); this.ui.notify('Tatuagem nova. +5 vida máxima.', 'money');
        break;
      case 'deposit':
        if (!pay()) break;
        this.state.bank += station.price;
        this.audio.playCash(); this.ui.notify(`Depositado ${formatMoney(station.price)}.`, 'money');
        break;
      case 'withdraw':
        if (this.state.bank < station.price) { this.ui.notify('Saldo insuficiente.', 'warn'); break; }
        this.state.bank -= station.price;
        this.state.money += station.price;
        this.audio.playCash(); this.ui.notify(`Sacado ${formatMoney(station.price)}.`, 'money');
        break;
      case 'robBank': {
        if (this.state.wanted >= 1) { this.ui.notify('O cofre já está travado. A polícia está por perto.', 'warn'); break; }
        const v = 2200 + Math.floor(Math.random() * 3800);
        this.state.money += v;
        this.commitCrime(3);
        this.audio.playCash();
        this.audio.playAlert();
        this.ui.notify(`Cofre arrombado! +${formatMoney(v)}. A polícia foi acionada!`, 'bad');
        this.interiors.leave();
        this.mode = 'foot';
        break;
      }
      case 'heal':
        if (!pay()) break;
        this.stats.health = this.stats.maxHealth;
        this.audio.playCash(); this.ui.notify('Tratamento completo.', 'money');
        break;
      case 'rest':
        this.stats.health = Math.min(this.stats.maxHealth, this.stats.health + 45);
        this.world.time = (this.world.time + 1.2) % 24;
        this.ui.notify('Você descansou um pouco.', '');
        break;
      case 'food':
        if (!pay()) break;
        this.stats.hunger = Math.min(100, this.stats.hunger + 38);
        this.stats.health = Math.min(this.stats.maxHealth, this.stats.health + 4);
        this.audio.playCash(); this.ui.notify('Comida boa. Fome recuperada.', 'money');
        break;
      case 'medkit':
        if (!pay()) break;
        this.stats.health = Math.min(this.stats.maxHealth, this.stats.health + 55);
        this.audio.playCash(); this.ui.notify('Kit médico usado.', 'money');
        break;
      case 'blackjack': {
        if (!pay()) break;
        const win = Math.random() < .45;
        if (win) { const v = station.price * 2; this.state.money += v; this.ui.notify(`Blackjack! Você ganhou ${formatMoney(v)}.`, 'money'); this.audio.playCash(); }
        else this.ui.notify('Estourou. A casa levou.', 'warn');
        break;
      }
      case 'slots': {
        if (!pay()) break;
        const r = Math.random();
        if (r < .55) this.ui.notify('Nada. Tente outra vez.', 'warn');
        else if (r < .85) { this.state.money += 100; this.ui.notify('Prêmio pequeno: +$100.', 'money'); this.audio.playCash(); }
        else if (r < .97) { this.state.money += 400; this.ui.notify('Prêmio médio: +$400.', 'money'); this.audio.playCash(); }
        else { this.state.money += 2500; this.ui.notify('JACKPOT! +$2.500', 'money'); this.audio.playSuccess(); }
        break;
      }
      case 'paint': {
        if (!pay()) break;
        const v = nearestOwned();
        if (!v) { this.ui.notify('Nenhum veículo seu por perto.', 'warn'); this.state.money += station.price; break; }
        const c = SHIRTS[Math.floor(Math.random() * SHIRTS.length)];
        v.mesh.userData.bodyMat?.color.setHex(c);
        v.color = c;
        this.audio.playCash(); this.ui.notify('Veículo pintado.', 'money');
        break;
      }
      case 'repair': {
        if (!pay()) break;
        const v = nearestOwned();
        if (!v) { this.ui.notify('Nenhum veículo seu por perto.', 'warn'); this.state.money += station.price; break; }
        v.health = v.maxHealth; v.damage = 0; v.exploded = false;
        this.audio.playCash(); this.ui.notify('Veículo reparado.', 'money');
        break;
      }
      case 'neon': {
        if (!pay()) break;
        const v = nearestOwned();
        if (!v) { this.ui.notify('Nenhum veículo seu por perto.', 'warn'); this.state.money += station.price; break; }
        if (!v.mesh.userData.neon) {
          const glow = new THREE.Mesh(
            new THREE.PlaneGeometry(v.def.width * 1.5, v.def.length * .92),
            new THREE.MeshBasicMaterial({ color: 0x2ee6d6, transparent: true, opacity: .4, blending: THREE.AdditiveBlending, depthWrite: false })
          );
          glow.rotation.x = -Math.PI / 2;
          glow.position.y = .08;
          v.mesh.add(glow);
          v.mesh.userData.neon = glow;
        }
        v.mesh.userData.neon.material.color.setHex([0x2ee6d6, 0xff3d81, 0xffcf5c][Math.floor(Math.random() * 3)]);
        this.audio.playCash(); this.ui.notify('Neon underglow instalado.', 'money');
        break;
      }
      case 'gym':
        if (!pay()) break;
        this.stats.maxHealth = Math.min(150, this.stats.maxHealth + 5);
        this.stats.health = this.stats.maxHealth;
        this.stats.energy = Math.max(0, this.stats.energy - 20);
        this.audio.playCash(); this.ui.notify('Treino concluído. +5 vida máxima.', 'money');
        break;
      case 'fight': {
        if (!pay()) break;
        if (Math.random() < .65) {
          this.state.money += 160;
          this.stats.energy = Math.max(0, this.stats.energy - 25);
          this.ui.notify('Você venceu a luta! +$160', 'money');
          this.audio.playSuccess();
        } else {
          this.stats.health = Math.max(10, this.stats.health - 22);
          this.ui.notify('Levou uma surra. Menos vida, mais humildade.', 'bad');
          this.audio.playHit();
        }
        break;
      }
      case 'buyCar': case 'buySuv': case 'buyBike': {
        if (!pay()) break;
        const poi = this.world.poi('dealer');
        const d = poi?.door || { x: 0, z: 0 };
        const type = station.action === 'buyCar' ? 'sports' : station.action === 'buySuv' ? 'suv' : 'motorcycle';
        const color = SHIRTS[Math.floor(Math.random() * SHIRTS.length)];
        const v = this.spawnVehicle(type, d.x + (poi?.facing === 'e' ? 7 : 0), d.z + (poi?.facing === 's' ? 7 : 0), 0, color);
        this.audio.playCash();
        this.ui.notify(`${v.def.name} entregue na porta.`, 'money');
        break;
      }
      case 'hotelRoom':
        if (!pay()) break;
        this._sleep(false);
        break;
      case 'dine':
        if (!pay()) break;
        this.stats.hunger = Math.min(100, this.stats.hunger + 55);
        this.stats.energy = Math.min(100, this.stats.energy + 15);
        this.audio.playCash(); this.ui.notify('Prato cubano impecável.', 'money');
        break;
      case 'pool':
        if (!pay()) break;
        if (Math.random() < .5) { this.state.money += 180; this.ui.notify('Sinuca ganha! +$180', 'money'); this.audio.playCash(); }
        else this.ui.notify('Bola na caçapa errada. Perdeu a aposta.', 'warn');
        break;
      default:
        this.ui.notify(station.label, '');
        break;
    }
    this.hudTimer = 0;
  }

  _wardrobeRandom() {
    const c = SHIRTS[Math.floor(Math.random() * SHIRTS.length)];
    this.player.torso.material.color.setHex(c);
    const arm = this.player.armR.children[0];
    if (arm?.material) arm.material.color.setHex(c);
  }

  _sleep(save) {
    this.world.time = 7.0;
    this.world.dayCount++;
    this.stats.health = this.stats.maxHealth;
    this.stats.energy = 100;
    this.stats.hunger = Math.max(30, this.stats.hunger - 12);
    this.audio.playSuccess();
    this.ui.fadeOut(() => {
      this.ui.fadeIn();
      this.ui.notify(`Dia ${this.world.dayCount}. Você acordou descansado.`, 'mission');
    }, 500);
    this.saveGame(true);
  }

  /* ------------------------------------------------------------------ */
  /*  SAVE / LOAD                                                       */
  /* ------------------------------------------------------------------ */
  _hasSave() {
    try { return !!localStorage.getItem(SAVE_KEY); } catch { return false; }
  }

  _enableContinue() {
    const btn = document.getElementById('btn-continue');
    if (btn) btn.disabled = !this._hasSave();
  }

  saveGame(silent = false) {
    if (!this.started) return;
    try {
      if (this.player.mode === 'vehicle') this.exitVehicle();
      if (this.player.mode === 'interior') { this.interiors.leave(); this.mode = 'foot'; }
      const data = {
        v: 1,
        stats: { ...this.stats },
        money: this.state.money,
        bank: this.state.bank,
        wanted: this.state.wanted,
        ammo: { ...this.state.ammo },
        reserve: { ...this.state.reserve },
        owned: { ...this.state.owned },
        weapon: this.player.weapon,
        pos: { x: this.player.position.x, y: this.player.position.y, z: this.player.position.z, heading: this.player.heading, yaw: this.player.yaw },
        worldTime: this.world.time,
        dayCount: this.world.dayCount,
        mission: { index: this.missions.index, step: this.missions.step, completed: [...this.missions.completed] },
        savedAt: Date.now(),
      };
      localStorage.setItem(SAVE_KEY, JSON.stringify(data));
      this._enableContinue();
      if (!silent) this.ui.notify('Jogo salvo.', 'mission');
    } catch {
      if (!silent) this.ui.notify('Falha ao salvar.', 'bad');
    }
  }

  loadGame() {
    let data;
    try { data = JSON.parse(localStorage.getItem(SAVE_KEY) || 'null'); } catch { data = null; }
    if (!data) { this.newGame(); this.ui.notify('Nenhum save encontrado. Começando um novo jogo.', 'warn'); return; }
    if (this.player.mode === 'vehicle') { this.player.vehicle = null; this.player.mode = 'foot'; this.player.group.visible = true; }
    if (this.player.mode === 'interior') { this.interiors.leave(false); this.player.mode = 'foot'; }
    this.police.clear();
    this.enemies.clear();
    this.missions.clear();
    Object.assign(this.stats, freshStats(), data.stats || {});
    this.state.money = data.money ?? 2500;
    this.state.bank = data.bank ?? 12000;
    this.state.wanted = data.wanted ?? 0;
    this.state.ammo = { ...freshState().ammo, ...(data.ammo || {}) };
    this.state.reserve = { ...freshState().reserve, ...(data.reserve || {}) };
    this.state.owned = { ...freshState().owned, ...(data.owned || {}) };
    this.player.setWeapon(data.weapon || 'fists');
    const p = data.pos || { x: CITY.spawn.x, z: CITY.spawn.z, heading: CITY.spawn.heading, yaw: Math.PI / 2 };
    this.player.teleport(p.x, p.y ?? .14, p.z, p.heading ?? 0);
    this.player.yaw = p.yaw ?? Math.PI / 2;
    this.world.time = data.worldTime ?? 17.4;
    this.world.dayCount = data.dayCount ?? 1;
    this.world.clearRoute();
    this.mode = 'foot';
    this.player.dead = false;
    this.state.heat = 0;
    this.lastCrime = -999;
    this._snapCamera();
    this.missions.restore(data.mission);
    this.ui.fadeIn(300);
    this.ui.notify(`Save carregado · Dia ${this.world.dayCount} · ${formatMoney(this.state.money)}`, 'mission');
    this.audio.playSuccess();
    this.updatePauseStats();
  }

  /* ------------------------------------------------------------------ */
  /*  MAIN UPDATE                                                       */
  /* ------------------------------------------------------------------ */
  _loop(now) {
    const dt = Math.min(.05, Math.max(0, (now - this.lastTime) / 1000));
    this.lastTime = now;
    this._frame(dt);
    requestAnimationFrame((t) => this._loop(t));
  }

  _frame(dt) {
    if (!this.ready) return;
    const active = this.started && !this.paused && !this.ui.blocking && !this.menuMode;

    if (active) {
      this._update(dt);
    } else if (!this.started) {
      this._menuUpdate(dt);
    } else {
      // paused: keep the world rendering but frozen
      this.world.update(0, { camera: this.camera, playerPos: this.player.position, timeSpeed: 0 });
    }

    if (this.useBloom) this.composer.render();
    else this.renderer.render(this.scene, this.camera);
    this.input.endFrame();
  }

  _menuUpdate(dt) {
    if (!this.world || !this.player) return;
    this.menuAngle += dt * .08;
    const r = 46;
    const cx = CITY.spawn.x + Math.cos(this.menuAngle) * r;
    const cz = CITY.spawn.z + Math.sin(this.menuAngle) * r * .7;
    this.camera.position.lerp(new THREE.Vector3(cx, 13 + Math.sin(this.menuAngle * .7) * 3, cz), Math.min(1, dt * .5));
    this.camera.lookAt(CITY.spawn.x - 10, 4 + Math.sin(this.menuAngle * .5) * 2, CITY.spawn.z - 10);
    this.world.update(dt * .4, { camera: this.camera, playerPos: this.player.position, timeSpeed: .4 });
    this.traffic?.update(dt * .5, this);
    this.pedestrians?.update(dt * .5, this);
    this.weather?.update(dt * .4, this);
    this.effects?.update(dt);
  }

  _update(dt) {
    this.elapsed += dt;
    this.mode = this.player.mode;
    this.autoReloadCd = Math.max(0, this.autoReloadCd - dt);
    this.audio.setCity(clamp(1 - Math.hypot(this.player.position.x - 900, this.player.position.z) / 1500, .1, 1));

    // Player / driven vehicle
    if (this.player.mode === 'vehicle' && this.player.vehicle) {
      const v = this.player.vehicle;
      v.update(dt, this.vehicleControls(), this, true);
      v.updateCamera(dt, this.camera, this, this.input);
      this.player.position.copy(v.position);
      this.player.update(dt, this.input, this.camera, this);
      this._vehicleHits(v, dt);
      if (v.def.kind !== 'heli') this._checkSpeedCamera(v);
    } else if (!this.player.dead) {
      this.player.update(dt, this.input, this.camera, this);
    }

    this.world.update(dt, { camera: this.camera, playerPos: this.player.position, timeSpeed: 1 });
    this.traffic.update(dt, this);
    this.pedestrians.update(dt, this);
    this.police.update(dt);
    this.enemies.update(dt);
    this.weather.update(dt, this);
    this.effects.update(dt);
    if (this.player.mode === 'interior') this.interiors.update(dt, this);
    this.missions.update(dt);
    this._updateCrime(dt);
    this._updateHunger(dt);
    this._autoReload(dt);

    // idle vehicles
    for (const v of this.vehicles) {
      if (v === this.player.vehicle || v.removed) continue;
      v.update(dt, { throttle: 0, steer: 0, brake: 1, handbrake: true, ascend: 0 }, this, false);
    }

    this._updateInteractHint();
    this.hudTimer -= dt;
    if (this.hudTimer <= 0) {
      this.hudTimer = .09;
      this.ui.updateHUD(this, dt);
      this.updatePauseStats();
    }
    this.mapTimer -= dt;
    if (this.mapTimer <= 0) {
      this.mapTimer = .12;
      this.ui.drawMinimap(this);
      if (!this.ui.mapOverlay.classList.contains('hidden')) this.ui.drawBigMap(this);
    }
    this.audio.update(dt, { inVehicle: this.player.mode === 'vehicle', onFoot: this.player.mode === 'foot' });
  }

  _vehicleHits(v, dt) {
    if (Math.abs(v.speed) < 4) return;
    for (const ped of this.pedestrians.list) {
      if (ped.down || !ped.active) continue;
      if (Math.hypot(ped.position.x - v.position.x, ped.position.z - v.position.z) < 1.7) {
        const dir = new THREE.Vector3(v.velocity.x, 0, v.velocity.z).normalize();
        this.pedestrians.hit(ped, dir, this, Math.abs(v.speed) > 15);
        this.audio.playHit();
        v.speed *= .72;
        this.commitCrime(1);
      }
    }
    if (v.ramCd === undefined) v.ramCd = 0;
    v.ramCd = Math.max(0, v.ramCd - dt);
    if (v.ramCd <= 0 && this.police.hitByCar(v.position, 2.4)) {
      v.ramCd = .6;
      this.commitCrime(2);
      this.audio.playHit();
    }
  }

  _checkSpeedCamera(v) {
    // small speed-related crash feedback; no speed traps in this build
  }

  _updateCrime(dt) {
    if (this.state.wanted <= 0) return;
    if (this.elapsed - this.lastCrime > 26) {
      this.state.wanted = Math.max(0, this.state.wanted - 1);
      this.lastCrime = this.elapsed - 12;
      if (this.state.wanted === 0) {
        this.ui.notify('Você não é mais procurado.', 'mission');
        this.police.clear();
      } else {
        this.ui.notify('A polícia está perdendo seu rastro.', '');
      }
    }
  }

  _updateHunger(dt) {
    if (this.player.dead) return;
    if (this.player.mode !== 'foot') this.stats.hunger = Math.max(0, this.stats.hunger - dt * .04);
    if (this.stats.hunger <= 0) {
      this.stats.health = Math.max(0, this.stats.health - dt * 1.1);
      if (this.stats.health <= 0 && !this.player.dead) {
        this.player.dead = true;
        this.onPlayerWasted();
      }
    }
  }

  _autoReload(dt) {
    const w = this.player.weapon;
    if (w === 'fists') return;
    const ammo = this.state.ammo[w] ?? 0;
    if (ammo <= 0 && (this.state.reserve[w] ?? 0) > 0 && this.autoReloadCd <= 0) this.reloadWeapon(false);
  }

  _updateInteractHint() {
    if (this.player.mode === 'interior') return;
    if (this.player.mode === 'vehicle') {
      this.ui.setInteractHint('Sair do veículo', 'F');
      return;
    }
    this._computeNearby();
    if (this.nearVehicle) this.ui.setInteractHint(`Entrar no ${this.nearVehicle.def.name}`, 'E');
    else if (this.nearTrafficCar) this.ui.setInteractHint('Tomar o carro', 'E');
    else if (this.nearPOI) {
      const poi = this.nearPOI;
      let label = poi.name;
      if (poi.interior) label = `Entrar em ${poi.name}`;
      else if (poi.id === 'pier') label = 'Pescar no píer';
      else if (poi.id === 'race') label = 'Começar a Corrida da Praia';
      else if (poi.id === 'helipad') label = 'Pegar o helicóptero';
      else if (poi.id === 'basketball') label = 'Jogar basquete';
      this.ui.setInteractHint(label, 'E');
    } else {
      const ped = this.pedestrians.nearest(this.player.position, 3.4);
      if (ped) this.ui.setInteractHint(`Conversar com ${ped.name}`, 'E');
      else this.ui.setInteractHint(null);
    }
  }
}

/* ---------------------------------------------------------------------- */
const game = new Game();
window.__VICE = game;
window.__viceReady = game.init().then(() => game).catch((err) => {
  console.error('[VICE SHORES] Falha ao iniciar:', err);
  const text = document.getElementById('load-text');
  if (text) text.textContent = 'Erro ao construir a cidade: ' + (err?.message || err);
  const fill = document.getElementById('load-fill');
  if (fill) fill.style.background = '#ff4d5e';
  throw err;
});
