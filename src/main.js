import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { buildWorld } from './world.js';
import { buildForest } from './forest.js';
import { createVehicle } from './vehicle.js';
import { VEHICLE_INFO } from './vehicle-specs.js';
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
   SUCATA ZERO — boot, fleet, driving physics, demolition, UI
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
  targetName: $('#target-name'),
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
  mobileUI: $('#mobile-ui'),
  stick: $('#stick'),
  knob: $('#stick-knob'),
  hitBtn: $('#hit-btn'),
  hitBtnLabel: $('#hit-btn span'),
  fps: $('#fps'),
  enterHint: $('#enter-hint'),
  enterName: $('#enter-name'),
  driveUI: $('#drive-ui'),
  speedVal: $('#speed-val'),
  gearVal: $('#gear-val'),
  exitBtn: $('#exit-btn'),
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
const camera = new THREE.PerspectiveCamera(67, innerWidth / innerHeight, 0.04, 420);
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
let world, forest, fx, hammer, audio;
let vehicles = [];
let primaryVehicle = null;
let focusVehicle = null;
let driving = null;
let state = 'boot'; // boot | menu | transition | play
let score = 0;
let hits = 0;
let combo = 0;
let bestCombo = 0;
let lastHitAt = -10;
let startAt = 0;
let shake = 0;
let hitStop = 0;
let fovKick = 0;
let crosshairHot = false;
let lastAimCheck = 0;
let menuTime = 0;
const categoryEls = new Map();
const touchBrake = { down: false };

const FLEET = [
  { id: 'hatch', x: 0.0, z: 0.0, heading: 2.62 },
  { id: 'suv', x: 7.6, z: 4.6, heading: -2.2 },
  { id: 'pickup', x: -10.6, z: -8.4, heading: 0.7 },
  { id: 'sports', x: 13.4, z: -10.2, heading: -1.1 },
  { id: 'custom', x: 7.9, z: -4.2, heading: 2.2 },
  { id: 'trail', x: -13.2, z: 4.8, heading: -0.5 },
];

const player = {
  pos: new THREE.Vector3(-3.9, 1.66, 3.0),
  yaw: 0,
  pitch: 0,
  walkPhase: 0,
  bob: 0,
  moveAmount: 0,
};
const PLAY_START = player.pos.clone();
const keys = Object.create(null);
const joystick = { active: false, x: 0, y: 0, id: null };
let look = { active: false, id: null, x: 0, y: 0 };

const raycaster = new THREE.Raycaster();
raycaster.far = 5.0;
const centerNDC = new THREE.Vector2(0, 0);

let transition = null;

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

  setLoad(22, 'PAVIMENTANDO O PÁTIO…');
  await nextFrame();
  world = buildWorld(scene, renderer, quality);

  setLoad(38, 'PREPARANDO FAÍSCAS E POEIRA…');
  await nextFrame();
  fx = createFX(scene, camera, renderer, quality);

  setLoad(48, 'PLANTANDO A FLORESTA…');
  await nextFrame();
  forest = buildForest({ scene, fx, audio, quality });
  window.__forest = forest;

  setLoad(70, 'POSICIONANDO A FROTA…');
  await nextFrame();
  buildFleet();

  setLoad(88, 'CALIBRANDO A MARRA…');
  hammer = createHammer(camera, quality);
  hammer.rig.visible = false;
  hammer.setImpactCallback(doStrike);

  setLoad(94, 'AJUSTANDO A LENTE…');
  await nextFrame();
  setFocus(primaryVehicle, true);
  wireUI();
  wireInput();
  setDamageUI(0);

  setLoad(100, 'PRONTO PARA DEMOLIR.');
  await wait(320);
  if (ui.loader) ui.loader.classList.add('hidden');
  ui.start.classList.remove('hidden');
  state = 'menu';
  menuTime = 0;
  aimPlayerAt(primaryVehicle);
  placeMenuCamera(0);
  animate();
}

/* =====================================================================
   FLEET
   ===================================================================== */
function buildFleet() {
  vehicles = FLEET.map((def) => {
    const spec = VEHICLE_INFO.get(def.id);
    const model = createVehicle({ scene, fx, audio, quality, spec });
    const heading = def.heading;
    model.root.position.set(def.x, 0.02, def.z);
    model.root.rotation.y = heading + Math.PI / 2;
    model.spec = spec;
    model.spawn = def;
    model.drive = {
      heading,
      vel: new THREE.Vector3(),
      steer: 0,
      gear: 1,
      cooldown: 0,
      speed: 0,
    };
    for (const mesh of model.hitMeshes) mesh.userData.vehicle = model;
    return model;
  });
  primaryVehicle = vehicles[0];
}

function aimPlayerAt(vehicle) {
  const target = vehicle.getFocusPoint();
  const d = target.clone().sub(PLAY_START);
  player.yaw = Math.atan2(-d.x, -d.z);
  player.pitch = Math.atan2(d.y, Math.hypot(d.x, d.z));
}

