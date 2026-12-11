import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { buildWorld } from './world.js';
import { createCar } from './car.js';
import { createFX } from './fx.js';
import { createAudio } from './audio.js';
import { createHammer } from './hammer.js';
import { clamp, damp, lerp } from './util.js';
import '@fontsource/barlow-condensed/600.css';
import '@fontsource/barlow-condensed/700.css';
import '@fontsource/barlow-condensed/800.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';

/* =====================================================================
   SUCATA ZERO — boot, camera, controls, scoring, UI
   ===================================================================== */

const $ = (s) => document.querySelector(s);
const ui = {
  loader: $('#loader'),
  loadFill: $('#load-fill'),
  loadText: $('#load-text'),
  start: $('#start'),
  startBtn: $('#start-btn'),
  startSound: $('#start-sound'),
  qualityTag: $('#quality-tag'),
  hud: $('#hud'),
  damagePct: $('#damage-pct'),
  damageFill: $('#damage-fill'),
  damageGhost: $('#damage-ghost'),
  damageState: $('#damage-state'),
  score: $('#score'),
  partsList: $('#parts-list'),
  combo: $('#combo'),
  comboX: $('#combo-x'),
  crosshair: $('#crosshair'),
  hitmarker: $('#hitmarker'),
  floaters: $('#floaters'),
  toast: $('#toast'),
  impactHint: $('#impact-hint'),
  soundBtn: $('#sound-btn'),
  resetBtn: $('#reset-btn'),
  complete: $('#complete'),
  completeKicker: $('#complete-kicker'),
  completeTitle: $('#complete-title'),
  statScore: $('#stat-score'),
  statHits: $('#stat-hits'),
  statTime: $('#stat-time'),
  statBest: $('#stat-best'),
  completeNote: $('#complete-note'),
  againBtn: $('#again-btn'),
  stayBtn: $('#stay-btn'),
  mobileUI: $('#mobile-ui'),
  stick: $('#stick'),
  knob: $('#stick-knob'),
  hitBtn: $('#hit-btn'),
  fps: $('#fps'),
};

const isTouch = matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window;
const params = new URLSearchParams(location.search);

/* ---------------- loader helpers ---------------- */
function setLoad(pct, text) {
  if (ui.loadFill) ui.loadFill.style.width = `${pct}%`;
  if (text && ui.loadText) ui.loadText.textContent = text;
}
const nextFrame = () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

/* =====================================================================
   RENDERER
   ===================================================================== */
const canvas = $('#scene');
const renderer = new THREE.WebGLRenderer({
  canvas, antialias: false, powerPreference: 'high-performance',
  stencil: false, alpha: false,
});
let glRenderer = '';
try {
  const gl = renderer.getContext();
  const ext = gl.getExtension('WEBGL_debug_renderer_info');
  if (ext) glRenderer = gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) || '';
} catch { /* ignore */ }
const software = /swiftshader|llvmpipe|software|basic render/i.test(glRenderer);
const forceHigh = params.get('q') === 'high';
const forceLow = params.get('q') === 'low';
const low = forceLow || (!forceHigh && software);

const mobileLite = isTouch && !forceHigh;
const quality = {
  software,
  lowShadows: low || mobileLite,
  lowEffects: low || mobileLite,
  post: !low && !mobileLite,
  msaa: low || mobileLite ? 0 : 4,
  pixelRatio: low ? Math.min(devicePixelRatio, 1) : Math.min(devicePixelRatio, isTouch ? 1.5 : 2),
  bloom: !low && !mobileLite,
};

