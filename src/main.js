import * as THREE from 'three';
import {
  buildValley, START_POS, CHEST_POS, STATION_POS, VALLEY_BOUNDS, valleyHeight, riverCenter, PATH_POINTS,
} from './valley.js';
import { buildCity, CITY_SPAWN, CITY_EXIT, CITY_ENEMIES, STATUE_POS } from './city.js';
import { createHumanoid, updateHumanoid, createHorse, updateHorse, triggerRecoil } from './character.js';
import { setMaxAnisotropy, createBlanketTexture } from './art.js';
import {
  spawnEnemy, updateEnemy, wakeEnemy, damageEnemy, resolveMovement,
  VALLEY_CAMP_ENEMIES, VALLEY_AMBUSH_ENEMIES,
} from './enemies.js';
import { clamp, damp, dampAngle, formatTime } from './util.js';
import audio from './audio.js';

/* ================================================================== */
/*  DOM                                                                */
/* ================================================================== */
const $ = (id) => document.getElementById(id);
const dom = {
  canvas: $('game'), hud: $('hud'), hudChapter: $('hud-chapter'),
  healthFill: $('health-fill'), healthNum: $('health-num'),
  ammoPips: $('ammo-pips'), ammoLabel: $('ammo-label'),
  objectiveText: $('objective-text'), objectiveSub: $('objective-sub'),
  minimap: $('minimap'), timer: $('timer'), goldChip: $('gold-chip'), goldText: $('gold-text'),
  btnSound: $('btn-sound'), btnPause: $('btn-pause'),
  bossBar: $('boss-bar'), bossName: $('boss-name'), bossFill: $('boss-fill'),
  crosshair: $('crosshair'), reloadText: $('reload-text'),
  toastStack: $('toast-stack'), chapterBanner: $('chapter-banner'),
  cbEyebrow: $('cb-eyebrow'), cbTitle: $('cb-title'), cbSub: $('cb-sub'),
  interactPrompt: $('interact-prompt'), interactLabel: $('interact-label'),
  joystickZone: $('joystick-zone'), joystickBase: $('joystick-base'), joystickKnob: $('joystick-knob'),
  lookZone: $('look-zone'), btnAim: $('btn-aim'), btnReload: $('btn-reload'),
  btnInteract: $('btn-interact'), btnInteractLabel: $('btn-interact-label'),
  btnFire: $('btn-fire'), fireAmmo: $('fire-ammo'),
  titleScreen: $('title-screen'), btnStart: $('btn-start'), btnHowto: $('btn-howto'),
  btnTitleSound: $('btn-title-sound'), btnSoundTitle: $('btn-sound-title'),
  howtoPanel: $('howto-panel'), btnHowtoClose: $('btn-howto-close'), bootStatus: $('boot-status'),
  overlayPause: $('overlay-pause'), pauseSub: $('pause-sub'), btnResume: $('btn-resume'),
  btnRestartChapter: $('btn-restart-chapter'), btnToMenu: $('btn-to-menu'),
  btnPauseSound: $('btn-pause-sound'), btnPauseTouch: $('btn-pause-touch'),
  overlayDeath: $('overlay-death'), deathSub: $('death-sub'), deathStats: $('death-stats'),
  btnRetry: $('btn-retry'), btnDeathMenu: $('btn-death-menu'),
  overlayVictory: $('overlay-victory'), victorySub: $('victory-sub'),
  vTime: $('v-time'), vAcc: $('v-acc'), vKills: $('v-kills'), vGold: $('v-gold'),
  victoryRank: $('victory-rank'), btnAgain: $('btn-again'), btnVictoryMenu: $('btn-victory-menu'),
  fadeLayer: $('fade-layer'), chapterCard: $('chapter-card'),
  ccEyebrow: $('cc-eyebrow'), ccTitle: $('cc-title'), ccSub: $('cc-sub'),
  damageFlash: $('damage-flash'), lowHealth: $('low-health'),
};

/* ================================================================== */
/*  Constants & state                                                  */
/* ================================================================== */
const HERO_CFG = {
  skin: '#c08a62', coat: '#4a3626', vest: '#7a2a1d', shirt: '#d9c8a4', pants: '#2c2a28',
  boots: '#2b1a0f', hat: 'cowboy', hatColor: '#2e2118', hatBand: '#7c2b1e', hatAccent: '#d2a858',
  bandana: '#8f241a', beard: 1, hair: '#2a1c12', badge: true, scale: 1.0, gunmetal: '#2a2d33',
};

const SENS = 0.0023;
const MAX_AMMO = 6;
const RELOAD_TIME = 1.25;
const FIRE_RATE = 0.36;
const HERO_SPEED = 4.35;
const SPRINT_SPEED = 5.5;
const HORSE_SPEED = 7.6;

const S = {
  phase: 'loading', chapter: 0, world: null, scene: null, player: null,
  enemies: [], elapsed: 0, runId: 0,
  camYaw: Math.PI, camPitch: 0.2, camDist: 4.7, camShake: 0, aimBlend: 0,
  aimTarget: null, interactTarget: null, objective: null,
  chapterTotal: 0, campTotal: 0,
  chestOpened: false, corvoAlerted: false, ambushAlerted: false,
  stats: { time: 0, shots: 0, hits: 0, kills: 0, gold: 0 },
  touchUI: false, touchPref: 'auto',
  uiCache: {}, lastAmmo: -1, mapT: 0, bannerTimer: 0, hitTimer: 0,
  qualityMode: 'auto', qualityScale: 1, softwareGL: false,
  adaptT: 0, adaptFrames: 0, adaptCooldown: 3, adaptStable: 0,
};
const WORLDS = { 1: null, 2: null };
const keys = new Set();
const touch = { moveX: 0, moveY: 0, joyId: null, lookId: null, lookX: 0, lookY: 0 };
let mouseDown = false, mouseRight = false;
let touchAimToggle = false;
let fireHeld = false;
let renderer = null;
let clock = null;
let valleyPrebuilt = false;

const tmp1 = new THREE.Vector3();
const tmp2 = new THREE.Vector3();
const tmp3 = new THREE.Vector3();
const tmp4 = new THREE.Vector3();
const tmpTo = new THREE.Vector3();
const tmpDir = new THREE.Vector3();

const qs = new URLSearchParams(location.search);
const coarseAuto = qs.has('touch') ? qs.get('touch') === '1'
  : (window.matchMedia('(pointer: coarse)').matches && !window.matchMedia('(pointer: fine)').matches);

/* ================================================================== */
/*  Small helpers                                                      */
/* ================================================================== */
function spawnDust(pos, count = 5, color = 0xd8c7a6, power = 1) {
  const w = S.world;
  if (!w) return;
  for (let i = 0; i < count; i++) {
    w.particles.spawn(pos, {
      vel: new THREE.Vector3((Math.random() - 0.5) * 1.6 * power, 0.7 + Math.random() * 1.15 * power, (Math.random() - 0.5) * 1.6 * power),
      life: 0.5 + Math.random() * 0.45, size: 0.24 + Math.random() * 0.26, color, opacity: 0.5,
      grow: 2.5, drag: 1.8, gravity: 1.1,
    });
  }
}

function toast(text, kind = '') {
  const el = document.createElement('div');
  el.className = 'toast' + (kind ? ' ' + kind : '');
  el.textContent = text;
  dom.toastStack.appendChild(el);
  while (dom.toastStack.children.length > 3) dom.toastStack.firstElementChild.remove();
  setTimeout(() => {
    el.classList.add('out');
    setTimeout(() => el.remove(), 500);
  }, 2300);
}

function showChapterBanner(eyebrow, title, sub, duration = 4600) {
  dom.cbEyebrow.textContent = eyebrow;
  dom.cbTitle.textContent = title;
  dom.cbSub.textContent = sub || '';
  dom.chapterBanner.classList.remove('hidden');
  // restart CSS animation
  dom.chapterBanner.style.animation = 'none';
  void dom.chapterBanner.offsetWidth;
  dom.chapterBanner.style.animation = '';
  clearTimeout(S.bannerTimer);
  S.bannerTimer = setTimeout(() => dom.chapterBanner.classList.add('hidden'), duration);
}

function flashDamage() {
  const el = dom.damageFlash;
  el.style.transition = 'none';
  el.style.opacity = '0.82';
  void el.offsetWidth;
  el.style.transition = 'opacity 0.55s ease-out';
  el.style.opacity = '0';
}

function showHitMarker(crit, killed) {
  dom.crosshair.classList.remove('hit', 'crit');
  void dom.crosshair.offsetWidth;
  if (crit) dom.crosshair.classList.add('crit');
  if (killed) dom.crosshair.classList.add('kill');
  dom.crosshair.classList.add('hit');
  clearTimeout(S.hitTimer);
  S.hitTimer = setTimeout(() => dom.crosshair.classList.remove('hit', 'crit', 'kill'), 300);
}

function setCacheText(el, key, v) {
  if (S.uiCache[key] !== v) { S.uiCache[key] = v; el.textContent = v; }
}

/* ================================================================== */
/*  Worlds                                                             */
/* ================================================================== */
const VALLEY_COLLIDERS = [
  { type: 'circle', x: CHEST_POS.x, z: CHEST_POS.z, r: 0.85 },
  { type: 'circle', x: -13.9, z: -45.8, r: 3.0 },   // tent A
  { type: 'circle', x: -4.6, z: -45.6, r: 2.9 },    // tent B
  { type: 'circle', x: -15.6, z: -36.4, r: 2.6 },   // tent C
  { type: 'circle', x: -9.3, z: -41.2, r: 1.6 },    // campfire
  { type: 'circle', x: -1.6, z: -37.2, r: 2.3 },    // wagon
];

function ensureCity() {
  if (!WORLDS[1]) {
    const w = buildCity();
    w.bounds = w.bounds || { minX: -20.2, maxX: 20.2, minZ: -19.0, maxZ: 28.4 };
    WORLDS[1] = w;
  }
  return WORLDS[1];
}