/* =====================================================================
   MENU / CAMERA
   ===================================================================== */
function placeMenuCamera(time) {
  if (!primaryVehicle) return;
  const focus = primaryVehicle.getFocusPoint();
  const a = 2.42 + time * 0.028;
  const radius = 7.2;
  camera.position.set(
    focus.x + Math.cos(a) * radius,
    focus.y + 1.65 + Math.sin(time * 0.23) * 0.12,
    focus.z + Math.sin(a) * radius,
  );
  const dir = focus.clone().sub(camera.position).normalize();
  const right = new THREE.Vector3().crossVectors(dir, new THREE.Vector3(0, 1, 0)).normalize();
  const aim = focus.clone().addScaledVector(right, -1.25);
  aim.y += 0.08;
  camera.lookAt(aim);
  camera.fov = 67;
  camera.updateProjectionMatrix();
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
  aimPlayerAt(primaryVehicle);
  const endQuat = new THREE.Quaternion().setFromEuler(new THREE.Euler(player.pitch, player.yaw, 0, 'YXZ'));
  transition = {
    t: 0,
    dur: 1.35,
    fromPos: camera.position.clone(),
    fromQuat: camera.quaternion.clone(),
    toPos: PLAY_START.clone(),
    toQuat: endQuat,
  };
  showToast('E perto de um veículo para dirigir');
  updateSoundUI();
}