renderer.setPixelRatio(quality.pixelRatio);
renderer.setSize(innerWidth, innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.02;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.info.autoReset = true;

if (ui.qualityTag) {
  ui.qualityTag.textContent = quality.software && !forceHigh
    ? 'RENDER: SOFTWARE · QUALIDADE ADAPTADA'
    : `QUALIDADE ${forceLow ? 'BAIXA' : isTouch ? 'MÓVEL' : 'ALTA'}${forceHigh ? ' (FORÇADA)' : ''}`;
}

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(67, innerWidth / innerHeight, 0.04, 320);
camera.rotation.order = 'YXZ';
scene.add(camera);

/* ---------------- post processing ---------------- */
let composer = null;
let bloomPass = null;
let gradePass = null;
if (quality.post) {
  const rt = new THREE.WebGLRenderTarget(innerWidth * quality.pixelRatio, innerHeight * quality.pixelRatio, {
    type: THREE.HalfFloatType,
    samples: quality.msaa,
  });
  composer = new EffectComposer(renderer, rt);
  composer.setPixelRatio(quality.pixelRatio);
  composer.setSize(innerWidth, innerHeight);
  composer.addPass(new RenderPass(scene, camera));
  bloomPass = new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), 0.28, 0.66, 0.86);
  composer.addPass(bloomPass);
  gradePass = new ShaderPass({
    uniforms: {
      tDiffuse: { value: null },
      uTime: { value: 0 },
      uVignette: { value: 1 },
      uGrain: { value: 0.045 },
    },
    vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader: `
      uniform sampler2D tDiffuse;
      uniform float uTime;
      uniform float uVignette;
      uniform float uGrain;
      varying vec2 vUv;
      float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }
      void main(){
        vec2 uv = vUv;
        vec2 d = uv - 0.5;
        float dist = length(d);
        vec2 dir = d / max(dist, 0.0001);
        float ab = dist * dist * 0.006;
        vec3 col;
        col.r = texture2D(tDiffuse, uv - dir * ab).r;
        col.g = texture2D(tDiffuse, uv).g;
        col.b = texture2D(tDiffuse, uv + dir * ab).b;
        float vig = smoothstep(0.28, 0.82, dist);
        col *= 1.0 - vig * 0.4 * uVignette;
        float grain = hash(uv * 900.0 + uTime * 13.7) - 0.5;
        col += grain * uGrain * (1.0 - vig * 0.6);
        gl_FragColor = vec4(max(col, 0.0), 1.0);
      }
    `,
  });
  composer.addPass(gradePass);
  composer.addPass(new OutputPass());
}

/* =====================================================================
   GAME STATE
   ===================================================================== */
let world, fx, car, hammer, audio;
let state = 'boot'; // boot | menu | transition | play | finished
let completed = false;
let score = 0;
let hits = 0;
let combo = 0;
let bestCombo = 0;
let lastHitAt = -10;
let startAt = 0;
let endedAt = 0;
let damageValue = 0;
let shake = 0;
let hitStop = 0;
let fovKick = 0;
let crosshairHot = false;
let lastAimCheck = 0;
let menuTime = 0;
let finishTimer = -1;
const categoryEls = new Map();

const player = {
  pos: new THREE.Vector3(-3.9, 1.66, 3.0),
  yaw: 0,
  pitch: 0,
  walkPhase: 0,
  bob: 0,
  moveAmount: 0,
};
const PLAY_START = player.pos.clone();
const PLAY_TARGET = new THREE.Vector3(-0.55, 0.93, 0.1);
{
  const d = PLAY_TARGET.clone().sub(PLAY_START);
  player.yaw = Math.atan2(-d.x, -d.z);
  player.pitch = Math.atan2(d.y, Math.hypot(d.x, d.z));
}
const keys = Object.create(null);
const joystick = { active: false, x: 0, y: 0, id: null };
let look = { active: false, id: null, x: 0, y: 0 };

const raycaster = new THREE.Raycaster();
raycaster.far = 4.4;
const centerNDC = new THREE.Vector2(0, 0);

/* camera transition */
let transition = null;
let completeOrbit = null;
let completeAngle = 0;

/* audio */
audio = createAudio();
let muted = false;

/* =====================================================================
   BOOT
   ===================================================================== */
async function boot() {
  state = 'boot';
  setLoad(8, 'LIGANDO OS REFLETORES…');
  await nextFrame();

  setLoad(24, 'PAVIMENTANDO O PÁTIO…');
  await nextFrame();
  world = buildWorld(scene, renderer, quality);

  setLoad(50, 'EMPILHANDO SUCATA…');
  await nextFrame();
  fx = createFX(scene, camera, renderer, quality);
  await nextFrame();

  setLoad(70, 'MONTANDO O SEDAN…');
  await nextFrame();
  car = createCar({ scene, fx, audio, quality });
  await nextFrame();

  setLoad(88, 'CALIBRANDO A MARRA…');
  hammer = createHammer(camera, quality);
  hammer.rig.visible = false;
  hammer.setImpactCallback(doStrike);
  wireUI();
  wireInput();
  buildPartsList();
  setDamageUI(0);

  setLoad(100, 'PRONTO PARA DEMOLIR.');
  await wait(320);
  if (ui.loader) ui.loader.classList.add('hidden');
  ui.start.classList.remove('hidden');
  state = 'menu';
  menuTime = 0;
  placeMenuCamera(0);
  animate();
}

/* =====================================================================
   MENU / CAMERA
   ===================================================================== */
function placeMenuCamera(time) {
  const focus = car.getFocusPoint();
  const a = 2.42 + time * 0.028;
  const radius = 6.4;
  camera.position.set(
    focus.x + Math.cos(a) * radius,
    focus.y + 1.45 + Math.sin(time * 0.23) * 0.12,
    focus.z + Math.sin(a) * radius,
  );
  const dir = focus.clone().sub(camera.position).normalize();
  const right = new THREE.Vector3().crossVectors(dir, new THREE.Vector3(0, 1, 0)).normalize();
  const aim = focus.clone().addScaledVector(right, -1.15);
  aim.y += 0.06;
  camera.lookAt(aim);
}