function ensureValley() {
  if (!WORLDS[2]) {
    const w = buildValley();
    w.bounds = VALLEY_BOUNDS;
    w.colliders = VALLEY_COLLIDERS;
    WORLDS[2] = w;
  }
  return WORLDS[2];
}

function updateTitleCamera(t, dt) {
  const W = S.world;
  if (!W) return;
  const cam = W.camera;
  if (Math.abs(cam.fov - 52) > 0.05) { cam.fov = 52; cam.updateProjectionMatrix(); }
  const ang = -0.05 + Math.sin(t * 0.05) * 0.11;
  const rad = 21.2;
  const cx = -2.8 + Math.sin(ang) * rad * 0.6 + Math.sin(t * 0.13) * 0.25;
  const cz = 5.2 + Math.cos(ang) * rad;
  const cy = 3.35 + Math.sin(t * 0.17) * 0.22;
  const sway = Math.sin(t * 0.08) * 1.2;
  cam.position.set(cx, cy, cz);
  cam.lookAt(-3.2 + sway, 4.35, 0.5);
}

/* ================================================================== */
/*  Boot / renderer / resize                                           */
/* ================================================================== */
const nextFrame = () => new Promise((res) => requestAnimationFrame(() => setTimeout(res, 30)));

function applyResize() {
  if (!renderer) return;
  const w = window.innerWidth, h = window.innerHeight;
  const baseDpr = Math.min(window.devicePixelRatio || 1, S.touchUI ? 1.75 : 2);
  renderer.setPixelRatio(baseDpr * S.qualityScale);
  renderer.setSize(w, h, false);
  for (const k of [1, 2]) {
    const W = WORLDS[k];
    if (W) { W.camera.aspect = w / h; W.camera.updateProjectionMatrix(); }
  }
}

async function boot() {
  // prefs
  try { S.touchPref = localStorage.getItem('sv_touch') || 'auto'; } catch { S.touchPref = 'auto'; }
  if (qs.get('touch') === '1') S.touchPref = 'on';
  if (qs.get('touch') === '0') S.touchPref = 'off';
  audio.loadPrefs();
  applyTouchPref();
  bindUI();
  bindInput();

  try {
    renderer = new THREE.WebGLRenderer({ canvas: dom.canvas, antialias: qs.get('aa') !== '0', powerPreference: 'high-performance' });
  } catch (err) {
    dom.bootStatus.innerHTML = 'SEU NAVEGADOR NÃO CONSEGUIU INICIAR O WEBGL';
    console.error(err);
    return;
  }
  // ---- adaptive render resolution -------------------------------------
  // Software rasterizers (SwiftShader / llvmpipe) are fill-rate bound, and
  // weak mobile GPUs can be too. Start lower there and let the loop tune.
  S.qualityMode = ['high', 'low'].includes(qs.get('quality')) ? qs.get('quality') : 'auto';
  try {
    const gl = renderer.getContext();
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const gpuName = String((ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER)) || '');
    S.softwareGL = /swiftshader|llvmpipe|softpipe|software|basic render/i.test(gpuName);
  } catch { S.softwareGL = false; }
  if (S.qualityMode === 'low') S.qualityScale = 0.55;
  else if (S.qualityMode === 'high') S.qualityScale = 1;
  else S.qualityScale = S.softwareGL ? 0.7 : 1;
  S.adaptCooldown = 2.5;

  renderer.setClearColor(0x0a0705, 1);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.02;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  setMaxAnisotropy(renderer.capabilities.getMaxAnisotropy());

  dom.btnStart.disabled = true;
  await nextFrame();
  try {
    const city = ensureCity();
    S.world = city; S.scene = city.scene;
    S.phase = 'title';
    applyResize();
    updateTitleCamera(0, 0);
    city.update(0, 0, city.camera, { x: 0, z: 4 });
    renderer.render(city.scene, city.camera);
  } catch (err) {
    dom.bootStatus.innerHTML = 'ERRO AO CARREGAR A CIDADE — RECARREGUE A PÁGINA';
    console.error(err);
    return;
  }
  clock = new THREE.Clock();
  renderer.setAnimationLoop(loop);
  applyResize();
  dom.btnStart.disabled = false;
  document.body.classList.add('ready');
  updateSoundButtons();
  updateTouchToggle();
  window.addEventListener('resize', applyResize);
  // Warm up chapter 2 in the background so the mid-game transition is instant.
  setTimeout(() => {
    if (valleyPrebuilt) return;
    valleyPrebuilt = true;
    try { ensureValley(); } catch (err) { console.error(err); }
  }, 1400);
}

/* ================================================================== */
/*  UI bindings                                                        */
/* ================================================================== */
function applyTouchPref() {
  S.touchUI = S.touchPref === 'on' ? true : S.touchPref === 'off' ? false : coarseAuto;
  document.body.classList.toggle('touch-ui', S.touchUI);
  if (S.touchUI) touchAimToggle = touchAimToggle && S.phase === 'playing';
  updateTouchToggle();
}

function updateSoundButtons() {
  const muted = audio.muted;
  for (const b of [dom.btnSound, dom.btnTitleSound, dom.btnPauseSound]) {
    if (!b) continue;
    b.classList.toggle('off', muted);
  }
  if (dom.btnPauseSound) dom.btnPauseSound.textContent = 'SOM: ' + (muted ? 'DESLIGADO' : 'LIGADO');
  if (dom.btnSoundTitle) dom.btnSoundTitle.textContent = 'SOM: ' + (muted ? 'DESLIGADO' : 'LIGADO');
  dom.btnSound?.setAttribute('aria-label', muted ? 'Ativar som' : 'Desligar som');
  dom.btnTitleSound?.setAttribute('aria-label', muted ? 'Ativar som' : 'Desligar som');
}

function updateTouchToggle() {
  if (!dom.btnPauseTouch) return;
  const label = S.touchPref === 'on' ? 'SIM' : S.touchPref === 'off' ? 'NÃO' : 'AUTO';
  dom.btnPauseTouch.textContent = 'BOTÕES NA TELA: ' + label;
}

function toggleSound() {
  audio.ensure();
  audio.startAmbient();
  audio.setMuted(!audio.muted);
  updateSoundButtons();
  audio.ui();
}

function hideAllOverlays() {
  dom.overlayPause.classList.add('hidden');
  dom.overlayDeath.classList.add('hidden');
  dom.overlayVictory.classList.add('hidden');
}

function hideHowto() { dom.howtoPanel.classList.add('hidden'); }

function bindUI() {
  dom.btnStart.addEventListener('click', () => { audio.ensure(); audio.startAmbient(); audio.ui(); startNewGame(); });
  dom.btnHowto.addEventListener('click', () => { audio.ui(); dom.howtoPanel.classList.remove('hidden'); });
  dom.btnHowtoClose.addEventListener('click', () => { audio.ui(); hideHowto(); });
  dom.btnTitleSound?.addEventListener('click', toggleSound);
  dom.btnSoundTitle?.addEventListener('click', toggleSound);
  dom.btnSound.addEventListener('click', toggleSound);
  dom.btnPause.addEventListener('click', () => { audio.ui(); pauseGame(); });

  dom.btnResume.addEventListener('click', () => { audio.ui(); resumeGame(); });
  dom.btnRestartChapter.addEventListener('click', () => { audio.ui(); resumeAfterOverlay(); restartChapter(); });
  dom.btnToMenu.addEventListener('click', () => { audio.ui(); toMenu(); });
  dom.btnPauseSound.addEventListener('click', toggleSound);
  dom.btnPauseTouch.addEventListener('click', () => {
    audio.ui();
    S.touchPref = S.touchPref === 'auto' ? 'on' : S.touchPref === 'on' ? 'off' : 'auto';
    try { localStorage.setItem('sv_touch', S.touchPref); } catch {}
    applyTouchPref();
    applyResize();
  });

  dom.btnRetry.addEventListener('click', () => { audio.ui(); resumeAfterOverlay(); restartChapter(); });
  dom.btnDeathMenu.addEventListener('click', () => { audio.ui(); toMenu(); });
  dom.btnAgain.addEventListener('click', () => { audio.ui(); resumeAfterOverlay(); startNewGame(); });
  dom.btnVictoryMenu.addEventListener('click', () => { audio.ui(); toMenu(); });

  // ammo pips
  dom.ammoPips.innerHTML = '';
  for (let i = 0; i < MAX_AMMO; i++) dom.ammoPips.appendChild(document.createElement('i'));
}

/* ================================================================== */
/*  HUD                                                                */
/* ================================================================== */
function updateHUD(force = false) {
  const P = S.player;
  if (!P) return;
  const hp = Math.max(0, Math.ceil(P.hp));
  setCacheText(dom.healthNum, 'hpNum', String(hp));
  const hpw = clamp(P.hp / P.maxHp, 0, 1) * 100;
  const hpwS = hpw.toFixed(1) + '%';
  if (force || S.uiCache.hpW !== hpwS) { S.uiCache.hpW = hpwS; dom.healthFill.style.width = hpwS; }
  dom.lowHealth.classList.toggle('active', P.hp > 0 && P.hp < 34);

  if (S.lastAmmo !== P.ammo || force) {
    S.lastAmmo = P.ammo;
    const pips = dom.ammoPips.children;
    for (let i = 0; i < pips.length; i++) pips[i].classList.toggle('spent', i >= P.ammo);
    dom.fireAmmo.textContent = String(P.ammo);
    dom.btnFire.classList.toggle('empty', P.ammo === 0);
  }
  setCacheText(dom.ammoLabel, 'ammoLabel', `${P.ammo} / ${P.maxAmmo}`);
  setCacheText(dom.timer, 'timer', formatTime(Math.floor(S.stats.time)));
  setCacheText(dom.goldText, 'gold', S.stats.gold > 0 ? '$ ' + S.stats.gold.toLocaleString('pt-BR') : '$ 0');

  dom.reloadText.classList.toggle('hidden', !P.reloading || !P.alive);
  dom.crosshair.classList.toggle('aiming', !!P.aiming);
  dom.crosshair.classList.toggle('reloading', !!P.reloading);
  dom.crosshair.classList.toggle('on-target', !!S.aimTarget && !!P.alive);
  dom.btnAim.classList.toggle('active', !!P.aiming);
  dom.btnFire.classList.toggle('aiming', !!P.aiming);
  dom.goldChip.classList.toggle('has-gold', S.stats.gold > 0);
}