function finishTransition() {
  player.pos.copy(PLAY_START);
  camera.position.copy(PLAY_START);
  camera.quaternion.setFromEuler(new THREE.Euler(player.pitch, player.yaw, 0, 'YXZ'));
  state = 'play';
  startAt = performance.now();
  ui.impactHint.textContent = isTouch ? 'Arraste para olhar · use o joystick' : 'Clique para martelar';
  setTimeout(() => { if (state === 'play' && !driving) showToast('Aproxime-se e pressione E para dirigir'); }, 2400);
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
function setFocus(vehicle, rebuild = false) {
  if (!vehicle) return;
  if (vehicle === focusVehicle && !rebuild) return;
  focusVehicle = vehicle;
  if (ui.targetName) ui.targetName.textContent = vehicle.info.short;
  buildPartsList();
  setDamageUI(vehicle.damage);
}

function buildPartsList() {
  categoryEls.clear();
  ui.partsList.innerHTML = '';
  if (!focusVehicle) return;
  for (const c of focusVehicle.getCategories()) {
    const li = document.createElement('li');
    li.innerHTML = `<i></i><span>${c.label}</span>`;
    ui.partsList.appendChild(li);
    categoryEls.set(c.id, li);
  }
}

function setDamageUI(v, vehicle = focusVehicle) {
  if (!vehicle) return;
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
  for (const c of vehicle.getCategories()) {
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
  tree: ['ÁRVORE DERRUBADA', 500],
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
  ui.resetBtn.addEventListener('click', resetCurrentVehicle);
  ui.enterHint.addEventListener('click', () => {
    if (state === 'play') enterVehicle();
  });
  ui.exitBtn.addEventListener('click', () => {
    if (state === 'play' && driving) exitVehicle();
  });
  updateSoundUI();
}

function wireInput() {
  window.addEventListener('resize', onResize);
  document.addEventListener('contextmenu', (e) => e.preventDefault());

  document.addEventListener('keydown', (e) => {
    keys[e.code] = true;
    if (e.code === 'KeyM') toggleMute();
    if (e.code === 'KeyE') {
      e.preventDefault();
      if (state === 'play') {
        if (driving) exitVehicle();
        else enterVehicle();
      }
    }
    if (e.code === 'KeyR' && state === 'play') resetCurrentVehicle();
    if (e.code === 'Space') {
      e.preventDefault();
      if (state === 'play' && !driving) doSwing();
    }
    if (e.code === 'KeyF') ui.fps.classList.toggle('hidden');
  });
  document.addEventListener('keyup', (e) => { keys[e.code] = false; });

  document.addEventListener('mousemove', (e) => {
    if (state !== 'play' || isTouch || driving) return;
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
    if (!driving) doSwing();
  });

  document.addEventListener('pointerlockchange', () => {
    if (document.pointerLockElement !== canvas && state === 'play' && !isTouch) {
      ui.impactHint.textContent = 'Clique para capturar o mouse';
    }
  });

  /* touch look */
  canvas.addEventListener('pointerdown', (e) => {
    if (!isTouch || state !== 'play' || driving) return;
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
    if (state !== 'play') return;
    if (driving) touchBrake.down = true;
    else doSwing();
  });
  const releaseBrake = () => { touchBrake.down = false; };
  ui.hitBtn.addEventListener('pointerup', releaseBrake);
  ui.hitBtn.addEventListener('pointercancel', releaseBrake);
  ui.hitBtn.addEventListener('pointerleave', releaseBrake);

  /* debug API */
  window.__game = {
    get state() { return state; },
    get car() { return focusVehicle; },
    get vehicle() { return driving; },
    get vehicles() { return vehicles; },
    get forest() { return forest; },
    get score() { return score; },
    get damage() { return focusVehicle ? focusVehicle.damage : 0; },
    get driving() { return !!driving; },
    start: startGame,
    enter: enterVehicle,
    exit: exitVehicle,
    reset: resetCurrentVehicle,
    player,
    teleport(x, z, yaw = 0, pitch = 0) {
      player.pos.set(x, 1.66, z);
      player.yaw = yaw;
      player.pitch = pitch;
      camera.position.copy(player.pos);
      camera.rotation.set(pitch, yaw, 0);
    },
    swing: () => { if (state === 'play' && !driving) doSwing(); },
    drive(id) {
      const v = vehicles.find((x) => x.spec.id === id);
      if (!v || state !== 'play') return false;
      driving = v;
      setFocus(v);
      v.root.position.set(v.root.position.x, 0.02, v.root.position.z);
      enterDriveUI(v);
      return true;
    },
    smashBody(n = 8) {
      if (!focusVehicle) return;
      for (let i = 0; i < n; i++) debugBodyHit();
    },
    smashGlass() {
      if (!focusVehicle) return;
      const p = focusVehicle.parts.find((x) => x.kind === 'glass' && !x.pane?.broken);
      if (p) debugPartHit(p, 3.5);
    },
    smashAll() {
      if (!focusVehicle) return;
      for (const p of focusVehicle.parts) if (!p.destroyed) debugPartHit(p, 5);
    },
    fellTree() {
      if (!forest) return;
      const t = forest.trees.find((x) => !x.falling);
      if (t) {
        const res = forest.impactTree(t, new THREE.Vector3(t.x, 3, t.z), new THREE.Vector3(1, 0, 0), 9);
        if (res) registerImpact(res, 3, false, null);
      }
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
function rayTargets() {
  const list = [];
  for (const v of vehicles) {
    for (const mesh of v.hitMeshes) if (mesh.visible) list.push(mesh);
  }
  if (forest) for (const mesh of forest.hitMeshes) list.push(mesh);
  return list;
}

function castHit(assist = true) {
  camera.updateMatrixWorld(true);
  raycaster.far = 5.0;
  raycaster.setFromCamera(centerNDC, camera);
  const targets = rayTargets();
  let hits = raycaster.intersectObjects(targets, false);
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
    const h = raycaster.intersectObjects(targets, false);
    if (h.length && (!best || h[0].distance < best.distance)) best = h[0];
  }
  return best;
}

function doSwing() {
  if (state !== 'play' || !hammer || !hammer.rig.visible || hammer.swinging) return;
  if (hammer.trigger()) audio.swing();
}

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
  if (hit.object.userData.isForest) {
    const res = forest.applyInstancedHit(hit, power * 1.65, dir);
    if (res) registerImpact(res, power, false, null);
    return;
  }
  const vehicle = hit.object.userData.vehicle;
  if (!vehicle) return;
  const res = vehicle.applyHit(hit, power, dir);
  if (!res) return;
  registerImpact(res, power, false, vehicle);
}

function registerImpact(res, power, silentFloat = false, vehicle = null) {
  if (!res) return;
  if (vehicle) setFocus(vehicle);
  const now = performance.now();
  if (now - lastHitAt < 2600) combo += 1;
  else combo = 1;
  bestCombo = Math.max(bestCombo, combo);
  lastHitAt = now;
  hits += 1;

  const crit = Math.random() < 0.11;
  const hitPower = crit ? power * 1.55 : power;
  const kind = res.kind;
  const base = (res.isBody ? 95 : kind === 'tree' ? 120 : 70) + hitPower * 55;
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

  if (vehicle) setDamageUI(vehicle.damage, vehicle);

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
    if (kind !== 'tree') audio.crash();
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
}

/* =====================================================================
   VEHICLE INTERACTION
   ===================================================================== */
function vehicleLocalPoint(v, x, z) {
  const dx = x - v.root.position.x;
  const dz = z - v.root.position.z;
  const c = Math.cos(v.root.rotation.y);
  const s = Math.sin(v.root.rotation.y);
  return { x: dx * c - dz * s, z: dx * s + dz * c };
}

function nearestVehiclePoint(v, x, z) {
  const p = vehicleLocalPoint(v, x, z);
  const hx = v.info.length * 0.5;
  const hz = v.info.width * 0.5;
  const cx = clamp(p.x, -hx, hx);
  const cz = clamp(p.z, -hz, hz);
  return Math.hypot(p.x - cx, p.z - cz);
}

function findNearestVehicle(maxDist = 5) {
  let best = null;
  let bestD = maxDist;
  for (const v of vehicles) {
    if (v === driving) continue;
    const d = nearestVehiclePoint(v, player.pos.x, player.pos.z);
    if (d < bestD) { bestD = d; best = v; }
  }
  return best ? { vehicle: best, distance: bestD } : null;
}

function enterVehicle() {
  if (state !== 'play' || driving) return;
  const near = findNearestVehicle(3.6);
  if (!near) {
    showToast('Chegue mais perto de um veículo');
    return;
  }
  const v = near.vehicle;
  driving = v;
  v.drive.steer = 0;
  setFocus(v);
  hammer.rig.visible = false;
  ui.crosshair.style.opacity = '0';
  ui.enterHint.classList.add('hidden');
  enterDriveUI(v);
  audio.ui();
  showToast(`${v.info.short} · ACELERE E BATA`, 1800);
}

function enterDriveUI(v) {
  ui.driveUI.classList.remove('hidden');
  ui.hitBtnLabel.textContent = 'FREIO';
  ui.impactHint.textContent = 'WASD dirige · ESPAÇO freio de mão · E sai';
  audio.engineStart();
  const f = forwardOf(v.drive.heading);
  const desired = new THREE.Vector3(
    v.root.position.x - f.x * 7,
    2.9,
    v.root.position.z - f.z * 7,
  );
  camera.position.copy(desired);
  camera.fov = 70;
  camera.updateProjectionMatrix();
  camera.lookAt(v.root.position.x + f.x * 3, 1, v.root.position.z + f.z * 3);
}

function exitVehicle() {
  if (!driving) return;
  const v = driving;
  const h = v.drive.heading;
  const right = new THREE.Vector3(Math.cos(h), 0, -Math.sin(h));
  const cand = [
    [right.x * 2.2, right.z * 2.2],
    [-right.x * 2.2, -right.z * 2.2],
    [-Math.sin(h) * 2.8, -Math.cos(h) * 2.8],
  ];
  let px = v.root.position.x + cand[0][0];
  let pz = v.root.position.z + cand[0][1];
  for (const [ox, oz] of cand) {
    const tx = v.root.position.x + ox;
    const tz = v.root.position.z + oz;
    if (!blockedForPlayer(tx, tz)) { px = tx; pz = tz; break; }
  }
  v.drive.vel.set(0, 0, 0);
  driving = null;
  player.pos.set(px, 1.66, pz);
  player.yaw = h + Math.PI;
  player.pitch = -0.02;
  camera.position.copy(player.pos);
  camera.rotation.set(player.pitch, player.yaw, 0);
  camera.fov = 67;
  camera.updateProjectionMatrix();
  hammer.rig.visible = true;
  ui.crosshair.style.opacity = '1';
  ui.driveUI.classList.add('hidden');
  ui.hitBtnLabel.textContent = 'MARTELAR';
  ui.impactHint.textContent = isTouch ? 'Arraste para olhar · martele' : 'Clique para martelar';
  if (!isTouch) requestLock();
  audio.ui();
}

function resetCurrentVehicle() {
  const v = driving || findNearestVehicle(6)?.vehicle || focusVehicle;
  if (!v) return;
  const s = v.spawn;
  v.drive.heading = s.heading;
  v.drive.vel.set(0, 0, 0);
  v.drive.steer = 0;
  v.root.position.set(s.x, 0.02, s.z);
  v.root.rotation.y = s.heading + Math.PI / 2;
  v.root.rotation.x = 0;
  v.root.rotation.z = 0;
  setFocus(v);
  if (driving === v) enterDriveUI(v);
  showToast(`${v.info.short} rebocado para o pátio`);
  audio.ui();
}

function forwardOf(heading) {
  return new THREE.Vector3(Math.sin(heading), 0, Math.cos(heading));
}
function rightOf(heading) {
  return new THREE.Vector3(Math.cos(heading), 0, -Math.sin(heading));
}

/* =====================================================================
   DRIVING PHYSICS
   ===================================================================== */
function updateDrive(dt, time) {
  const v = driving;
  if (!v) return;
  const d = v.drive;
  const phys = v.physics;
  d.cooldown = Math.max(0, d.cooldown - dt);

  let throttle = 0;
  let steerInput = 0;
  if (keys.KeyW || keys.ArrowUp) throttle += 1;
  if (keys.KeyS || keys.ArrowDown) throttle -= 1;
  if (keys.KeyA || keys.ArrowLeft) steerInput -= 1;
  if (keys.KeyD || keys.ArrowRight) steerInput += 1;
  if (joystick.active) {
    throttle += -joystick.y;
    steerInput += joystick.x;
  }
  throttle = clamp(throttle, -1, 1);
  steerInput = clamp(steerInput, -1, 1);
  const brake = !!keys.Space || touchBrake.down;

  let forward = forwardOf(d.heading);
  let right = rightOf(d.heading);
  let vF = d.vel.dot(forward);
  let vL = d.vel.dot(right);
  const maxSpeed = phys.maxSpeed;
  const absRatio = clamp(Math.abs(vF) / maxSpeed, 0, 1.2);

  const steerMax = phys.steer * (0.42 + 0.58 / (1 + absRatio * 1.7));
  d.steer = damp(d.steer, steerInput * steerMax, 8, dt);

  let longAccel = 0;
  if (throttle > 0) {
    if (vF < -0.4) longAccel = phys.brake * throttle;
    else longAccel = phys.accel * throttle * (1 - 0.58 * clamp(vF / maxSpeed, 0, 1));
  } else if (throttle < 0) {
    if (vF > 0.4) longAccel = -phys.brake * (-throttle);
    else longAccel = phys.accel * 0.42 * throttle;
  }
  if (brake) {
    longAccel -= Math.sign(vF) * (phys.brake * 0.72 + 2.5);
    vL *= Math.exp(-2.2 * dt);
  }
  // rolling resistance and aero drag
  longAccel -= Math.sign(vF) * (0.32 + 0.0075 * vF * vF);
  vF += longAccel * dt;
  if (Math.abs(vF) < 0.025) vF = 0;
  vF = clamp(vF, -maxSpeed * 0.38, maxSpeed);

  const grip = brake ? 2.0 : phys.grip;
  vL *= Math.exp(-grip * dt);
  if (Math.abs(vL) < 0.012) vL = 0;

  const yawRate = (vF / phys.wheelBase) * Math.tan(d.steer);
  d.heading += yawRate * dt;
  d.speed = vF;

  forward = forwardOf(d.heading);
  right = rightOf(d.heading);
  d.vel.copy(forward).multiplyScalar(vF).addScaledVector(right, vL);

  v.root.position.x += d.vel.x * dt;
  v.root.position.z += d.vel.z * dt;
  v.root.rotation.y = d.heading + Math.PI / 2;

  v.motion.roll = damp(v.motion.roll, clamp(-longAccel * 0.0032, -0.05, 0.05), 5, dt);
  v.motion.pitch = damp(v.motion.pitch, clamp(vF * yawRate * 0.010, -0.08, 0.08), 5, dt);
  v.motion.heave = Math.sin(time * 17 + v.spec.seed) * 0.0025 * absRatio;
  v.setDriveVisuals(d.steer * 0.9, (vF * dt) / phys.wheelRadius);
  audio.engineUpdate(Math.abs(vF) / maxSpeed, throttle);

  collideDrivingVehicle(v, dt);

  // chase camera
  const camF = forwardOf(d.heading);
  const dist = 5.8 + v.info.length * 0.5 + absRatio * 1.5;
  const height = 2.35 + v.info.height * 0.32 + absRatio * 0.35;
  const desiredX = v.root.position.x - camF.x * dist;
  const desiredZ = v.root.position.z - camF.z * dist;
  camera.position.x = damp(camera.position.x, desiredX, 5.2, dt);
  camera.position.y = damp(camera.position.y, height, 4.2, dt);
  camera.position.z = damp(camera.position.z, desiredZ, 5.2, dt);
  const look = new THREE.Vector3(
    v.root.position.x + camF.x * (2.2 + absRatio * 3),
    0.95 + v.info.height * 0.15,
    v.root.position.z + camF.z * (2.2 + absRatio * 3),
  );
  camera.lookAt(look);

  const targetFov = 68 + absRatio * 10 + fovKick;
  camera.fov = damp(camera.fov, targetFov, 6, dt);
  camera.updateProjectionMatrix();

  ui.speedVal.textContent = String(Math.round(Math.abs(vF) * 3.6));
  const gear = vF < -0.4 ? 'R' : vF < 0.5 ? 'N' : String(Math.min(6, 1 + Math.floor(absRatio * 6)));
  ui.gearVal.textContent = gear;
  ui.enterHint.classList.add('hidden');
  ui.crosshair.style.opacity = '0';
  setFocus(v);

  if (combo >= 2 && performance.now() - lastHitAt > 3600) {
    combo = 0;
    ui.combo.classList.remove('on');
  }
}

function vehicleSamples(v) {
  const bot = v.root.rotation.y;
  const c = Math.cos(bot);
  const s = Math.sin(bot);
  const L = v.info.length;
  const offsets = v.info.kind === 'motorcycle'
    ? [-L * 0.36, 0, L * 0.36]
    : [-L * 0.34, 0, L * 0.33];
  const r = v.info.width * 0.58;
  return offsets.map((o) => ({
    x: v.root.position.x + o * c,
    z: v.root.position.z - o * s,
    r,
  }));
}

function collideDrivingVehicle(v, dt) {
  const d = v.drive;

  /* map boundary */
  const r = Math.hypot(v.root.position.x, v.root.position.z);
  const BOUND = 114;
  if (r > BOUND) {
    const nx = -v.root.position.x / r;
    const nz = -v.root.position.z / r;
    v.root.position.x += nx * (r - BOUND);
    v.root.position.z += nz * (r - BOUND);
    const vn = d.vel.x * nx + d.vel.z * nz;
    if (vn < 0) {
      d.vel.x -= nx * vn * 1.4;
      d.vel.z -= nz * vn * 1.4;
      d.vel.multiplyScalar(0.5);
      const speed = Math.abs(vn);
      if (speed > 4) {
        crashVehicle(v, null, speed, new THREE.Vector3(v.root.position.x, 0.9, v.root.position.z), d.vel);
        shake = Math.min(1, shake + clamp(speed * 0.02, 0.1, 0.7));
      }
    }
  }

  /* trees */
  const speed = d.vel.length();
  if (speed > 0.4) {
    const dir = d.vel.clone().normalize();
    const samples = vehicleSamples(v);
    const colliders = forest.colliders();
    for (const tree of colliders) {
      const dxc = tree.x - v.root.position.x;
      const dzc = tree.z - v.root.position.z;
      if (dxc * dxc + dzc * dzc > 100) continue;
      let hitSample = null;
      let nx = 0;
      let nz = 0;
      let overlap = 0;
      for (const s of samples) {
        const dx = s.x - tree.x;
        const dz = s.z - tree.z;
        const dist = Math.hypot(dx, dz);
        const rr = s.r + tree.radius + 0.12;
        if (dist < rr) {
          hitSample = s;
          nx = dist > 0.001 ? dx / dist : 1;
          nz = dist > 0.001 ? dz / dist : 0;
          overlap = rr - dist;
          break;
        }
      }
      if (!hitSample) continue;
      const now = performance.now();
      if (tree.lastHit && now - tree.lastHit < 260) continue;
      tree.lastHit = now;
      v.root.position.x += nx * overlap;
      v.root.position.z += nz * overlap;
      const vn = d.vel.x * nx + d.vel.z * nz;
      if (vn < 0) {
        d.vel.x -= nx * vn * 1.35;
        d.vel.z -= nz * vn * 1.35;
        d.vel.multiplyScalar(0.55);
      }
      const point = new THREE.Vector3(
        tree.x + nx * tree.radius * 0.65,
        1.0 + Math.random() * 0.6,
        tree.z + nz * tree.radius * 0.65,
      );
      if (speed > 1.3) {
        const treePower = clamp(speed * 0.62, 0.8, 5.5);
        const treeRes = forest.impactTree(tree, point, dir, treePower);
        if (treeRes) {
          registerImpact(treeRes, treePower, true, null);
          if (!treeRes.destroyedNow) {
            addFloater(point, `+${Math.round(speed * 6)}`, 'IMPACTO NA ÁRVORE');
            score += Math.round(speed * 6);
            updateScoreUI();
          }
        }
        crashVehicle(v, tree, speed, point, dir);
        shake = Math.min(1, shake + clamp(speed * 0.025, 0.15, 0.85));
        fovKick = Math.min(fovKick, -2.4);
        hitStop = Math.max(hitStop, 0.03);
        if (speed > 8) audio.crash();
      }
      break;
    }
  }

  /* other vehicles */
  for (const other of vehicles) {
    if (other === v) continue;
    const dxc = other.root.position.x - v.root.position.x;
    const dzc = other.root.position.z - v.root.position.z;
    if (dxc * dxc + dzc * dzc > 90) continue;
    const hit = vehiclePairHit(v, other);
    if (!hit) continue;
    resolvePair(v, other, hit);
  }
}

function vehiclePairHit(a, b) {
  const sa = vehicleSamples(a);
  const sb = vehicleSamples(b);
  let best = null;
  for (const p of sa) {
    for (const q of sb) {
      const dx = q.x - p.x;
      const dz = q.z - p.z;
      const dist = Math.hypot(dx, dz);
      const rr = p.r + q.r;
      if (dist < rr) {
        const depth = rr - dist;
        if (!best || depth > best.depth) {
          best = {
            depth,
            nx: dist > 0.001 ? dx / dist : 1,
            nz: dist > 0.001 ? dz / dist : 0,
            ax: p.x, az: p.z, bx: q.x, bz: q.z,
          };
        }
      }
    }
  }
  return best;
}

function resolvePair(a, b, hit) {
  const now = performance.now();
  const push = (hit.depth + 0.02) * 0.5;
  a.root.position.x -= hit.nx * push;
  a.root.position.z -= hit.nz * push;
  b.root.position.x += hit.nx * push;
  b.root.position.z += hit.nz * push;

  const rel = new THREE.Vector3(
    b.drive.vel.x - a.drive.vel.x, 0, b.drive.vel.z - a.drive.vel.z,
  );
  const closing = rel.x * hit.nx + rel.z * hit.nz;
  let speed = 0;
  if (closing < 0) {
    speed = -closing;
    const impulse = speed * 0.72;
    a.drive.vel.x -= hit.nx * impulse * 0.55;
    a.drive.vel.z -= hit.nz * impulse * 0.55;
    b.drive.vel.x += hit.nx * impulse * 0.55;
    b.drive.vel.z += hit.nz * impulse * 0.55;
    a.drive.vel.multiplyScalar(0.72);
    b.drive.vel.multiplyScalar(0.72);
  }
  if (speed < 1.6) return;
  const point = new THREE.Vector3((hit.ax + hit.bx) / 2, 0.85, (hit.az + hit.bz) / 2);
  const dirA = a.drive.vel.clone().normalize();
  const dirB = b.drive.vel.clone().normalize();

  const canA = now - (a.drive.lastCrash || 0) > 320;
  const canB = now - (b.drive.lastCrash || 0) > 320;
  if (canA && a === driving) {
    a.drive.lastCrash = now;
    crashVehicle(a, b, speed, point, dirA);
  }
  if (canB && b === driving) {
    b.drive.lastCrash = now;
    crashVehicle(b, a, speed, point, dirB);
  } else if (canA && b === driving) {
    // the player's car always takes the hit even when it is the projectile
    b.drive.lastCrash = now;
    crashVehicle(b, a, speed, point, dirB);
  }

  if (speed > 4) {
    shake = Math.min(1, shake + clamp(speed * 0.03, 0.18, 0.9));
    audio.crash();
    hitStop = Math.max(hitStop, 0.035);
  }
  const points = Math.round(speed * 15);
  score += points;
  updateScoreUI();
  addFloater(point, `+${points.toLocaleString('pt-BR')}`, 'COLISÃO', speed > 12);
}

function crashVehicle(v, other, impactSpeed, point, dir) {
  if (v.drive.cooldown > 0) return;
  v.drive.cooldown = 0.36;
  const power = clamp(impactSpeed * 0.155, 0.55, 3.6);
  const d = dir.clone();
  if (d.lengthSq() < 0.01) d.copy(forwardOf(v.drive.heading));
  d.normalize();
  const res = v.applyCrash(power, point, d);
  if (!res) return;
  registerImpact(res.isBodyRes, power, true, v);
  for (const r of res.results) {
    if (r !== res.isBodyRes && r.destroyedNow) registerImpact(r, power, true, v);
  }
  setDamageUI(v.damage, v);
  const kmh = Math.round(impactSpeed * 3.6);
  addFloater(point, `+${Math.round(impactSpeed * 10).toLocaleString('pt-BR')}`, `BATIDA · ${kmh} KM/H`, impactSpeed > 10);
  score += Math.round(impactSpeed * 10);
  updateScoreUI();
  hitMarker(impactSpeed > 8);
  hitStop = Math.max(hitStop, 0.02 + clamp(impactSpeed * 0.003, 0, 0.05));
  fovKick = Math.min(fovKick, -1.5 - clamp(impactSpeed * 0.12, 0, 3));
  if (impactSpeed > 7) audio.crash();
}

/* free-sliding vehicles that were rammed while parked */
function updateFreeVehicles(dt) {
  for (const v of vehicles) {
    if (v === driving) continue;
    const vel = v.drive.vel;
    if (vel.lengthSq() < 0.005) { vel.set(0, 0, 0); continue; }
    v.root.position.x += vel.x * dt;
    v.root.position.z += vel.z * dt;
    vel.multiplyScalar(Math.exp(-1.55 * dt));
    v.root.rotation.y += vel.length() * 0.006 * dt * (Math.random() > 0.5 ? 1 : -1);
  }
}

/* =====================================================================
   WALKING
   ===================================================================== */
function blockedForPlayer(x, z) {
  if (x * x + z * z > 110 * 110) return true;
  for (const v of vehicles) {
    if (nearestVehiclePoint(v, x, z) < 0.38) return true;
  }
  for (const tree of forest.colliders()) {
    const dx = x - tree.x;
    const dz = z - tree.z;
    const rr = tree.radius + 0.3;
    if (dx * dx + dz * dz < rr * rr) return true;
  }
  return false;
}

function updatePlayer(rawDt, time) {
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
  const speed = (isTouch ? 3.0 : run ? 5.4 : 3.2);
  const moving = Math.min(1, Math.hypot(f, s));

  player.moveAmount = damp(player.moveAmount, moving, 8, rawDt);
  if (moving > 0.02) {
    const fxDir = -Math.sin(player.yaw);
    const fzDir = -Math.cos(player.yaw);
    const rxDir = Math.cos(player.yaw);
    const rzDir = -Math.sin(player.yaw);
    const dx = (fxDir * f + rxDir * s) * speed * rawDt;
    const dz = (fzDir * f + rzDir * s) * speed * rawDt;
    let nx = player.pos.x + dx;
    let nz = player.pos.z + dz;
    const len = Math.hypot(nx, nz);
    if (len > 110) { nx = (nx / len) * 110; nz = (nz / len) * 110; }
    if (!blockedForPlayer(nx, player.pos.z)) player.pos.x = nx;
    if (!blockedForPlayer(player.pos.x, nz)) player.pos.z = nz;
    player.walkPhase += rawDt * (5.5 + speed * 1.6);
  }

  player.bob = Math.sin(player.walkPhase) * 0.018 * player.moveAmount;
  const breath = Math.sin(time * 1.5) * 0.0035;
  camera.position.set(player.pos.x, player.pos.y + player.bob + breath, player.pos.z);
  camera.rotation.set(player.pitch, player.yaw, 0);

  fovKick = damp(fovKick, 0, 11, rawDt);
  const targetFov = 67 + fovKick;
  if (Math.abs(camera.fov - targetFov) > 0.02) {
    camera.fov = targetFov;
    camera.updateProjectionMatrix();
  }

  if (combo >= 2 && performance.now() - lastHitAt > 3600) {
    combo = 0;
    ui.combo.classList.remove('on');
  }

  if (time - lastAimCheck > 0.11) {
    lastAimCheck = time;
    const h = castHit(false);
    crosshairHot = !!h;
    ui.crosshair.classList.toggle('hot', crosshairHot);
  }

  const near = findNearestVehicle(5.2);
  const show = !!near && near.distance < 4.0;
  ui.enterHint.classList.toggle('hidden', !show);
  if (show) ui.enterName.textContent = near.vehicle.info.short;
}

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
  const rawDt = Math.min(clock.getDelta(), 0.1);
  const time = clock.elapsedTime;
  menuTime += rawDt;

  if (hitStop > 0) hitStop = Math.max(0, hitStop - rawDt);
  const simDt = hitStop > 0 ? rawDt * 0.07 : rawDt;

  if (state === 'menu' || state === 'boot') {
    if (state === 'menu') placeMenuCamera(menuTime);
  } else if (state === 'transition') {
    updateTransition(rawDt);
  } else if (state === 'play') {
    if (driving) updateDrive(rawDt, time);
    else updatePlayer(rawDt, time);
  }

  if (state === 'play') applyShake(rawDt);

  for (const v of vehicles) v.update(time, simDt);
  updateFreeVehicles(simDt);
  if (forest) forest.update(time, simDt);

  if (world) {
    world.update(time, simDt);
    const focus = driving ? driving.root.position : player.pos;
    world.setSunFocus(focus.x, focus.z);
  }
  if (fx) fx.update(time, simDt);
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
   DEBUG HIT HELPERS
   ===================================================================== */
function debugBodyHit() {
  if (!focusVehicle) return;
  const mesh = focusVehicle.bodyMesh;
  const geo = mesh.geometry;
  const count = geo.attributes.position.count;
  const i = Math.floor(Math.random() * count);
  const local = new THREE.Vector3().fromBufferAttribute(geo.attributes.position, i);
  const normal = new THREE.Vector3().fromBufferAttribute(geo.attributes.normal, i);
  mesh.updateWorldMatrix(true, false);
  const point = mesh.localToWorld(local);
  const dir = point.clone().sub(camera.position).normalize();
  const hit = { point, face: { normal }, object: mesh, distance: point.distanceTo(camera.position) };
  const res = focusVehicle.applyHit(hit, 1.0 + Math.random() * 0.25, dir);
  if (res) registerImpact(res, 1.1, false, focusVehicle);
}

function debugPartHit(part, power = 3.5) {
  if (!focusVehicle || !part || part.destroyed) return;
  const mesh = part.meshes[0];
  if (!mesh || !mesh.geometry?.attributes?.position) return;
  const geo = mesh.geometry;
  const i = Math.floor(Math.random() * Math.min(geo.attributes.position.count, 5000));
  const local = new THREE.Vector3().fromBufferAttribute(geo.attributes.position, i);
  const normal = geo.attributes.normal ? new THREE.Vector3().fromBufferAttribute(geo.attributes.normal, i) : new THREE.Vector3(0, 1, 0);
  mesh.updateWorldMatrix(true, false);
  const point = mesh.localToWorld(local);
  const dir = point.clone().sub(camera.position).normalize();
  const hit = { point, face: { normal }, object: mesh, distance: point.distanceTo(camera.position) };
  const res = focusVehicle.applyHit(hit, power, dir);
  if (res) registerImpact(res, 1.2, false, focusVehicle);
}

window.addEventListener('load', () => {
  boot().catch((err) => {
    console.error(err);
    const el = document.getElementById('load-text');
    if (el) el.textContent = 'ERRO AO CARREGAR: ' + err.message;
  });
});