function startGame() {
  if (state !== 'menu') return;
  audio.init();
  audio.setMuted(muted);
  audio.ui();
  state = 'transition';
  ui.start.classList.add('hidden');
  ui.hud.classList.remove('hidden');
  hammer.rig.visible = true;
  if (!isTouch) requestLock();
  player.pos.copy(PLAY_START);
  const endQuat = new THREE.Quaternion().setFromEuler(new THREE.Euler(player.pitch, player.yaw, 0, 'YXZ'));
  transition = {
    t: 0,
    dur: 1.35,
    fromPos: camera.position.clone(),
    fromQuat: camera.quaternion.clone(),
    toPos: PLAY_START.clone(),
    toQuat: endQuat,
  };
  showToast('Mire no carro e martele');
  updateSoundUI();
}

function finishTransition() {
  player.pos.copy(PLAY_START);
  camera.position.copy(PLAY_START);
  camera.quaternion.setFromEuler(new THREE.Euler(player.pitch, player.yaw, 0, 'YXZ'));
  state = 'play';
  startAt = performance.now();
  endedAt = 0;
  ui.impactHint.textContent = isTouch ? 'Arraste para olhar · martele à vontade' : 'Clique para martelar';
  setTimeout(() => { if (state === 'play') showToast('Aproxime-se: o metal cede aos poucos'); }, 2400);
}

function requestLock() {
  if (isTouch) return;
  if (document.pointerLockElement === canvas) return;
  const p = canvas.requestPointerLock?.();
  if (p && p.catch) p.catch(() => {});
}

/* =====================================================================
   UI
   ===================================================================== */
function buildPartsList() {
  categoryEls.clear();
  ui.partsList.innerHTML = '';
  for (const c of car.getCategories()) {
    const li = document.createElement('li');
    li.innerHTML = `<i></i><span>${c.label}</span>`;
    ui.partsList.appendChild(li);
    categoryEls.set(c.id, li);
  }
}

function setDamageUI(v) {
  damageValue = v;
  ui.damagePct.textContent = `${Math.round(v)}%`;
  ui.damageFill.style.width = `${v}%`;
  ui.damageGhost.style.width = `${v}%`;
  const st = v < 1 ? 'INTEGRIDADE TOTAL'
    : v < 28 ? 'AMASSADO'
      : v < 55 ? 'ESTRUTURA COMPROMETIDA'
        : v < 82 ? 'DANO SEVERO'
          : v < 99.9 ? 'PERDA TOTAL'
            : 'DESMANCHE COMPLETO';
  ui.damageState.textContent = st;
  if (!car) return;
  for (const c of car.getCategories()) {
    const el = categoryEls.get(c.id);
    if (!el) continue;
    el.classList.toggle('done', c.done);
  }
}

function updateScoreUI() {
  ui.score.textContent = score.toLocaleString('pt-BR');
}

function showToast(text, ms = 2100) {
  ui.toast.textContent = text;
  ui.toast.classList.add('show');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => ui.toast.classList.remove('show'), ms);
}

function showCombo() {
  if (combo < 2) {
    ui.combo.classList.remove('on');
    return;
  }
  ui.comboX.textContent = `x${Math.min(9, combo)}`;
  ui.combo.classList.add('on');
}

function addFloater(worldPoint, text, sub = '', big = false) {
  const v = worldPoint.clone().project(camera);
  if (v.z > 1) return;
  const x = (v.x * 0.5 + 0.5) * innerWidth;
  const y = (-v.y * 0.5 + 0.5) * innerHeight;
  const el = document.createElement('div');
  el.className = `floater${big ? ' big' : ''}`;
  el.style.left = `${clamp(x, 60, innerWidth - 60)}px`;
  el.style.top = `${clamp(y, 80, innerHeight - 60)}px`;
  el.innerHTML = `${text}${sub ? `<small>${sub}</small>` : ''}`;
  ui.floaters.appendChild(el);
  el.addEventListener('animationend', () => el.remove());
}

function hitMarker(orange = false) {
  ui.hitmarker.classList.add('show');
  ui.hitmarker.classList.toggle('orange', orange);
  clearTimeout(hitMarker._t);
  hitMarker._t = setTimeout(() => ui.hitmarker.classList.remove('show'), 120);
}