/* ================================================================== */
/*  Minimap                                                            */
/* ================================================================== */
const mapCtx = dom.minimap ? dom.minimap.getContext('2d') : null;
function drawPlayerArrow(ctx, px, py, yaw) {
  ctx.save();
  ctx.translate(px, py);
  ctx.rotate(Math.PI - yaw);
  ctx.beginPath();
  ctx.moveTo(0, -9.5); ctx.lineTo(6.8, 7.5); ctx.lineTo(0, 3.6); ctx.lineTo(-6.8, 7.5);
  ctx.closePath();
  ctx.fillStyle = '#fff3d6'; ctx.fill();
  ctx.lineWidth = 2.2; ctx.strokeStyle = '#2a1b0e'; ctx.stroke();
  ctx.restore();
}

function drawMinimap() {
  if (!mapCtx) return;
  const ctx = mapCtx, P = S.player, W = S.world;
  if (!P || !W) return;
  const R = 158, C = 160;
  ctx.clearRect(0, 0, 320, 320);
  ctx.save();
  ctx.beginPath(); ctx.arc(C, C, R, 0, Math.PI * 2); ctx.clip();

  if (S.chapter === 1) {
    const s = 300 / 62, cx = 0, cz = 4;
    const mx = (x) => C + (x - cx) * s;
    const mz = (z) => C + (z - cz) * s;
    ctx.fillStyle = '#19130e'; ctx.fillRect(0, 0, 320, 320);
    // plaza & streets
    ctx.fillStyle = '#4b3c2b';
    ctx.fillRect(mx(-21.7), mz(-19.6), (43.4) * s, (49) * s);
    ctx.fillStyle = '#3f3224';
    ctx.fillRect(mx(-20.2), mz(-18.9), (40.4) * s, (47.4) * s);
    // tram loop hint
    ctx.strokeStyle = 'rgba(206,176,120,0.32)'; ctx.lineWidth = 2; ctx.setLineDash([5, 4]);
    ctx.beginPath();
    const loop = [[-17.2, 4], [-17, -8.5], [-11, -14], [2, -14.6], [14, -12.2], [18, -3], [18.2, 10.5], [12.5, 16.6], [-1.5, 18.5], [-13.5, 16.2]];
    loop.forEach(([x, z], i) => { if (i === 0) ctx.moveTo(mx(x), mz(z)); else ctx.lineTo(mx(x), mz(z)); });
    ctx.closePath(); ctx.stroke(); ctx.setLineDash([]);
    // buildings
    ctx.fillStyle = '#2a1f16'; ctx.strokeStyle = 'rgba(214,164,81,0.38)'; ctx.lineWidth = 1.4;
    const blocks = [
      [-31, -18, -21.7, -7.3], [-31, -6.9, -21.7, 4.0], [-31, 4.4, -21.7, 15.1], [-31, 15.8, -21.7, 26.7],
      [21.7, -16.2, 31, -5.3], [21.7, -5.5, 31, 6.9], [21.7, 6.8, 31, 17.6], [21.7, 18, 31, 28.9],
      [-18, 29.5, -3.5, 38.5], [3.5, 29.5, 18, 38.5], [-20, -30.2, -4.4, -19.9],
    ];
    for (const [x0, z0, x1, z1] of blocks) {
      ctx.fillRect(mx(x0), mz(z0), (x1 - x0) * s, (z1 - z0) * s);
      ctx.strokeRect(mx(x0), mz(z0), (x1 - x0) * s, (z1 - z0) * s);
    }
    // Spalding landmark
    ctx.beginPath(); ctx.arc(mx(-1.8), mz(-19.3), 3.8 * s, 0, Math.PI * 2);
    ctx.fillStyle = '#2a1f16'; ctx.fill(); ctx.stroke();
    // statue apron
    ctx.beginPath(); ctx.arc(mx(STATUE_POS.x), mz(STATUE_POS.z), 4.5 * s, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(190,176,150,0.22)'; ctx.fill();
    ctx.beginPath(); ctx.arc(mx(STATUE_POS.x), mz(STATUE_POS.z), 2.5, 0, Math.PI * 2);
    ctx.fillStyle = '#c9a45b'; ctx.fill();
    // exit
    if (S.enemies.every((e) => !e.alive)) {
      const ex = mx(CITY_EXIT.x), ez = mz(CITY_EXIT.z);
      const pul = 0.6 + 0.4 * Math.sin(S.elapsed * 4);
      ctx.save(); ctx.translate(ex, ez); ctx.rotate(Math.PI / 4);
      ctx.fillStyle = `rgba(255,213,128,${0.55 + pul * 0.45})`; ctx.fillRect(-5, -5, 10, 10);
      ctx.strokeStyle = '#2a1b0e'; ctx.lineWidth = 1.5; ctx.strokeRect(-5, -5, 10, 10);
      ctx.restore();
    }
    drawEnemyDots(ctx, mx, mz);
    drawPlayerArrow(ctx, mx(P.x), mz(P.z), P.yaw);
  } else {
    const s = 300 / 162, cx = -17, cz = -13;
    const mx = (x) => C + (x - cx) * s;
    const mz = (z) => C + (z - cz) * s;
    ctx.fillStyle = '#18200f'; ctx.fillRect(0, 0, 320, 320);
    // terrain tint bands
    for (let i = 3; i >= 0; i--) {
      ctx.beginPath(); ctx.arc(mx(-32), mz(-30), (28 + i * 16) * s, 0, Math.PI * 2);
      ctx.fillStyle = i % 2 ? 'rgba(80,96,54,0.20)' : 'rgba(56,74,42,0.25)'; ctx.fill();
    }
    // river
    ctx.beginPath();
    for (let z = -95; z <= 70; z += 6) {
      const x = riverCenter(z);
      if (z === -95) ctx.moveTo(mx(x), mz(z)); else ctx.lineTo(mx(x), mz(z));
    }
    ctx.strokeStyle = 'rgba(64,118,146,0.85)'; ctx.lineWidth = 11 * s * 0.55; ctx.lineCap = 'round'; ctx.stroke();
    // path
    ctx.beginPath();
    PATH_POINTS.forEach(([x, z], i) => { if (i === 0) ctx.moveTo(mx(x), mz(z)); else ctx.lineTo(mx(x), mz(z)); });
    ctx.strokeStyle = 'rgba(196,158,98,0.85)'; ctx.lineWidth = 3.2; ctx.setLineDash([7, 4]); ctx.stroke(); ctx.setLineDash([]);
    // camp area
    ctx.beginPath(); ctx.arc(mx(-10.5), mz(-42), 11 * s, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(120,72,40,0.28)'; ctx.fill();
    // station
    ctx.fillStyle = '#d0b27a';
    ctx.fillRect(mx(STATION_POS.x) - 4, mz(STATION_POS.z) - 4, 8, 8);
    ctx.fillStyle = '#2a1f16'; ctx.fillRect(mx(STATION_POS.x) - 1.5, mz(STATION_POS.z) - 1.5, 3, 3);
    // chest
    if (!S.chestOpened && S.enemies.every((e) => e.group !== 'camp' || !e.alive)) {
      const pul = 0.6 + 0.4 * Math.sin(S.elapsed * 5);
      ctx.beginPath(); ctx.arc(mx(CHEST_POS.x), mz(CHEST_POS.z), 5 + pul * 2, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,205,110,${0.55 + pul * 0.45})`; ctx.fill();
      ctx.strokeStyle = '#3a2511'; ctx.lineWidth = 1.5; ctx.stroke();
    }
    drawEnemyDots(ctx, mx, mz);
    drawPlayerArrow(ctx, mx(P.x), mz(P.z), P.yaw);
  }
  ctx.restore();
}

function drawEnemyDots(ctx, mx, mz) {
  for (const e of S.enemies) {
    if (!e.alive) continue;
    const x = mx(e.x), y = mz(e.z);
    ctx.beginPath(); ctx.arc(x, y, e.boss ? 5.6 : 4.1, 0, Math.PI * 2);
    ctx.fillStyle = e.boss ? '#ff7a3d' : '#e0523a'; ctx.fill();
    ctx.lineWidth = 1.6; ctx.strokeStyle = 'rgba(15,8,6,0.9)'; ctx.stroke();
    if (e.awake) {
      ctx.beginPath(); ctx.arc(x, y, e.boss ? 8.5 : 7, 0, Math.PI * 2);
      ctx.lineWidth = 1.4; ctx.strokeStyle = 'rgba(255,120,80,0.55)'; ctx.stroke();
    }
  }
  const obj = S.objective;
  if (obj && obj.marker) {
    const x = mx(obj.marker.x), y = mz(obj.marker.z);
    const pul = 0.5 + 0.5 * Math.sin(S.elapsed * 4.2);
    ctx.save(); ctx.translate(x, y); ctx.rotate(Math.PI / 4);
    ctx.fillStyle = `rgba(255,216,130,${0.5 + pul * 0.5})`;
    ctx.fillRect(-5.5, -5.5, 11, 11);
    ctx.strokeStyle = '#24160a'; ctx.lineWidth = 1.8; ctx.strokeRect(-5.5, -5.5, 11, 11);
    ctx.restore();
  }
}
/* ================================================================== */
/*  Chapter setup                                                      */
/* ================================================================== */
function clearEnemies() {
  for (const e of S.enemies) {
    e.ch.root.parent?.remove(e.ch.root);
    e.bar.sprite.parent?.remove(e.bar.sprite);
  }
  S.enemies = [];
}

function clearPlayerModels() {
  if (S.player) {
    if (S.player.ch?.root?.parent) S.player.ch.root.parent.remove(S.player.ch.root);
    if (S.player.horse?.root?.parent) S.player.horse.root.parent.remove(S.player.horse.root);
  }
  S.player = null;
}

function setupChapter(n) {
  clearEnemies();
  clearPlayerModels();
  const W = n === 1 ? ensureCity() : ensureValley();
  S.chapter = n; S.world = W; S.scene = W.scene;
  W.marker.hide();
  S.aimTarget = null; S.camShake = 0; S.aimBlend = 0;
  S.corvoAlerted = false; S.ambushAlerted = false;
  S.cityCleared = false; S.campCleared = false;
  S.chestOpened = false;
  S.interactTarget = null;
  S.objective = null;
  S.uiCache = {}; S.lastAmmo = -1; S.mapT = 0;
  S.elapsed = S.elapsed || 0;

  // ---- player ----
  const P = makePlayer(n, W);
  S.player = P;

  // ---- enemies ----
  let defs, group;
  if (n === 1) { defs = CITY_ENEMIES; group = 'city'; }
  else { defs = VALLEY_CAMP_ENEMIES; group = 'camp'; }
  S.chapterTotal = defs.length;
  for (let i = 0; i < defs.length; i++) {
    const e = spawnEnemy(W.scene, defs[i], i + (n === 2 ? 20 : 0), n, W.heightAt);
    e.group = group;
    S.enemies.push(e);
  }
  if (n === 2) { S.campTotal = defs.length; W.resetChest(); W.marker.hide(); }

  // ---- camera ----
  S.camYaw = P.yaw; S.camPitch = n === 1 ? 0.2 : 0.31; S.camDist = n === 1 ? 4.7 : 6.9;
  P.aiming = false;

  // ---- HUD ----
  dom.hudChapter.textContent = n === 1 ? 'CAP. I' : 'CAP. II';
  dom.bossBar.classList.add('hidden');
  dom.reloadText.classList.add('hidden');
  dom.interactPrompt.classList.add('hidden');
  dom.btnInteract.classList.add('hidden');
  dom.bossName.textContent = '';
  dom.goldText.textContent = '$ 0';
  dom.crosshair.classList.remove('hit', 'crit', 'kill', 'aiming', 'reloading', 'on-target');
  dom.chapterBanner.classList.add('hidden');
  dom.toastStack.innerHTML = '';
  updateHUD(true);
  applyObjectiveUI(computeObjective());
}

function makePlayer(n, W) {
  const P = {
    x: 0, y: 0, z: 0, yaw: Math.PI, mounted: n === 2, radius: n === 2 ? 0.78 : 0.44,
    hp: 100, maxHp: 100, ammo: MAX_AMMO, maxAmmo: MAX_AMMO,
    reloading: false, reloadT: 0, fireCd: 0, faceLock: 0,
    alive: true, deadT: 0, deathShown: false, lastHitT: -99,
    aiming: false, speedNow: 0, dustT: 0, goldDisplay: 0,
    ch: null, horse: null, muzzleWorld: new THREE.Vector3(),
  };
  if (n === 1) {
    P.x = CITY_SPAWN.x; P.z = CITY_SPAWN.z; P.y = 0; P.yaw = Math.PI;
  } else {
    P.x = START_POS.x; P.z = START_POS.z; P.y = valleyHeight(P.x, P.z);
    P.yaw = Math.atan2(-23.5 - START_POS.x, 9 - START_POS.z);
  }
  if (P.mounted) {
    P.horse = createHorse({ blanketMap: createBlanketTexture() });
    W.scene.add(P.horse.root);
    P.ch = createHumanoid(HERO_CFG);
    P.horse.root.add(P.ch.root);
    P.ch.root.position.set(0, 1.16, -0.08);
    P.ch.root.rotation.set(0, 0, 0);
  } else {
    P.ch = createHumanoid(HERO_CFG);
    W.scene.add(P.ch.root);
    P.ch.root.position.set(P.x, P.y, P.z);
    P.ch.root.rotation.y = P.yaw;
  }
  // initial pose
  if (P.mounted) {
    P.horse.root.position.set(P.x, P.y, P.z);
    P.horse.root.rotation.y = P.yaw;
    updateHorse(P.horse, 0.016, 0, 0);
    updateHumanoid(P.ch, 0.016, { speed: 0, mounted: true, time: 0 });
  } else {
    updateHumanoid(P.ch, 0.016, { speed: 0, time: 0 });
  }
  return P;
}

/* ================================================================== */
/*  Player update                                                      */
/* ================================================================== */
function updatePlayer(dt) {
  const P = S.player, W = S.world;
  if (!P) return;
  P.fireCd = Math.max(0, P.fireCd - dt);
  P.faceLock = Math.max(0, P.faceLock - dt);

  if (!P.alive) {
    P.deadT += dt;
    P.speedNow = damp(P.speedNow, 0, 8, dt);
    if (P.mounted) {
      updateHorse(P.horse, dt, 0, S.elapsed);
      updateHumanoid(P.ch, dt, { speed: 0, mounted: true, aiming: false, time: S.elapsed, dead: true });
    } else {
      updateHumanoid(P.ch, dt, { speed: 0, aiming: false, time: S.elapsed, dead: true });
    }
    return;
  }

  // reload timer
  if (P.reloading) {
    P.reloadT -= dt;
    if (P.reloadT <= 0) {
      P.reloading = false; P.reloadT = 0; P.ammo = P.maxAmmo;
    }
  }

  // ---- gather input ----
  let ix = 0, iz = 0;
  if (S.phase === 'playing') {
    if (keys.has('KeyW') || keys.has('ArrowUp')) iz += 1;
    if (keys.has('KeyS') || keys.has('ArrowDown')) iz -= 1;
    if (keys.has('KeyD') || keys.has('ArrowRight')) ix += 1;
    if (keys.has('KeyA') || keys.has('ArrowLeft')) ix -= 1;
    ix += touch.moveX; iz += touch.moveY;
  }
  const inMag = Math.hypot(ix, iz);
  if (inMag > 1) { ix /= inMag; iz /= inMag; }

  // ---- speed ----
  let speed = P.mounted ? HORSE_SPEED : HERO_SPEED;
  if (P.mounted) {
    if (P.aiming) speed *= 0.6;
  } else {
    if (keys.has('ShiftLeft') || keys.has('ShiftRight')) speed = SPRINT_SPEED;
    if (P.aiming) speed = 2.35;
    else if (P.reloading) speed = Math.min(speed, 3.6);
  }
  if (P.reloading && P.mounted) speed *= 0.8;

  // camera-relative move vector
  const cy = S.camYaw;
  const fx = Math.sin(cy), fz = Math.cos(cy);
  const rx = -Math.cos(cy), rz = Math.sin(cy);
  const mvx = (fx * iz + rx * ix) * speed;
  const mvz = (fz * iz + rz * ix) * speed;

  let nx = P.x + mvx * dt, nz = P.z + mvz * dt;
  const res = resolveMovement(nx, nz, P.radius, W.bounds, W.colliders);
  const moved = Math.hypot(res.x - P.x, res.z - P.z);
  P.x = res.x; P.z = res.z;
  const actualSpeed = moved / Math.max(dt, 1e-4);
  P.speedNow = damp(P.speedNow, clamp(actualSpeed / (P.mounted ? HORSE_SPEED : HERO_SPEED), 0, 1.2), 8, dt);

  // ground follow
  const gy = W.heightAt(P.x, P.z);
  P.y = Math.abs(gy - P.y) < 0.0001 ? gy : damp(P.y, gy, 16, dt);

  // ---- facing ----
  const aimLock = P.aiming || P.faceLock > 0;
  let targetYaw = P.yaw;
  if (aimLock) targetYaw = S.camYaw;
  else if (actualSpeed > 0.35) targetYaw = Math.atan2(mvx, mvz);
  P.yaw = dampAngle(P.yaw, targetYaw, aimLock ? 15 : 10, dt);

  // ---- health regen ----
  if (S.elapsed - P.lastHitT > 5.0 && P.hp < P.maxHp) {
    P.hp = Math.min(P.maxHp, P.hp + 8.5 * dt);
  }

  // ---- animation ----
  const aimPose = P.aiming || P.faceLock > 0 || P.fireCd > 0.14;
  if (P.mounted) {
    P.horse.root.position.set(P.x, P.y, P.z);
    P.horse.root.rotation.y = P.yaw;
    updateHorse(P.horse, dt, P.speedNow, S.elapsed);
    updateHumanoid(P.ch, dt, { speed: 0, mounted: true, aiming: aimPose, time: S.elapsed, dead: false });
    // hoof dust
    P.dustT -= dt;
    if (P.speedNow > 0.45 && P.dustT <= 0) {
      P.dustT = 0.11;
      const back = 0.9 + Math.random() * 0.6;
      tmp1.set(P.x - Math.sin(P.yaw) * back + (Math.random() - 0.5) * 0.5, P.y + 0.12, P.z - Math.cos(P.yaw) * back + (Math.random() - 0.5) * 0.5);
      spawnDust(tmp1, 2, 0xd6c3a2, 0.85);
    }
  } else {
    P.ch.root.position.set(P.x, P.y, P.z);
    P.ch.root.rotation.y = P.yaw;
    updateHumanoid(P.ch, dt, { speed: P.speedNow, aiming: aimPose, time: S.elapsed, dead: false });
  }
}

/* ================================================================== */
/*  Camera                                                             */
/* ================================================================== */
function updateCamera(dt) {
  const P = S.player, W = S.world;
  const cam = W.camera;
  S.aimBlend = damp(S.aimBlend, P.aiming ? 1 : 0, 9, dt);

  const yaw = S.camYaw, pitch = S.camPitch;
  const fx = Math.sin(yaw), fz = Math.cos(yaw);
  const rx = -Math.cos(yaw), rz = Math.sin(yaw);

  const pivotY = P.y + (P.mounted ? 2.85 : 1.5);
  const shoulder = P.mounted ? 0.95 - S.aimBlend * 0.25 : 0.58 + S.aimBlend * 0.2;
  tmp1.set(P.x + rx * shoulder, pivotY, P.z + rz * shoulder);

  const distT = P.mounted ? (P.aiming ? 5.4 : 6.9) : (P.aiming ? 3.05 : 4.7);
  S.camDist = damp(S.camDist, distT, 7, dt);
  const horiz = Math.cos(pitch) * S.camDist;
  const vert = Math.sin(pitch) * S.camDist;
  cam.position.set(tmp1.x - fx * horiz, tmp1.y + vert, tmp1.z - fz * horiz);

  if (S.chapter === 1) {
    // keep camera out of the building rows and above ground
    cam.position.x = clamp(cam.position.x, -20.9, 20.9);
    cam.position.z = clamp(cam.position.z, -19.2, 29.1);
    cam.position.y = Math.max(cam.position.y, 0.55);
    for (const c of W.colliders) {
      if (c.type !== 'circle') continue;
      const dx = cam.position.x - c.x, dz = cam.position.z - c.z;
      const d = Math.hypot(dx, dz), min = c.r + 0.25;
      if (d < min && d > 1e-4) {
        cam.position.x += (dx / d) * (min - d);
        cam.position.z += (dz / d) * (min - d);
      }
    }
  } else {
    const g = W.heightAt(cam.position.x, cam.position.z) + 0.6;
    if (cam.position.y < g) cam.position.y = g;
  }

  // aim point: slightly below the pivot so the centre reticle rests around chest height ahead
  const drop = P.mounted ? 0.95 : 0.25;
  tmp2.set(tmp1.x + fx * 9, tmp1.y - drop, tmp1.z + fz * 9);

  // camera shake
  if (S.camShake > 0.002) {
    const sh = S.camShake;
    const t = S.elapsed;
    cam.position.x += Math.sin(t * 71.3) * 0.055 * sh;
    cam.position.y += Math.sin(t * 93.7 + 1.2) * 0.05 * sh;
    cam.position.z += Math.cos(t * 67.1) * 0.055 * sh;
    tmp2.x += Math.sin(t * 61.1 + 0.5) * 0.25 * sh;
    tmp2.y += Math.sin(t * 83.3) * 0.2 * sh;
    S.camShake = damp(S.camShake, 0, 7.5, dt);
  } else {
    S.camShake = 0;
  }
  cam.lookAt(tmp2);
  cam.updateMatrixWorld();

  const fovT = P.aiming ? (P.mounted ? 43 : 44) : (P.mounted ? 59 + P.speedNow * 5 : 57);
  cam.fov = damp(cam.fov, fovT, 7, dt);
  cam.updateProjectionMatrix();
}

function rotateCameraFromKeys(dt) {
  if (S.phase !== 'playing') return;
  let turn = 0;
  if (keys.has('KeyQ')) turn += 1;
  if (keys.has('KeyC')) turn -= 1;
  if (turn !== 0) S.camYaw += turn * 2.0 * dt;
}

/* ================================================================== */
/*  Targeting & shooting                                               */
/* ================================================================== */
function pickAimTarget() {
  const P = S.player, cam = S.world.camera;
  if (!P || !P.alive) return null;
  cam.getWorldDirection(tmpDir);
  const coneDeg = P.aiming ? (S.touchUI ? 4.8 : 4.3) : (S.touchUI ? 9.5 : 7.2);
  const cosCone = Math.cos(coneDeg * Math.PI / 180);
  let best = null, bestScore = 1e9;
  for (const e of S.enemies) {
    if (!e.alive) continue;
    tmpTo.set(e.x - cam.position.x, e.y + (e.boss ? 1.7 : 1.45) - cam.position.y, e.z - cam.position.z);
    const dist = tmpTo.length();
    if (dist < 0.8 || dist > 58) continue;
    tmpTo.multiplyScalar(1 / dist);
    const dot = tmpTo.dot(tmpDir);
    if (dot < cosCone) continue;
    const score = (1 - dot) * 20 + dist * 0.003 - (e.boss ? 0.04 : 0);
    if (score < bestScore) { bestScore = score; best = e; }
  }
  return best;
}

function startReload() {
  const P = S.player;
  if (!P || !P.alive || P.reloading || P.ammo >= P.maxAmmo) return;
  P.reloading = true; P.reloadT = RELOAD_TIME;
  audio.reload();
}

function alertEnemies(x, z, radius, delayBase = 0) {
  let n = 0;
  for (const e of S.enemies) {
    if (!e.alive || e.awake) continue;
    if (Math.hypot(e.x - x, e.z - z) > radius) continue;
    if (wakeEnemy(e, delayBase + n * 0.14 + Math.random() * 0.25)) { onEnemyWake(e); n++; }
  }
}

function fireShot() {
  const P = S.player, W = S.world, cam = W.camera;
  if (!P || !P.alive || P.reloading || S.phase !== 'playing') return;
  if (P.ammo <= 0) { startReload(); return; }
  P.ammo--;
  P.fireCd = FIRE_RATE;
  P.faceLock = 0.62;
  S.stats.shots++;
  triggerRecoil(P.ch);
  audio.shot();
  S.camShake = Math.min(1.5, S.camShake + 0.42);

  const fwdx = Math.sin(P.yaw), fwdz = Math.cos(P.yaw);
  const start = tmp3.set(
    P.x + fwdx * 0.85, P.y + (P.mounted ? 2.62 : 1.42), P.z + fwdz * 0.85,
  );
  W.muzzleFlash.fire(start, P.mounted ? 1.3 : 1.0);

  const e = S.aimTarget;
  if (e && e.alive) {
    const ey = e.y + (e.boss ? 1.55 : 1.35);
    const end = tmp4.set(e.x, ey, e.z);
    W.tracers.spawn(start, end, { color: 0xffe2a0, width: 0.036, life: 0.085 });
    const crit = Math.random() < (P.aiming ? 0.36 : 0.17);
    const base = 27 + Math.random() * 8;
    const dmg = Math.round(base * (crit ? 1.9 : 1));
    const res = damageEnemy(e, dmg, crit);
    S.stats.hits++;
    spawnDust(tmp1.set(end.x, end.y, end.z), crit ? 8 : 5, 0xe6ceac, 1.15);
    audio.hit(crit);
    showHitMarker(crit, res.killed);
    if (res.killed) {
      S.stats.kills++;
      spawnDust(tmp1.set(e.x, e.y + 1.0, e.z), 11, 0xd8c7a6, 1.35);
      if (e.boss) {
        toast(`${e.name} FOI DERROTADO`, 'gold');
        audio.coin();
      } else {
        toast(`${e.name} ABATIDO`, 'small');
      }
    }
  } else {
    cam.getWorldDirection(tmpDir);
    const end = tmp4.copy(cam.position).addScaledVector(tmpDir, 58);
    const gy = W.heightAt(end.x, end.z);
    if (end.y < gy + 0.04) end.y = gy + 0.04;
    W.tracers.spawn(start, end, { color: 0xffe2a0, width: 0.03, life: 0.085 });
    if (end.y < gy + 0.25) spawnDust(tmp1.set(end.x, gy + 0.08, end.z), 4, 0xd8c7a6, 0.8);
  }
  alertEnemies(P.x, P.z, 25);
}

/* ================================================================== */
/*  Enemy callbacks                                                    */
/* ================================================================== */
function onEnemyWake(e) {
  if (!e.boss) return;
  toast(`${e.name} ENTROU NA LUTA`, 'bad');
}

function onEnemyShoot(e, dist) {
  const P = S.player, W = S.world;
  if (!P) return;
  // approximate muzzle from the enemy toward the player
  const dx = P.x - e.x, dz = P.z - e.z;
  const d = Math.hypot(dx, dz) || 1;
  const from = tmp3.set(
    e.x + (dx / d) * 0.75, e.y + (e.boss ? 1.7 : 1.5), e.z + (dz / d) * 0.75,
  );
  const targetY = P.y + (P.mounted ? 2.15 : 1.25);
  const to = tmp4.set(P.x, targetY, P.z);

  W.muzzleFlash.fire(from, e.boss ? 1.15 : 0.9);
  audio.enemyShot(clamp(1.1 - dist / 38, 0.28, 1));

  const movePenalty = clamp(1 - P.speedNow * 0.26, 0.58, 1);
  const aimPenalty = P.aiming ? 0.86 : 1;
  const chance = clamp(
    e.stats.accuracy * clamp(1.25 - dist / 30, 0.2, 1.0) * movePenalty * aimPenalty * (P.mounted ? 0.82 : 1),
    0.04, 0.6,
  );
  if (Math.random() < chance) {
    W.tracers.spawn(from, to, { color: 0xffb36b, width: 0.038, life: 0.1 });
    const dmg = (e.stats.dmg[0] + Math.random() * (e.stats.dmg[1] - e.stats.dmg[0])) * 0.68;
    damagePlayer(dmg, e);
  } else {
    const ox = (Math.random() - 0.5) * 2.0, oz = (Math.random() - 0.5) * 2.0;
    const miss = tmp1.set(P.x + ox, targetY + (Math.random() - 0.3) * 0.95, P.z + oz);
    W.tracers.spawn(from, miss, { color: 0xffb36b, width: 0.034, life: 0.1 });
    if (Math.random() < 0.6) spawnDust(miss, 3, 0xd8c7a6, 0.8);
  }
}

function damagePlayer(amount, source) {
  const P = S.player;
  if (!P || !P.alive || S.phase !== 'playing') return;
  if (S.elapsed - P.lastHitT < 0.12) return;
  P.lastHitT = S.elapsed;
  P.hp = Math.max(0, P.hp - amount);
  audio.hurt();
  S.camShake = Math.min(1.5, S.camShake + 0.6);
  flashDamage();
  if (P.hp <= 0) {
    P.alive = false; P.deadT = 0; P.deathShown = false;
    P.reloading = false; P.aiming = false; P.faceLock = 0;
    fireHeld = false; mouseDown = false; mouseRight = false;
    touch.fire = false; touchAimToggle = false;
    keys.clear();
    if (source) S.deathSource = source.name;
    audio.defeat();
  }
}

function updateEnemies(dt) {
  const P = S.player, W = S.world;
  if (!P) return;
  const api = S._enemyApi || (S._enemyApi = {
    playerPos: { x: 0, z: 0 }, playerAlive: true,
    bounds: null, colliders: null, enemies: null, groundY: null,
    onEnemyShoot,
  });
  api.playerPos.x = P.x; api.playerPos.z = P.z; api.playerAlive = P.alive;
  api.bounds = W.bounds; api.colliders = W.colliders; api.enemies = S.enemies; api.groundY = W.heightAt;

  for (const e of S.enemies) {
    const wasAwake = e.awake;
    updateEnemy(e, dt, S.elapsed, api);
    if (!wasAwake && e.awake && e.alive) onEnemyWake(e);
  }

  // one-time alert messages
  const anyAwake = S.enemies.some((e) => e.alive && e.awake);
  if (anyAwake && !S.corvoAlerted) {
    S.corvoAlerted = true;
    if (S.chapter === 1) {
      toast('OS CORVOS PERCEBERAM VOCÊ', 'bad');
      audio.fanfareMinor();
    } else {
      const campAwake = S.enemies.some((e) => e.group === 'camp' && e.alive && e.awake);
      if (campAwake) { toast('OS CORVOS DO ACAMPAMENTO ATACAM', 'bad'); audio.fanfareMinor(); }
    }
  }
  const ambushAwake = S.enemies.some((e) => e.group === 'ambush' && e.alive && e.awake);
  if (ambushAwake && !S.ambushAlerted) {
    S.ambushAlerted = true;
    toast('EMBOSCADA DOS CORVOS NA TRILHA!', 'bad');
    audio.fanfareMinor();
  }
}
/* ================================================================== */
/*  Objectives & interaction                                           */
/* ================================================================== */
function computeObjective() {
  const P = S.player;
  const alive = S.enemies.filter((e) => e.alive);
  if (S.chapter === 1) {
    if (alive.length > 0) {
      let t = alive[0], td = 1e9;
      for (const e of alive) {
        const d = Math.hypot(e.x - P.x, e.z - P.z);
        if (d < td) { td = d; t = e; }
      }
      return {
        text: 'ELIMINE O BANDO DOS CORVOS',
        sub: `Fora da lei na cidade: ${alive.length} de ${S.chapterTotal}`,
        marker: { x: t.x, y: t.y + 0.04, z: t.z }, interact: null,
      };
    }
    return {
      text: 'SAIA DA CIDADE PELO NORTE',
      sub: 'O rastro dos Corvos leva ao Vale dos Corvos',
      marker: { x: CITY_EXIT.x, y: 0.05, z: CITY_EXIT.z }, interact: null,
    };
  }
  const camp = S.enemies.filter((e) => e.group === 'camp' && e.alive);
  if (camp.length > 0) {
    let t = camp[0], td = 1e9;
    for (const e of camp) {
      const d = Math.hypot(e.x - P.x, e.z - P.z);
      if (d < td) { td = d; t = e; }
    }
    return {
      text: 'ELIMINE OS CORVOS NO ACAMPAMENTO',
      sub: `Inimigos no acampamento: ${camp.length} de ${S.campTotal}`,
      marker: { x: t.x, y: t.y + 0.04, z: t.z }, interact: null,
    };
  }
  if (!S.chestOpened) {
    const d = Math.hypot(P.x - CHEST_POS.x, P.z - CHEST_POS.z);
    return {
      text: 'TOME O OURO DOS CORVOS',
      sub: 'Abra o baú no centro do acampamento',
      marker: { x: CHEST_POS.x, y: valleyHeight(CHEST_POS.x, CHEST_POS.z) + 0.05, z: CHEST_POS.z },
      interact: d < 3.8 ? { label: 'ABRIR BAÚ', short: 'ABRIR', action: openChest } : null,
    };
  }
  const ambush = S.enemies.filter((e) => e.group === 'ambush' && e.alive && e.awake).length;
  return {
    text: 'LEVE O OURO À ESTAÇÃO',
    sub: ambush > 0 ? `Elimine a emboscada — ${ambush} em seu encalço` : 'Siga a trilha até a estação de Saint Vale',
    marker: { x: STATION_POS.x, y: valleyHeight(STATION_POS.x, STATION_POS.z) + 0.05, z: STATION_POS.z },
    interact: null,
  };
}

function applyObjectiveUI(obj) {
  S.objective = obj;
  const W = S.world;
  // one-time "cleared" toasts
  const cityAlive = S.chapter === 1 && S.enemies.every((e) => !e.alive);
  if (cityAlive && !S.cityCleared) {
    S.cityCleared = true;
    toast('BANDO DERROTADO — SIGA PARA O NORTE', 'gold');
    audio.interact();
  }
  const campAlive = S.chapter === 2 && S.enemies.every((e) => e.group !== 'camp' || !e.alive) && S.enemies.some((e) => e.group === 'camp');
  if (campAlive && !S.campCleared) {
    S.campCleared = true;
    toast('ACAMPAMENTO LIMPO — ABRA O BAÚ', 'gold');
    audio.interact();
  }
  setCacheText(dom.objectiveText, 'objText', obj.text);
  setCacheText(dom.objectiveSub, 'objSub', obj.sub);
  if (obj.marker) {
    W.marker.group.scale.setScalar(obj.interact ? 0.45 : 1);
    W.marker.setTarget(tmp1.set(obj.marker.x, obj.marker.y, obj.marker.z));
  } else W.marker.hide();
  S.interactTarget = obj.interact && S.player?.alive ? obj.interact : null;
  const showInteract = !!S.interactTarget;
  dom.interactPrompt.classList.toggle('hidden', !showInteract);
  dom.btnInteract.classList.toggle('hidden', !showInteract);
  if (showInteract) {
    setCacheText(dom.interactLabel, 'interactLabel', S.interactTarget.label);
    setCacheText(dom.btnInteractLabel, 'btnInteractLabel', S.interactTarget.short || S.interactTarget.label);
  }
}

function tryInteract() {
  if (S.phase !== 'playing' || !S.player?.alive) return;
  if (S.interactTarget && typeof S.interactTarget.action === 'function') {
    const fn = S.interactTarget.action;
    fn();
  }
}

function spawnAmbush() {
  const W = S.world;
  VALLEY_AMBUSH_ENEMIES.forEach((def, i) => {
    const e = spawnEnemy(W.scene, def, 40 + i, 2, W.heightAt);
    e.group = 'ambush';
    S.enemies.push(e);
  });
  spawnDust(tmp1.set(CHEST_POS.x, valleyHeight(CHEST_POS.x, CHEST_POS.z) + 0.8, CHEST_POS.z), 10, 0xffd77e, 0.8);
}

function openChest() {
  if (S.phase !== 'playing' || S.chapter !== 2 || S.chestOpened) return;
  if (S.enemies.some((e) => e.group === 'camp' && e.alive)) return;
  S.chestOpened = true;
  S.world.openChest();
  audio.interact();
  setTimeout(() => { if (S.chestOpened) audio.coin(); }, 300);
  S.stats.gold = 5000;
  toast('+ $ 5.000 EM OURO RECUPERADO', 'gold');
  spawnAmbush();
}

function updateBossBar() {
  const P = S.player;
  let boss = null, bd = 1e9;
  if (P && P.alive) {
    for (const e of S.enemies) {
      if (!e.boss || !e.alive || !e.awake) continue;
      const d = Math.hypot(e.x - P.x, e.z - P.z);
      if (d < 46 && d < bd) { bd = d; boss = e; }
    }
  }
  const show = !!boss && S.phase === 'playing';
  if (show) {
    dom.bossBar.classList.remove('hidden');
    setCacheText(dom.bossName, 'bossName', boss.name.toUpperCase());
    const w = (boss.hp / boss.maxHp * 100).toFixed(1) + '%';
    if (S.uiCache.bossW !== w) { S.uiCache.bossW = w; dom.bossFill.style.width = w; }
  } else if (!dom.bossBar.classList.contains('hidden')) {
    dom.bossBar.classList.add('hidden');
  }
}

/* ================================================================== */
/*  Chapter flow / overlays                                            */
/* ================================================================== */
function checkChapterProgress() {
  const P = S.player;
  if (!P || !P.alive) return;
  if (S.chapter === 1) {
    if (S.enemies.every((e) => !e.alive) && Math.hypot(P.x - CITY_EXIT.x, P.z - CITY_EXIT.z) < 2.25) {
      beginChapter2();
    }
  } else if (S.chapter === 2) {
    if (S.chestOpened && Math.hypot(P.x - STATION_POS.x, P.z - STATION_POS.z) < 3.5) {
      triggerVictory();
    }
  }
}

function setFade(active) {
  dom.fadeLayer.classList.toggle('active', active);
}

function beginChapter2() {
  if (S.phase !== 'playing') return;
  const run = ++S.runId;
  S.phase = 'transition';
  clearInputs();
  exitLock();
  dom.bossBar.classList.add('hidden');
  dom.interactPrompt.classList.add('hidden');
  dom.btnInteract.classList.add('hidden');
  setFade(true);
  setTimeout(() => {
    if (run !== S.runId) return;
    try {
      setupChapter(2);
    } catch (err) {
      console.error(err);
      if (run !== S.runId) return;
      toast('ERRO AO CARREGAR O VALE', 'bad');
      setFade(false); S.phase = 'playing';
      return;
    }
    dom.ccEyebrow.textContent = 'CAPÍTULO II';
    dom.ccTitle.textContent = 'O VALE DOS CORVOS';
    dom.ccSub.textContent = 'O rastro do bando leva às montanhas. Recupere o ouro.';
    dom.chapterCard.classList.remove('hidden');
    setTimeout(() => {
      if (run !== S.runId) return;
      dom.chapterCard.classList.add('hidden');
      setFade(false);
      S.phase = 'playing';
      clock.getDelta();
      showChapterBanner('CAPÍTULO II', 'O VALE DOS CORVOS', 'Encontre o acampamento e recupere o ouro dos Corvos.', 5200);
      toast('SIGA A TRILHA ATÉ O ACAMPAMENTO', 'small');
    }, 2200);
  }, 720);
}

function triggerVictory() {
  if (S.phase !== 'playing') return;
  S.phase = 'victory';
  clearInputs();
  exitLock();
  dom.bossBar.classList.add('hidden');
  dom.interactPrompt.classList.add('hidden');
  dom.btnInteract.classList.add('hidden');
  const acc = S.stats.shots > 0 ? Math.round(Math.min(100, (S.stats.hits / S.stats.shots) * 100)) : 0;
  dom.vTime.textContent = formatTime(Math.floor(S.stats.time));
  dom.vAcc.textContent = acc + '%';
  dom.vKills.textContent = String(S.stats.kills);
  dom.vGold.textContent = '$ ' + (S.stats.gold || 5000).toLocaleString('pt-BR');
  let rank = 'XERIFE DA FRONTEIRA';
  if (acc >= 72 && S.stats.time < 165) rank = 'LENDA DO VELHO OESTE';
  else if (acc >= 55) rank = 'XERIFE LENDÁRIO';
  else if (acc < 32 || S.stats.time > 420) rank = 'XERIFE TEPIDO';
  dom.victoryRank.textContent = '★ ' + rank + ' ★';
  dom.victorySub.textContent = 'Saint Vale respira aliviada. O ouro voltou e o bando dos Corvos é história.';
  dom.overlayVictory.classList.remove('hidden');
  audio.victory();
}

function showDeath() {
  const P = S.player;
  if (!P || S.phase !== 'playing') return;
  P.deathShown = true;
  S.phase = 'dead';
  clearInputs();
  exitLock();
  dom.bossBar.classList.add('hidden');
  dom.interactPrompt.classList.add('hidden');
  dom.btnInteract.classList.add('hidden');
  dom.deathSub.textContent = S.deathSource
    ? `Derrubado por ${S.deathSource}. O Velho Oeste não perdoa os lentos.`
    : 'O Velho Oeste não perdoa os lentos.';
  dom.deathStats.innerHTML = `CAPÍTULO ${S.chapter === 1 ? 'I' : 'II'} · ${formatTime(Math.floor(S.stats.time))} · <b>${S.stats.kills}</b> FORA DA LEI ABATIDOS`;
  dom.overlayDeath.classList.remove('hidden');
}

function pauseGame() {
  if (S.phase !== 'playing') return;
  S.phase = 'paused';
  clearInputs();
  exitLock();
  dom.pauseSub.textContent = S.chapter === 1
    ? 'Respire fundo. O bando ainda domina Saint Vale.'
    : 'Respire fundo. O ouro ainda não chegou à estação.';
  dom.overlayPause.classList.remove('hidden');
  dom.bossBar.classList.add('hidden');
  updateSoundButtons();
  updateTouchToggle();
}

function resumeGame() {
  if (S.phase !== 'paused') return;
  hideAllOverlays();
  S.phase = 'playing';
  clock.getDelta();
}

function resumeAfterOverlay() {
  hideAllOverlays();
  dom.bossBar.classList.add('hidden');
  dom.hud.classList.remove('hidden');
  document.body.classList.add('playing');
}

function startNewGame() {
  S.runId++;
  hideHowto();
  hideAllOverlays();
  setFade(false);
  dom.chapterCard.classList.add('hidden');
  dom.titleScreen.classList.add('closing');
  setTimeout(() => dom.titleScreen.classList.add('hidden'), 540);
  document.body.classList.add('playing');
  S.stats = { time: 0, shots: 0, hits: 0, kills: 0, gold: 0 };
  S.deathSource = '';
  dom.hud.classList.remove('hidden');
  dom.lowHealth.classList.remove('active');
  dom.damageFlash.style.opacity = '0';
  setupChapter(1);
  S.phase = 'playing';
  clock.getDelta();
  showChapterBanner('CAPÍTULO I', 'SAINT VALE', 'A cidade está nas mãos dos Corvos.', 5000);
  toast('ELIMINE OS FORA DA LEI NA PRAÇA', 'small');
  updateSoundButtons();
}

function restartChapter() {
  S.runId++;
  hideAllOverlays();
  setFade(false);
  dom.chapterCard.classList.add('hidden');
  document.body.classList.add('playing');
  dom.hud.classList.remove('hidden');
  dom.lowHealth.classList.remove('active');
  dom.damageFlash.style.opacity = '0';
  setupChapter(S.chapter || 1);
  S.phase = 'playing';
  clock.getDelta();
  if (S.chapter === 1) showChapterBanner('CAPÍTULO I', 'SAINT VALE', 'A cidade está nas mãos dos Corvos.', 4200);
  else showChapterBanner('CAPÍTULO II', 'O VALE DOS CORVOS', 'Encontre o acampamento e recupere o ouro dos Corvos.', 4200);
  updateSoundButtons();
}

function toMenu() {
  S.runId++;
  S.phase = 'title';
  clearInputs();
  exitLock();
  hideAllOverlays();
  hideHowto();
  dom.hud.classList.add('hidden');
  document.body.classList.remove('playing');
  dom.chapterCard.classList.add('hidden');
  setFade(false);
  dom.chapterBanner.classList.add('hidden');
  dom.bossBar.classList.add('hidden');
  dom.interactPrompt.classList.add('hidden');
  dom.btnInteract.classList.add('hidden');
  dom.toastStack.innerHTML = '';
  dom.lowHealth.classList.remove('active');
  dom.damageFlash.style.opacity = '0';
  dom.reloadText.classList.add('hidden');
  clearEnemies();
  clearPlayerModels();
  for (const k of [1, 2]) WORLDS[k]?.marker.hide();
  S.objective = null;
  const city = ensureCity();
  S.world = city; S.scene = city.scene; S.chapter = 0;
  S.camShake = 0;
  dom.titleScreen.classList.remove('hidden', 'closing');
  updateSoundButtons();
  updateTouchToggle();
}

/* ================================================================== */
/*  Input                                                              */
/* ================================================================== */
let joyPointer = null, lookPointer = null;

function clearTouchState() {
  touch.moveX = 0; touch.moveY = 0; touch.fire = false;
  joyPointer = null; lookPointer = null;
  touchAimToggle = false;
  dom.joystickZone?.classList.remove('active');
  if (dom.joystickKnob) dom.joystickKnob.style.transform = 'translate(0, 0)';
  dom.btnAim?.classList.remove('active');
  dom.btnFire?.classList.remove('active');
  dom.btnReload?.classList.remove('active');
  dom.btnInteract?.classList.remove('active');
}

function clearInputs() {
  keys.clear();
  mouseDown = false; mouseRight = false; fireHeld = false;
  clearTouchState();
}

function exitLock() {
  S.hadLock = false;
  if (document.pointerLockElement === dom.canvas) {
    try { document.exitPointerLock(); } catch {}
  }
}

function lockPointer() {
  if (S.touchUI) return;
  try {
    const p = dom.canvas.requestPointerLock?.();
    if (p && typeof p.catch === 'function') p.catch(() => {});
  } catch {}
}

function bindInput() {
  document.addEventListener('pointerlockchange', () => {
    const locked = document.pointerLockElement === dom.canvas;
    if (locked) {
      S.hadLock = true;
    } else {
      const had = S.hadLock;
      S.hadLock = false;
      if (had && S.phase === 'playing' && S.player?.alive) pauseGame();
    }
  });

  window.addEventListener('keydown', (e) => {
    if (e.code === 'Escape' || e.code === 'KeyP') {
      if (e.repeat) return;
      if (S.phase === 'playing') { e.preventDefault(); pauseGame(); }
      else if (S.phase === 'paused') { e.preventDefault(); resumeGame(); }
      return;
    }
    if (S.phase === 'paused' || S.phase === 'dead' || S.phase === 'victory' || S.phase === 'transition') {
      keys.add(e.code);
      return;
    }
    keys.add(e.code);
    if (S.phase === 'playing') {
      if ((e.code === 'Space' || e.code.startsWith('Arrow')) && e.target === document.body) e.preventDefault();
      if (e.repeat) return;
      if (e.code === 'KeyR') startReload();
      if (e.code === 'KeyE' || e.code === 'KeyF') tryInteract();
    }
  });
  window.addEventListener('keyup', (e) => { keys.delete(e.code); });
  window.addEventListener('blur', () => {
    keys.clear(); mouseDown = false; mouseRight = false;
    if (joyPointer === null) { touch.moveX = 0; touch.moveY = 0; }
    touch.fire = false;
    dom.joystickZone?.classList.remove('active');
    if (dom.joystickKnob) dom.joystickKnob.style.transform = 'translate(0, 0)';
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && S.phase === 'playing') pauseGame();
  });

  // ---- mouse ----
  dom.canvas.addEventListener('mousedown', (e) => {
    if (S.phase !== 'playing' || !S.player?.alive) return;
    if (e.button === 0) {
      mouseDown = true;
      if (!S.touchUI && document.pointerLockElement !== dom.canvas) lockPointer();
      e.preventDefault();
    } else if (e.button === 2) {
      mouseRight = true;
      e.preventDefault();
    }
  });
  window.addEventListener('mouseup', (e) => {
    if (e.button === 0) mouseDown = false;
    if (e.button === 2) mouseRight = false;
  });
  window.addEventListener('mousemove', (e) => {
    if (S.phase !== 'playing' || !S.player?.alive) return;
    if (document.pointerLockElement === dom.canvas || mouseRight || (mouseDown && !S.touchUI)) {
      S.camYaw -= (e.movementX || 0) * SENS;
      S.camPitch = clamp(S.camPitch + (e.movementY || 0) * SENS * 0.82, -0.16, 0.82);
    }
  });
  dom.canvas.addEventListener('contextmenu', (e) => e.preventDefault());

  // ---- touch controls ----
  function updateJoystick(e) {
    const r = dom.joystickBase.getBoundingClientRect();
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    let dx = e.clientX - cx, dy = e.clientY - cy;
    const max = r.width * 0.36;
    const len = Math.hypot(dx, dy);
    if (len > max) { dx = dx / len * max; dy = dy / len * max; }
    const scale = r.width / (dom.joystickBase.offsetWidth || 132) || 1;
    dom.joystickKnob.style.transform = `translate(${dx / scale}px, ${dy / scale}px)`;
    let nx = dx / max, ny = -dy / max;
    const m = Math.hypot(nx, ny);
    if (m < 0.14) { nx = 0; ny = 0; }
    touch.moveX = nx; touch.moveY = ny;
  }
  function endJoy(e) {
    if (joyPointer === null || (e && e.pointerId !== undefined && e.pointerId !== joyPointer)) return;
    joyPointer = null;
    dom.joystickZone.classList.remove('active');
    dom.joystickKnob.style.transform = 'translate(0, 0)';
    touch.moveX = 0; touch.moveY = 0;
  }
  dom.joystickZone.addEventListener('pointerdown', (e) => {
    if (S.phase !== 'playing') return;
    e.preventDefault();
    joyPointer = e.pointerId;
    try { dom.joystickZone.setPointerCapture(e.pointerId); } catch {}
    dom.joystickZone.classList.add('active');
    updateJoystick(e);
  });
  dom.joystickZone.addEventListener('pointermove', (e) => {
    if (e.pointerId !== joyPointer) return;
    e.preventDefault();
    updateJoystick(e);
  });
  dom.joystickZone.addEventListener('pointerup', endJoy);
  dom.joystickZone.addEventListener('pointercancel', endJoy);
  dom.joystickZone.addEventListener('lostpointercapture', endJoy);

  dom.lookZone.addEventListener('pointerdown', (e) => {
    if (S.phase !== 'playing') return;
    e.preventDefault();
    lookPointer = e.pointerId;
    touch.lookX = e.clientX; touch.lookY = e.clientY;
    try { dom.lookZone.setPointerCapture(e.pointerId); } catch {}
  });
  dom.lookZone.addEventListener('pointermove', (e) => {
    if (e.pointerId !== lookPointer) return;
    e.preventDefault();
    const dx = e.clientX - touch.lookX, dy = e.clientY - touch.lookY;
    touch.lookX = e.clientX; touch.lookY = e.clientY;
    if (S.phase === 'playing' && S.player?.alive) {
      S.camYaw -= dx * 0.0046;
      S.camPitch = clamp(S.camPitch + dy * 0.0034, -0.16, 0.82);
    }
  });
  const endLook = (e) => { if (e.pointerId === lookPointer) lookPointer = null; };
  dom.lookZone.addEventListener('pointerup', endLook);
  dom.lookZone.addEventListener('pointercancel', endLook);
  dom.lookZone.addEventListener('lostpointercapture', endLook);

  function bindHold(el, down, up) {
    if (!el) return;
    let pid = null;
    el.addEventListener('pointerdown', (e) => {
      e.preventDefault(); e.stopPropagation();
      if (S.phase !== 'playing' && S.phase !== 'paused') return;
      if (S.phase !== 'playing') return;
      pid = e.pointerId;
      try { el.setPointerCapture(e.pointerId); } catch {}
      el.classList.add('active');
      audio.ensure();
      down(e);
    });
    const end = (e) => {
      if (pid === null || (e && e.pointerId !== undefined && e.pointerId !== pid)) return;
      pid = null;
      el.classList.remove('active');
      if (up) up(e);
    };
    el.addEventListener('pointerup', end);
    el.addEventListener('pointercancel', end);
    el.addEventListener('lostpointercapture', end);
  }

  bindHold(dom.btnFire, () => {
    touch.fire = true;
    const P = S.player;
    if (P && P.alive && P.ammo <= 0 && !P.reloading) startReload();
  }, () => { touch.fire = false; });
  bindHold(dom.btnAim, () => { touchAimToggle = !touchAimToggle; }, null);
  bindHold(dom.btnReload, () => { startReload(); }, null);
  bindHold(dom.btnInteract, () => { tryInteract(); }, null);
}

/* ================================================================== */
/*  Frame loop                                                         */
/* ================================================================== */
function updatePlaying(dt) {
  const P = S.player, W = S.world;
  if (!P || !W) return;

  if (P.alive) S.stats.time += dt;
  rotateCameraFromKeys(dt);
  P.aiming = P.alive && (mouseRight || touchAimToggle);
  const fireInput = P.alive && (mouseDown || keys.has('Space') || touch.fire);
  if (fireInput && !P.reloading && P.ammo <= 0) startReload();

  updatePlayer(dt);
  updateCamera(dt);
  S.aimTarget = P.alive ? pickAimTarget() : null;

  if (P.alive && fireInput && !P.reloading && P.ammo > 0 && P.fireCd <= 0) {
    S.aimTarget = pickAimTarget();
    fireShot();
  }

  updateEnemies(dt);

  if (P.alive && S.phase === 'playing') {
    applyObjectiveUI(computeObjective());
    checkChapterProgress();
  }
  if (S.phase === 'playing') updateBossBar();
  if (S.phase === 'playing' || S.phase === 'transition') {
    W.update(dt, S.elapsed, W.camera, { x: P.x, z: P.z });
  }
  updateHUD();

  S.mapT -= dt;
  if (S.mapT <= 0) { S.mapT = 0.1; drawMinimap(); }

  if (!P.alive && P.deadT > 1.1 && !P.deathShown) showDeath();
}

function adaptQuality(frameDt) {
  if (S.qualityMode !== 'auto' || !renderer) return;
  if (S.phase === 'paused' || S.phase === 'dead' || S.phase === 'transition') { S.adaptT = 0; S.adaptFrames = 0; return; }
  S.adaptT += Math.min(0.5, frameDt);
  S.adaptFrames++;
  if (S.adaptT < 1.6) return;
  const fps = S.adaptFrames / S.adaptT;
  S.adaptLastFps = fps; S.adaptLog = (S.adaptLog || []); S.adaptLog.push(+fps.toFixed(1)); if (S.adaptLog.length > 12) S.adaptLog.shift();
  S.adaptT = 0; S.adaptFrames = 0;
  if (S.adaptCooldown > 0) { S.adaptCooldown -= 1.6; return; }
  if (fps < 26 && S.qualityScale > 0.5) {
    S.qualityScale = Math.max(0.5, +(S.qualityScale - 0.17).toFixed(2));
    S.adaptCooldown = 3.2; S.adaptStable = 0;
    applyResize();
  } else if (fps > 52 && S.qualityScale < 0.92) {
    S.adaptStable++;
    if (S.adaptStable >= 2) {
      S.qualityScale = Math.min(1, +(S.qualityScale + 0.12).toFixed(2));
      S.adaptCooldown = 3.2; S.adaptStable = 0;
      applyResize();
    }
  } else {
    S.adaptStable = 0;
  }
}

function loop() {
  if (!renderer) return;
  const raw = clock ? clock.getDelta() : 0.016;
  adaptQuality(raw);
  const dt = Math.min(0.2, Math.max(0.001, raw));
  S.elapsed += dt;
  const W = S.world;
  if (!W) return;

  if (S.phase === 'loading' || S.phase === 'title') {
    updateTitleCamera(S.elapsed, dt);
    W.update(dt, S.elapsed, W.camera, { x: 0, z: 4 });
    renderer.render(W.scene, W.camera);
    return;
  }
  if (S.phase === 'paused' || S.phase === 'dead' || S.phase === 'victory') {
    renderer.render(W.scene, W.camera);
    return;
  }
  if (S.phase === 'transition') {
    // Keep the camera alive under the fade while the next chapter swaps in.
    const cam = W.camera;
    if (S.player) W.update(dt, S.elapsed, cam, { x: S.player.x, z: S.player.z });
    renderer.render(W.scene, cam);
    return;
  }
  updatePlaying(dt);
  renderer.render(S.scene, W.camera);
}

/* ================================================================== */
/*  Debug / test hooks                                                 */
/* ================================================================== */
function teleport(x, z) {
  const P = S.player;
  if (!P || !S.world) return;
  P.x = x; P.z = z; P.y = S.world.heightAt(x, z);
  if (P.ch?.root) {
    if (P.mounted) P.horse.root.position.set(P.x, P.y, P.z);
    else P.ch.root.position.set(P.x, P.y, P.z);
  }
}
window.__sv = {
  get state() { return S; },
  get renderer() { return renderer; },
  teleport, beginChapter2, openChest, triggerVictory, setupChapter, startNewGame, toMenu,
  fire: () => { S.aimTarget = pickAimTarget(); fireShot(); },
  wakeAll: () => { alertEnemies(S.player.x, S.player.z, 200); },
  killAll: () => { for (const e of S.enemies) { if (e.alive) { e.awake = true; const r = damageEnemy(e, 9999, false); if (r.killed) S.stats.kills++; } } },
  setAim: (on) => { touchAimToggle = !!on; },
  hurt: (n) => damagePlayer(n, { name: 'Teste' }),
  setCam: (yaw, pitch) => { S.camYaw = yaw; if (pitch !== undefined) S.camPitch = pitch; },
  setQuality: (scale) => { S.qualityMode = 'fixed'; S.qualityScale = clamp(scale, 0.3, 1.5); applyResize(); },
  get quality() { return { scale: S.qualityScale, mode: S.qualityMode, software: S.softwareGL, fps: S.adaptLastFps, log: S.adaptLog, cd: S.adaptCooldown, stable: S.adaptStable }; },
};

boot();