const DESTROY_MSG = {
  glass: ['VIDRO ESTILAÇADO', 550],
  light: ['FAROL DESTRUÍDO', 450],
  bumper: ['PARA-CHOQUE ARRANCADO', 700],
  wheel: ['RODA SOLTA', 800],
  mirror: ['RETROVISOR ARRANCADO', 350],
  grille: ['GRADE ARRANCADA', 500],
  antenna: ['ANTENA QUEBRADA', 300],
  plate: ['PLACA ARRANCADA', 300],
};

function updateSoundUI() {
  const label = muted ? 'SOM OFF' : 'SOM ON';
  ui.soundBtn.textContent = label;
  ui.startSound.textContent = muted ? 'SOM: DESLIGADO' : 'SOM: LIGADO';
}

function toggleMute() {
  muted = !muted;
  audio.setMuted(muted);
  updateSoundUI();
  if (!muted) audio.ui();
}

/* =====================================================================
   INPUT
   ===================================================================== */
function wireUI() {
  ui.startBtn.addEventListener('click', () => {
    if (isTouch) audio.init();
    startGame();
  });
  ui.startSound.addEventListener('click', (e) => {
    e.stopPropagation();
    muted = !muted;
    if (audio.ready) audio.setMuted(muted);
    updateSoundUI();
  });
  ui.soundBtn.addEventListener('click', toggleMute);
  ui.resetBtn.addEventListener('click', () => { audio.ui(); newCar(); });
  ui.againBtn.addEventListener('click', () => { audio.ui(); newCar(); });
  ui.stayBtn.addEventListener('click', () => {
    ui.complete.classList.add('hidden');
    state = 'play';
    ui.impactHint.textContent = isTouch ? 'Arraste para olhar · martele à vontade' : 'Clique para martelar';
    if (!isTouch) requestLock();
  });
  updateSoundUI();
}

function wireInput() {
  window.addEventListener('resize', onResize);
  document.addEventListener('contextmenu', (e) => e.preventDefault());

  document.addEventListener('keydown', (e) => {
    keys[e.code] = true;
    if (e.code === 'KeyM') toggleMute();
    if (e.code === 'KeyR' && (state === 'play' || state === 'finished')) newCar();
    if (e.code === 'Space') {
      e.preventDefault();
      if (state === 'play') doSwing();
    }
    if (e.code === 'KeyF') ui.fps.classList.toggle('hidden');
  });
  document.addEventListener('keyup', (e) => { keys[e.code] = false; });

  document.addEventListener('mousemove', (e) => {
    if (state !== 'play' || isTouch) return;
    if (document.pointerLockElement !== canvas) return;
    player.yaw -= e.movementX * 0.0021;
    player.pitch -= e.movementY * 0.0021;
    player.pitch = clamp(player.pitch, -1.32, 1.05);
  });

  canvas.addEventListener('mousedown', (e) => {
    if (isTouch) return;
    if (state !== 'play') return;
    if (e.button !== 0) return;
    if (document.pointerLockElement !== canvas) {
      requestLock();
      return;
    }
    doSwing();
  });

  document.addEventListener('pointerlockchange', () => {
    if (document.pointerLockElement !== canvas && state === 'play' && !isTouch) {
      ui.impactHint.textContent = 'Clique para capturar o mouse';
    }
  });

  /* touch look */
  canvas.addEventListener('pointerdown', (e) => {
    if (!isTouch || state !== 'play') return;
    if (look.active) return;
    look = { active: true, id: e.pointerId, x: e.clientX, y: e.clientY };
    canvas.setPointerCapture?.(e.pointerId);
  });
  canvas.addEventListener('pointermove', (e) => {
    if (!isTouch || !look.active || e.pointerId !== look.id) return;
    const dx = e.clientX - look.x;
    const dy = e.clientY - look.y;
    look.x = e.clientX;
    look.y = e.clientY;
    player.yaw -= dx * 0.0042;
    player.pitch -= dy * 0.0036;
    player.pitch = clamp(player.pitch, -1.28, 0.95);
  });
  const endLook = (e) => {
    if (look.id === e.pointerId) look.active = false;
  };
  canvas.addEventListener('pointerup', endLook);
  canvas.addEventListener('pointercancel', endLook);

  /* joystick */
  const stick = ui.stick;
  const knob = ui.knob;
  let stickId = null;
  const stickCenter = () => {
    const r = stick.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2, r: r.width * 0.34 };
  };
  const moveStick = (e) => {
    const c = stickCenter();
    let dx = e.clientX - c.x;
    let dy = e.clientY - c.y;
    const len = Math.hypot(dx, dy);
    if (len > c.r) { dx = (dx / len) * c.r; dy = (dy / len) * c.r; }
    knob.style.transform = `translate(${dx}px, ${dy}px)`;
    joystick.x = dx / c.r;
    joystick.y = dy / c.r;
  };
  stick.addEventListener('pointerdown', (e) => {
    e.stopPropagation();
    stickId = e.pointerId;
    joystick.active = true;
    stick.setPointerCapture?.(e.pointerId);
    moveStick(e);
  });
  stick.addEventListener('pointermove', (e) => {
    if (e.pointerId !== stickId) return;
    e.stopPropagation();
    moveStick(e);
  });
  const endStick = (e) => {
    if (e.pointerId !== stickId) return;
    stickId = null;
    joystick.active = false;
    joystick.x = 0; joystick.y = 0;
    knob.style.transform = 'translate(0px, 0px)';
  };
  stick.addEventListener('pointerup', endStick);
  stick.addEventListener('pointercancel', endStick);

  ui.hitBtn.addEventListener('pointerdown', (e) => {
    e.stopPropagation();
    if (state === 'play') doSwing();
  });

  /* debug API */
  window.__game = {
    get state() { return state; },
    get car() { return car; },
    get score() { return score; },
    get damage() { return car ? car.getDamage() : 0; },
    start: startGame,
    newCar,
    swing: () => { if (state === 'play') doSwing(); },
    aimAtBody() { aimAtCarBody(); },
    smashBody(n = 8) {
      if (!car) return;
      for (let i = 0; i < n; i++) debugBodyHit();
    },
    smashGlass() {
      if (!car) return;
      const p = car.parts.find((x) => x.kind === 'glass' && !x.pane?.broken);
      if (p) debugPartHit(p, 3.5);
    },
    smashAll() {
      if (!car) return;
      for (const p of car.parts) if (!p.destroyed) debugPartHit(p, 5);
    },
    camera, scene, renderer,
  };
}

function onResize() {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setPixelRatio(quality.pixelRatio);
  renderer.setSize(innerWidth, innerHeight);
  if (composer) {
    composer.setPixelRatio(quality.pixelRatio);
    composer.setSize(innerWidth, innerHeight);
  }
  if (bloomPass) bloomPass.resolution.set(innerWidth, innerHeight);
}

/* =====================================================================
   AIM / STRIKE
   ===================================================================== */
function castHit(assist = true) {
  if (!car || !car.hitMeshes.length) return null;
  camera.updateMatrixWorld(true);
  raycaster.far = 4.4;
  raycaster.setFromCamera(centerNDC, camera);
  let hits = raycaster.intersectObjects(car.hitMeshes, false);
  if (hits.length) return hits[0];
  if (!assist) return null;
  const offsets = [
    [0.012, 0], [-0.012, 0], [0, 0.012], [0, -0.012],
    [0.024, 0.01], [-0.024, 0.01], [0.024, -0.01], [-0.024, -0.01],
    [0.038, 0], [-0.038, 0], [0, 0.03], [0, -0.03],
  ];
  let best = null;
  const ndc = new THREE.Vector2();
  for (const [x, y] of offsets) {
    ndc.set(x, y);
    raycaster.setFromCamera(ndc, camera);
    const h = raycaster.intersectObjects(car.hitMeshes, false);
    if (h.length && (!best || h[0].distance < best.distance)) best = h[0];
  }
  return best;
}

function doSwing() {
  if (state !== 'play' || !hammer || !hammer.rig.visible || hammer.swinging) return;
  if (hammer.trigger()) audio.swing();
}

let critFlash = 0;
function doStrike() {
  if (state !== 'play') return;
  const hit = castHit(true);
  if (!hit) {
    shake = Math.min(1, shake + 0.08);
    return;
  }
  const power = 0.9 + Math.random() * 0.28;
  const dir = new THREE.Vector3();
  camera.getWorldDirection(dir);
  const res = car.applyHit(hit, power, dir);
  if (!res) return;
  registerImpact(res, power);
}

function registerImpact(res, power, silentFloat = false) {
  if (!res) return;
  const now = performance.now();
  if (now - lastHitAt < 2600) combo += 1;
  else combo = 1;
  bestCombo = Math.max(bestCombo, combo);
  lastHitAt = now;
  hits += 1;

  const crit = Math.random() < 0.11;
  const hitPower = crit ? power * 1.55 : power;
  const kind = res.kind;
  const base = (res.isBody ? 95 : 70) + hitPower * 55;
  const mult = Math.min(5, 1 + (combo - 1) * 0.18);
  let points = Math.round(base * mult * (crit ? 1.35 : 1));
  let bonus = 0;
  if (res.destroyedNow) {
    const info = DESTROY_MSG[kind];
    bonus = info ? info[1] : 500;
    points += bonus;
  }
  score += points;
  updateScoreUI();
  showCombo();

  const dmg = car.getDamage();
  setDamageUI(dmg);

  const sub = res.destroyedNow
    ? (DESTROY_MSG[kind] ? DESTROY_MSG[kind][0] : res.label)
    : `${res.label} · ${Math.round(power * 100)}%`;
  if (!silentFloat) {
    addFloater(res.impact, `+${points.toLocaleString('pt-BR')}`, crit ? 'GOLPE CRÍTICO' : sub, res.destroyedNow || crit);
  }

  if (res.destroyedNow) {
    const info = DESTROY_MSG[kind];
    if (info) showToast(`${info[0]}  +${bonus}`);
    else if (kind === 'body') showToast('LATARIA CONCLUÍDA');
    else showToast(`${res.label.toUpperCase()} DESTRUÍDO  +${bonus}`);
    if (res.special === 'plate') setTimeout(() => showToast('A PLACA FOI JUNTO'), 850);
    audio.crash();
    hitMarker(true);
    shake = Math.min(1, shake + 0.26);
    hitStop = Math.max(hitStop, 0.045);
  } else {
    hitMarker(crit);
  }
  if (crit) {
    fovKick = -3.2;
    shake = Math.min(1, shake + 0.12);
  }
  shake = Math.min(1, shake + 0.13 + power * 0.12 + (res.isBody ? 0.08 : 0));
  hitStop = Math.max(hitStop, crit ? 0.05 : 0.026);
  fovKick = Math.min(fovKick, -1.2 - power * 1.1);
  if (hammer) hammer.kick(0.015 + power * 0.02);
  if (navigator.vibrate && isTouch) navigator.vibrate(res.destroyedNow ? [18, 30, 28] : 14);

  if (!completed && car.isWrecked()) completeGame();
}

/* =====================================================================
   COMPLETION
   ===================================================================== */
function completeGame() {
  if (completed) return;
  completed = true;
  state = 'finished';
  endedAt = performance.now();
  finishTimer = 1.35;
  document.exitPointerLock?.();
  hammer.rig.visible = false;
  ui.combo.classList.remove('on');
  ui.crosshair.style.opacity = '0';
  audio.success();
  shake = Math.min(1, shake + 0.4);
  const focus = car.getFocusPoint();
  const from = camera.position.clone();
  const angle = Math.atan2(from.z - focus.z, from.x - focus.x);
  completeAngle = angle;
  const dist = Math.max(4.7, Math.hypot(from.x - focus.x, from.z - focus.z));
  completeOrbit = {
    focus, radius: dist, height: 2.35, t: 0, dur: 1.7,
    fromPos: from, fromQuat: camera.quaternion.clone(),
  };
}

function showComplete() {
  finishTimer = -1;
  const elapsed = Math.max(0, (endedAt - startAt) / 1000);
  ui.statScore.textContent = score.toLocaleString('pt-BR');
  ui.statHits.textContent = String(hits);
  ui.statTime.textContent = `${Math.floor(elapsed / 60)}:${String(Math.floor(elapsed % 60)).padStart(2, '0')}`;
  ui.statBest.textContent = `x${Math.max(1, bestCombo)}`;
  const ratings = [
    [0, 'AÇOUGUEIRO DE FIM DE SEMANA'],
    [45, 'OPERADOR DE DEMOLIÇÃO'],
    [75, 'ESPECIALISTA EM SUCATA'],
    [110, 'LENDA DO PÁTIO'],
  ];
  let title = ratings[0][1];
  for (const [threshold, name] of ratings) if (hits >= threshold) title = name;
  ui.completeKicker.textContent = 'DESMANCHE CONCLUÍDO';
  ui.completeTitle.textContent = 'PERDA TOTAL';
  ui.completeNote.textContent = `${title}. Ferro retorcido, pintura no chão, vidro por toda parte. Trabalho bem feito.`;
  ui.complete.classList.remove('hidden');
  ui.impactHint.textContent = 'Novo carro no pátio quando quiser';
}

/* =====================================================================
   NEW CAR
   ===================================================================== */
function newCar() {
  if (!car) return;
  completed = false;
  finishTimer = -1;
  completeOrbit = null;
  fx.clear();
  car.dispose();
  car = createCar({ scene, fx, audio, quality });
  hammer.setImpactCallback(doStrike);
  score = 0;
  hits = 0;
  combo = 0;
  bestCombo = 0;
  lastHitAt = -10;
  shake = 0;
  hitStop = 0;
  fovKick = 0;
  damageValue = 0;
  ui.floaters.innerHTML = '';
  ui.combo.classList.remove('on');
  ui.complete.classList.add('hidden');
  ui.hud.classList.remove('hidden');
  ui.crosshair.style.opacity = '1';
  buildPartsList();
  setDamageUI(0);
  updateScoreUI();
  player.pos.copy(PLAY_START);
  player.yaw = PLAY_YAW;
  player.pitch = PLAY_PITCH;
  player.walkPhase = 0;
  state = 'play';
  hammer.rig.visible = true;
  startAt = performance.now();
  endedAt = 0;
  lastAimCheck = 0;
  camera.position.copy(PLAY_START);
  camera.quaternion.setFromEuler(new THREE.Euler(player.pitch, player.yaw, 0, 'YXZ'));
  ui.impactHint.textContent = isTouch ? 'Arraste para olhar · martele à vontade' : 'Clique para martelar';
  if (!isTouch) requestLock();
  showToast('Carro novo posicionado no pátio');
}

// stored play pose
const PLAY_YAW = player.yaw;
const PLAY_PITCH = player.pitch;

/* =====================================================================
   FRAME UPDATE
   ===================================================================== */
const clock = new THREE.Clock();

function updateTransition(dt) {
  if (!transition) return;
  transition.t += dt;
  const k = clamp(transition.t / transition.dur);
  const e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
  camera.position.lerpVectors(transition.fromPos, transition.toPos, e);
  camera.quaternion.slerpQuaternions(transition.fromQuat, transition.toQuat, e);
  if (k >= 1) {
    transition = null;
    finishTransition();
  }
}

function collidesCar(x, z) {
  const dx = x - car.root.position.x;
  const dz = z - car.root.position.z;
  const c = Math.cos(car.root.rotation.y);
  const s = Math.sin(car.root.rotation.y);
  const lx = dx * c - dz * s;
  const lz = dx * s + dz * c;
  return Math.abs(lx) < 2.72 && Math.abs(lz) < 1.3;
}

function updatePlay(rawDt, time) {
  let f = 0;
  let s = 0;
  if (keys.KeyW || keys.ArrowUp) f += 1;
  if (keys.KeyS || keys.ArrowDown) f -= 1;
  if (keys.KeyD || keys.ArrowRight) s += 1;
  if (keys.KeyA || keys.ArrowLeft) s -= 1;
  if (joystick.active) {
    f += -joystick.y;
    s += joystick.x;
  }
  const mag = Math.hypot(f, s);
  if (mag > 1) { f /= mag; s /= mag; }
  const run = keys.ShiftLeft || keys.ShiftRight;
  const speed = (isTouch ? 3.0 : run ? 5.2 : 3.1);
  const moving = Math.min(1, Math.hypot(f, s));

  player.moveAmount = damp(player.moveAmount, moving, 8, rawDt);
  if (moving > 0.02) {
    const fxDir = -Math.sin(player.yaw);
    const fzDir = -Math.cos(player.yaw);
    const rxDir = Math.cos(player.yaw);
    const rzDir = -Math.sin(player.yaw);
    const dx = (fxDir * f + rxDir * s) * speed * rawDt;
    const dz = (fzDir * f + rzDir * s) * speed * rawDt;
    let nx = clamp(player.pos.x + dx, -14, 14);
    let nz = clamp(player.pos.z + dz, -13, 10.5);
    if (!collidesCar(nx, player.pos.z)) player.pos.x = nx;
    if (!collidesCar(player.pos.x, nz)) player.pos.z = nz;
    player.walkPhase += rawDt * (5.5 + speed * 1.6);
  }

  player.bob = Math.sin(player.walkPhase) * 0.018 * player.moveAmount;
  const breath = Math.sin(time * 1.5) * 0.0035;
  camera.position.set(player.pos.x, player.pos.y + player.bob + breath, player.pos.z);
  camera.rotation.set(player.pitch, player.yaw, 0);

  // fov spring
  fovKick = damp(fovKick, 0, 11, rawDt);
  const targetFov = 67 + fovKick;
  if (Math.abs(camera.fov - targetFov) > 0.02) {
    camera.fov = targetFov;
    camera.updateProjectionMatrix();
  }

  // combo expiry
  if (combo >= 2 && performance.now() - lastHitAt > 3600) {
    combo = 0;
    ui.combo.classList.remove('on');
  }

  // crosshair aim
  if (time - lastAimCheck > 0.11) {
    lastAimCheck = time;
    const h = castHit(false);
    crosshairHot = !!h;
    ui.crosshair.classList.toggle('hot', crosshairHot);
  }
}

function updateFinished(dt) {
  if (!completeOrbit) return;
  const o = completeOrbit;
  o.t += dt;
  o.angleUpdate = (o.angleUpdate || 0) + dt * 0.18;
  const a = completeAngle + o.angleUpdate;
  const focus = o.focus;
  const target = new THREE.Vector3(
    focus.x + Math.cos(a) * o.radius,
    focus.y + o.height,
    focus.z + Math.sin(a) * o.radius,
  );
  const k = clamp(o.t / o.dur);
  const e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
  camera.position.lerpVectors(o.fromPos, target, e);
  camera.lookAt(focus.x, focus.y + 0.1, focus.z);
}

function applyShake(rawDt) {
  shake = Math.max(0, shake - rawDt * 1.4);
  if (state !== 'play') return;
  const s = shake * shake;
  if (s < 0.0002) return;
  const t = performance.now() * 0.001;
  camera.position.x += Math.sin(t * 57) * 0.024 * s;
  camera.position.y += Math.sin(t * 71 + 1.3) * 0.02 * s;
  camera.position.z += Math.sin(t * 43 + 2.1) * 0.018 * s;
  camera.rotation.z += Math.sin(t * 39) * 0.026 * s;
  camera.rotation.x += Math.sin(t * 63 + 0.7) * 0.012 * s;
  camera.rotation.y += Math.sin(t * 47 + 2.2) * 0.01 * s;
}

function animate() {
  requestAnimationFrame(animate);
  const rawDt = Math.min(clock.getDelta(), 0.05);
  const time = clock.elapsedTime;
  menuTime += rawDt;

  if (hitStop > 0) hitStop = Math.max(0, hitStop - rawDt);
  const simDt = hitStop > 0 ? rawDt * 0.07 : rawDt;

  if (state === 'menu' || state === 'boot') {
    if (state === 'menu') placeMenuCamera(menuTime);
  } else if (state === 'transition') {
    updateTransition(rawDt);
  } else if (state === 'play') {
    updatePlay(rawDt, time);
  } else if (state === 'finished') {
    updateFinished(rawDt);
    if (finishTimer > 0) {
      finishTimer -= rawDt;
      if (finishTimer <= 0) showComplete();
    }
  }

  applyShake(rawDt);

  if (car) car.update(time, simDt);
  if (!completed && state === 'play' && car && car.isWrecked()) completeGame();
  if (fx) fx.update(time, simDt);
  if (world) world.update(time, simDt);
  if (hammer) hammer.update(time, simDt, player.moveAmount, 0, 0);

  if (gradePass) gradePass.uniforms.uTime.value = time;

  if (composer) composer.render();
  else renderer.render(scene, camera);

  if (!ui.fps.classList.contains('hidden')) {
    const fps = 1 / Math.max(rawDt, 0.0001);
    ui.fps.textContent = `${fps.toFixed(0)} fps · ${quality.software ? 'swiftshader' : 'gpu'}`;
  }
}

/* =====================================================================
   DEBUG HIT HELPERS (used by automated visual checks)
   ===================================================================== */
function debugBodyHit() {
  if (!car) return;
  const mesh = car.bodyMesh;
  const geo = mesh.geometry;
  const count = geo.attributes.position.count;
  const i = Math.floor(Math.random() * count);
  const local = new THREE.Vector3().fromBufferAttribute(geo.attributes.position, i);
  const normal = new THREE.Vector3().fromBufferAttribute(geo.attributes.normal, i);
  mesh.updateWorldMatrix(true, false);
  const point = mesh.localToWorld(local);
  const dir = point.clone().sub(camera.position).normalize();
  const hit = { point, face: { normal }, object: mesh, distance: point.distanceTo(camera.position) };
  const res = car.applyHit(hit, 1.0 + Math.random() * 0.25, dir);
  if (res) registerImpact(res, 1.1);
}

function debugPartHit(part, power = 3.5) {
  if (!car || !part || part.destroyed) return;
  const mesh = part.meshes[0];
  if (!mesh || !mesh.geometry?.attributes?.position) {
    if (part.destroyed) return;
    // detached-but-still-alive parts: force via body point
    return;
  }
  const geo = mesh.geometry;
  const i = Math.floor(Math.random() * Math.min(geo.attributes.position.count, 5000));
  const local = new THREE.Vector3().fromBufferAttribute(geo.attributes.position, i);
  const normal = geo.attributes.normal ? new THREE.Vector3().fromBufferAttribute(geo.attributes.normal, i) : new THREE.Vector3(0, 1, 0);
  mesh.updateWorldMatrix(true, false);
  const point = mesh.localToWorld(local);
  const dir = point.clone().sub(camera.position).normalize();
  const hit = { point, face: { normal }, object: mesh, distance: point.distanceTo(camera.position) };
  const res = car.applyHit(hit, power, dir);
  if (res) registerImpact(res, 1.2);
}

window.addEventListener('load', () => {
  boot().catch((err) => {
    console.error(err);
    const el = document.getElementById('load-text');
    if (el) el.textContent = 'ERRO AO CARREGAR: ' + err.message;
  });
});

