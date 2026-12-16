import * as THREE from '../vendor/three.module.min.js';
import { Sky } from './sky.js';
import { World, CITY, TOWN, WATER_LEVEL } from './world.js';
import { PostFX } from './post.js';
import { Car, CarPhysics, SimpleCar, CAR_SPECS } from './vehicles.js';
import { Character, PlayerController, CameraRig } from './player.js';
import { Traffic } from './traffic.js';
import { HUD } from './hud.js';
import { AudioEngine } from './audio.js';
import { clamp, damp, lerp, formatMoney } from './util.js';

const CAR_NAMES = {
  sports: ['AURORA GT', 'ESPORTIVO'],
  super: ['AURORA XR', 'SUPERESPORTIVO'],
  sedan: ['VEGA 300', 'SEDÃ'],
  suv: ['NOVA TITAN', 'SUV'],
  pickup: ['TITAN RANCH', 'PICAPE'],
  police: ['AURORA P-4', 'VIATURA'],
};

const $ = (id) => document.getElementById(id);
const nextFrame = () => new Promise((r) => requestAnimationFrame(r));

let renderer, scene, camera, sky, world, post, hud, traffic, audio;
let character, player, cameraRig;
let cars = [];
let currentCar = null;
let missionBeacon = null;
let started = false;
let paused = false;
let playing = false;
let photoMode = false;
let freeCam = false;
let autoHeadlights = true;
let shadowsEnabled = true;
let timeOfDay = 16.9;
let dayIndex = 4;
let money = 1250;
let health = 100;
let armor = 0;
let wanted = 0;
let cameraMode = 'foot';
let missionIndex = 0;
let mission = null;
let missionCooldown = 0;
let cpIndex = 0;
let gameTime = 0;
let lastDistrict = 0;
let district = 'AURORA CITY — CENTRO';
let lastFrame = performance.now();
let quality;
let frameCount = 0;
let fpsAccum = 0;
let fpsValue = 0;
let introTime = 0;

const keys = new Set();
const pointer = { locked: false, dragging: false, lastX: 0, lastY: 0 };

const MISSIONS = [
  {
    name: 'Bem-vindo a Aurora',
    objective: 'Pegue o AURORA GT e dirija até a Aurora Spire.',
    target: { x: CITY.x + 255, z: CITY.z - 45 },
    radius: 28,
    reward: 500,
    time: null,
  },
  {
    name: 'Entrega Expressa',
    objective: 'Leve a encomenda até Vale Sereno. Siga pela rodovia.',
    target: { x: TOWN.x, z: TOWN.z },
    radius: 32,
    reward: 2500,
    time: 260,
  },
  {
    name: 'Ar Frio',
    objective: 'Suba a serra até o mirante dos Picos Nevados.',
    target: { x: -5660, z: -5460 },
    radius: 40,
    reward: 5000,
    time: 330,
  },
  {
    name: 'Águas Paradas',
    objective: 'Chegue ao Pântano do Sul antes que a noite caia.',
    target: { x: 5220, z: 4920 },
    radius: 42,
    reward: 3500,
    time: 300,
  },
  {
    name: 'Circuito Aurora',
    objective: 'Passe pelos 3 checkpoints do anel viário.',
    checkpoints: [
      { x: CITY.x + 1140, z: CITY.z },
      { x: CITY.x - 570, z: CITY.z + 987 },
      { x: CITY.x - 570, z: CITY.z - 987 },
    ],
    radius: 34,
    reward: 4000,
    time: 230,
  },
];

function detectQuality() {
  const gl = renderer.getContext();
  const ext = gl.getExtension('WEBGL_debug_renderer_info');
  const rendererName = ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : '';
  const lowEnd = /swiftshader|llvmpipe|software|basic render/i.test(String(rendererName));
  const mobile = /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent) || window.innerWidth < 820;
  const preset = lowEnd
    ? {
        name: 'low', label: 'BAIXA', pixelRatio: 0.75, shadowSize: 512, treeShadows: false,
        trafficCars: 6, pedestrians: 12, lampCount: 180, lampLights: 2, post: false, lowEnd: true, shadows: false,
      }
    : mobile
    ? {
        name: 'medium', label: 'MÉDIA', pixelRatio: Math.min(window.devicePixelRatio || 1, 1.5), shadowSize: 1536, treeShadows: false,
        trafficCars: 12, pedestrians: 34, lampCount: 420, lampLights: 5, post: true, lowEnd: false, shadows: true,
      }
    : {
        name: 'high', label: 'ALTA', pixelRatio: Math.min(window.devicePixelRatio || 1, 2), shadowSize: 2048, treeShadows: true,
        trafficCars: 18, pedestrians: 48, lampCount: 620, lampLights: 6, post: true, lowEnd: false, shadows: true,
      };
  return { ...preset, rendererName };
}

async function init() {
  hud = null;
  const canvas = $('game');
  renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: false,
    powerPreference: 'high-performance',
    stencil: false,
    alpha: false,
    preserveDrawingBuffer: true,
  });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
  renderer.toneMapping = THREE.NoToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.autoClear = true;
  quality = detectQuality();
  renderer.shadowMap.enabled = quality.shadows !== false;
  renderer.setPixelRatio(quality.pixelRatio);

  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(62, window.innerWidth / window.innerHeight, 0.1, 22000);
  camera.position.set(CITY.x + 1500, 250, CITY.z + 500);
  cameraRig = new CameraRig(camera);

  const load = (pct, text, sub) => {
    if (hud) hud.showLoading(pct, text, sub);
    else {
      const bar = $('load-bar');
      if (bar) bar.style.width = `${pct}%`;
      if (text && $('load-text')) $('load-text').textContent = text;
      if (sub && $('load-sub')) $('load-sub').textContent = sub;
    }
  };

  load(6, 'INICIANDO MOTOR GRÁFICO', 'WebGL2 · HDR · reflexos · iluminação dinâmica');
  await nextFrame();

  sky = new Sky(scene);
  sky.setQuality(quality);
  sky.sun.castShadow = quality.shadows !== false;
  scene.environmentIntensity = 0.85;
  load(14, 'GERANDO TERRENO', '27.400 m × 27.400 m · 750 km²');
  await nextFrame();

  world = new World(scene, renderer, quality);
  load(48, 'CONSTRUINDO CIDADES', 'Aurora City · Vale Sereno · rodovias');
  await nextFrame();

  traffic = new Traffic(scene, world, quality);
  load(62, 'POSICIONANDO NPCs', 'trânsito, pedestres e vida urbana');
  await nextFrame();

  hud = new HUD(world, traffic);
  hud.touchMode = 'ontouchstart' in window || window.innerWidth < 900;
  hud.setMoney(money);
  hud.setHealth(health);
  hud.setArmor(armor);
  hud.setWanted(wanted);
  load(72, 'CARREGANDO VEÍCULOS', 'pintura metalizada · interiores · faróis');
  await nextFrame();

  post = new PostFX(renderer, quality);

  // Player + cars
  character = new Character();
  scene.add(character.group);
  player = new PlayerController(world, character, { x: 3209, z: -1429, heading: 0 });
  player.char.group.position.copy(player.pos);

  const carDefs = [
    { x: 3204, z: -1429, ry: 0, kind: 'sports', color: 0xb21b1b, player: true },
    { x: 3370, z: -1452, ry: Math.PI / 2, kind: 'suv', color: 0x14161a },
    { x: 3200, z: -1610, ry: 0, kind: 'sedan', color: 0xe9e7e2 },
    { x: 3186, z: -1260, ry: Math.PI, kind: 'super', color: 0x1c3f74 },
  ];
  for (const d of carDefs) {
    const car = new Car(d.kind, d.color, { isPlayer: !!d.player, headlights: false });
    car.group.position.set(d.x, world.height(d.x, d.z) + 0.02, d.z);
    car.group.rotation.y = d.ry;
    car.group.updateMatrixWorld();
    scene.add(car.group);
    const phys = new CarPhysics(car, world);
    phys.reset(d.x, d.z, d.ry);
    cars.push({ car, phys, def: d });
  }
  // extra scenery cars (non-enterable, simple)
  for (const spot of world.parkedSpots.slice(4, 11)) {
    const kind = spot.kind || 'sedan';
    const simple = new SimpleCar(kind, [0x8b929a, 0x9e1b1b, 0x2e5d3a, 0x111214, 0xe8e6e1][Math.floor(Math.random() * 5)]);
    simple.group.position.set(spot.x, world.height(spot.x, spot.z) + 0.02, spot.z);
    simple.group.rotation.y = spot.ry || 0;
    simple.group.updateMatrixWorld();
    scene.add(simple.group);
  }

  cameraRig.yaw = 0;
  cameraRig.pitch = -0.2;
  cameraRig.initialized = false;

  // mission beacon
  const beamMat = new THREE.MeshBasicMaterial({
    color: 0xff9a45, transparent: true, opacity: 0.24, side: THREE.DoubleSide,
    depthWrite: false, blending: THREE.AdditiveBlending, fog: false,
  });
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 3.4, 140, 18, 1, true), beamMat);
  beam.position.y = 70;
  const ringMat = new THREE.MeshBasicMaterial({ color: 0xffb15c, transparent: true, opacity: 0.85, depthWrite: false, fog: false });
  const ring = new THREE.Mesh(new THREE.TorusGeometry(13, 0.32, 6, 48), ringMat);
  ring.rotation.x = Math.PI / 2;
  ring.position.y = 0.5;
  const diamond = new THREE.Mesh(new THREE.OctahedronGeometry(2.4), new THREE.MeshBasicMaterial({ color: 0xffd2a0, fog: false }));
  diamond.position.y = 10;
  missionBeacon = new THREE.Group();
  missionBeacon.add(beam, ring, diamond);
  missionBeacon.visible = false;
  scene.add(missionBeacon);
  missionBeacon.userData = { beam, ring, diamond, beamMat, ringMat };

  audio = new AudioEngine();

  load(86, 'COMPILANDO CENAS', 'sombras · bloom · antisserrilhado');
  await nextFrame();
  // preload terrain around spawn
  const preloadPos = new THREE.Vector3(player.pos.x, player.pos.y, player.pos.z);
  world.updateChunks(preloadPos, true);
  load(93, 'AJUSTANDO LUZ', 'golden hour · reflexos do céu');
  await nextFrame();

  try {
    const env = sky.buildEnvironment(renderer);
    scene.environment = env;
  } catch (e) {
    console.warn('env failed', e);
  }

  setupInput();
  startMission(0);
  sky.update(0.016, timeOfDay, camera.position);
  renderer.compile(scene, camera);

  load(100, 'PRONTO', 'bem-vindo a Aurora');
  await nextFrame();
  hud.hideLoading();
  hud.showTitle();
  hud.setTouchMode(hud.touchMode);
  document.querySelectorAll('#quality-seg button').forEach((b) => b.classList.toggle('active', b.dataset.q === quality.name));
  document.querySelectorAll('#time-seg button').forEach((b) => b.classList.toggle('active', Math.abs(parseFloat(b.dataset.hour) - timeOfDay) < 1.4));
  $('tgl-shadows').checked = quality.shadows !== false;
  hud.onStart = startPlaying;
  hud.onResume = resumeGame;
  hud.onRestart = restartGame;  hud.onHelp = () => {
    paused = true;
    hud.showPause(true);
    $('resume-btn').textContent = 'VOLTAR';
  };
  hud.onTime = (h) => { timeOfDay = h; };
  hud.onQuality = (q) => applyQuality(q);
  hud.onShadows = (v) => { shadowsEnabled = v; renderer.shadowMap.enabled = v; sky.sun.castShadow = v; };
  hud.onBloom = (v) => { post.enabled = v; };
  hud.onHeadlights = (v) => { autoHeadlights = v; };
  hud.onInteract = () => toggleVehicle();
  hud.onCamera = () => cycleCamera();
  hud.onMapOpen = (v) => { paused = v; if (!v && !hud.isPaused()) paused = false; };

  // intro state
  introTime = 0;
  lastFrame = performance.now();
  requestAnimationFrame(frame);
}

function startPlaying() {
  if (playing) return;
  playing = true;
  started = true;
  paused = false;
  hud.startGame();
  hud.setTouchMode(hud.touchMode);
  hud.showPause(false);
  $('resume-btn').textContent = 'CONTINUAR';
  audio.init();
  audio.resume();
  audio.blip(440, 0.12, 'triangle', 0.05);
  hud.centerMsg('AURORA · LIBERDADE', 'BEM-VINDO', 'Dirija até a Aurora Spire para começar.', 3800);
  hud.notify('Dica: pressione E ao lado de um carro para entrar.', 'gold');
  cameraRig.yaw = 0.25;
  cameraRig.pitch = -0.2;
  cameraRig.initialized = false;
  requestPointerLockSafe();
}

function requestPointerLockSafe() {
  try {
    if (document.pointerLockElement !== renderer.domElement) {
      const p = renderer.domElement.requestPointerLock();
      if (p && p.catch) p.catch(() => {});
    }
  } catch (e) {}
}

function resumeGame() {
  hud.showPause(false);
  $('resume-btn').textContent = 'CONTINUAR';
  paused = false;
  audio.resume();
  if (!playing) {
    startPlaying();
  }
}

function restartGame() {
  for (const e of cars) {
    e.phys.reset(e.def.x, e.def.z, e.def.ry);
    e.car.setDriverVisible(false);
  }
  currentCar = null;
  cameraMode = 'foot';
  player.inCar = false;
  player.pos.set(3209, world.height(3209, -1429), -1429);
  player.heading = 0;
  player.vel.set(0, 0);
  character.setVisible(true);
  money = 1250;
  wanted = 0;
  health = 100;
  armor = 0;
  missionIndex = 0;
  cpIndex = 0;
  timeOfDay = 16.9;
  hud.setMoney(money);
  hud.setWanted(0);
  hud.setHealth(100);
  hud.showPause(false);
  paused = false;
  startMission(0);
  cameraRig.yaw = 0;
  cameraRig.initialized = false;
  hud.notify('Jogo reiniciado.', 'gold');
}

function setupInput() {
  const canvas = renderer.domElement;
  window.addEventListener('keydown', (e) => {
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) e.preventDefault();
    if (keys.has(e.code)) return;
    keys.add(e.code);
    if (!playing) return;
    switch (e.code) {
      case 'KeyE': toggleVehicle(); break;
      case 'KeyC': cycleCamera(); break;
      case 'KeyM': hud.toggleMap(player.pos); break;
      case 'KeyP': togglePhoto(); break;
      case 'KeyH': if (currentCar) audio.horn(true); break;
      case 'KeyF': if (currentCar) currentCar.car.setHeadlights(!currentCar.car.headlightsOn); break;
      case 'KeyR': resetPosition(); break;
      case 'KeyN': cycleTime(); break;
      case 'Escape':
        if (hud.mapOpen) hud.closeMap();
        else togglePause();
        break;
      case 'KeyQ': if (hud.mapOpen) hud.closeMap(); break;
    }
  });
  window.addEventListener('keyup', (e) => {
    keys.delete(e.code);
    if (e.code === 'KeyH') audio.horn(false);
  });
  window.addEventListener('blur', () => {
    keys.clear();
    audio.horn(false);
  });

  document.addEventListener('pointerlockchange', () => {
    pointer.locked = document.pointerLockElement === canvas;
  });
  canvas.addEventListener('mousedown', (e) => {
    if (!playing || paused) return;
    if (!pointer.locked) {
      pointer.dragging = true;
      pointer.lastX = e.clientX;
      pointer.lastY = e.clientY;
      if (e.button === 0) requestPointerLockSafe();
    }
  });
  window.addEventListener('mouseup', () => { pointer.dragging = false; });
  window.addEventListener('mousemove', (e) => {
    if (!playing || paused || hud.mapOpen) return;
    if (pointer.locked) {
      cameraRig.addLook(e.movementX, e.movementY);
    } else if (pointer.dragging) {
      cameraRig.addLook(e.clientX - pointer.lastX, e.clientY - pointer.lastY);
      pointer.lastX = e.clientX;
      pointer.lastY = e.clientY;
    }
  });
  canvas.addEventListener('contextmenu', (e) => e.preventDefault());
  window.addEventListener('resize', onResize);
}

function onResize() {
  const w = window.innerWidth, h = window.innerHeight;
  renderer.setPixelRatio(quality.pixelRatio);
  renderer.setSize(w, h);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  post && post.resize();
  if (hud) {
    const touch = 'ontouchstart' in window || w < 900;
    if (touch !== hud.touchMode) hud.setTouchMode(touch);
  }
}

function applyQuality(name) {
  if (!name) return;
  const base = quality;
  if (name === 'low') {
    quality = { ...base, name: 'low', label: 'BAIXA', pixelRatio: 1, shadowSize: 1024, treeShadows: false, post: true, lowEnd: true };
  } else if (name === 'medium') {
    quality = { ...base, name: 'medium', label: 'MÉDIA', pixelRatio: Math.min(window.devicePixelRatio || 1, 1.35), shadowSize: 1536, treeShadows: false, post: true, lowEnd: false };
  } else {
    quality = { ...base, name: 'high', label: 'ALTA', pixelRatio: Math.min(window.devicePixelRatio || 1, 2), shadowSize: 2048, treeShadows: true, post: true, lowEnd: false };
  }
  renderer.setPixelRatio(quality.pixelRatio);
  renderer.setSize(window.innerWidth, window.innerHeight);
  const shadowsOn = name !== 'low';
  renderer.shadowMap.enabled = shadowsOn;
  sky.sun.castShadow = shadowsOn;
  $('tgl-shadows').checked = shadowsOn;
  sky.setQuality(quality);
  post.resize();
  post.brightMat.uniforms.uThreshold.value = quality.lowEnd ? 1.15 : 0.92;
  hud.notify(`Qualidade: ${quality.label}`, 'gold');
}

function togglePause() {
  if (hud.mapOpen) { hud.closeMap(); return; }
  paused = !paused;
  hud.showPause(paused);
  $('resume-btn').textContent = 'CONTINUAR';
  if (paused) {
    audio.horn(false);
    document.exitPointerLock && document.exitPointerLock();
  } else audio.resume();
}

function togglePhoto() {
  photoMode = !photoMode;
  hud.togglePhoto(photoMode);
  if (photoMode) {
    hud.notify('Modo foto ativado — mova a câmera com o mouse.', 'gold');
    if (document.pointerLockElement) document.exitPointerLock();
  }
}

function cycleCamera() {
  if (!currentCar) {
    cameraMode = 'foot';
    hud.notify('Entre em um veículo para alternar as câmeras.', '');
    return;
  }
  if (cameraMode === 'car') cameraMode = 'first';
  else if (cameraMode === 'first') cameraMode = 'hood';
  else cameraMode = 'car';
  cameraRig.initialized = false;
  cameraRig.lookYaw = 0;
  hud.notify(cameraMode === 'car' ? 'Câmera: terceira pessoa' : cameraMode === 'first' ? 'Câmera: interior do carro' : 'Câmera: capô', '');
}

function cycleTime() {
  const presets = [6.2, 9.5, 12.5, 16.9, 18.2, 20.5, 23.2];
  let idx = presets.findIndex((h) => Math.abs(h - timeOfDay) < 0.6);
  idx = (idx + 1) % presets.length;
  timeOfDay = presets[idx];
  hud.notify(`Hora ajustada: ${String(Math.floor(timeOfDay)).padStart(2, '0')}:${String(Math.floor((timeOfDay % 1) * 60)).padStart(2, '0')}`, 'gold');
}

function nearestEnterableCar() {
  let best = null;
  let bestD = 1e9;
  const px = player.pos.x;
  const pz = player.pos.z;
  for (const e of cars) {
    const d = Math.hypot(e.phys.pos.x - px, e.phys.pos.z - pz);
    if (d < bestD) { bestD = d; best = e; }
  }
  return { entry: best, distance: bestD };
}

function toggleVehicle() {
  if (!playing || paused) return;
  if (currentCar) {
    // exit
    const phys = currentCar.phys;
    const right = { x: Math.cos(phys.heading), z: -Math.sin(phys.heading) };
    let ex = phys.pos.x + right.x * 2.3;
    let ez = phys.pos.z + right.z * 2.3;
    const hit = world.collide(ex, ez, 0.4);
    ex += hit.x; ez += hit.z;
    player.pos.set(ex, world.height(ex, ez), ez);
    player.heading = phys.heading;
    player.vel.set(0, 0);
    player.inCar = false;
    character.setVisible(true);
    currentCar.car.setDriverVisible(false);
    currentCar.car.setHeadlights(false);
    currentCar = null;
    cameraMode = 'foot';
    cameraRig.yaw = player.heading;
    cameraRig.initialized = false;
    audio.horn(false);
    hud.notify('Você saiu do veículo.', '');
    return;
  }
  const { entry, distance } = nearestEnterableCar();
  if (!entry || distance > 5.5) {
    hud.notify('Nenhum veículo próximo.', 'bad');
    return;
  }
  currentCar = entry;
  player.inCar = true;
  character.setVisible(false);
  entry.car.setDriverVisible(true, false);
  entry.car.group.updateMatrixWorld();
  cameraMode = 'car';
  cameraRig.yaw = entry.phys.heading;
  cameraRig.lookYaw = 0;
  cameraRig.initialized = false;
  audio.blip(330, 0.1, 'square', 0.04);
  const name = CAR_NAMES[entry.car.kind] || ['VEÍCULO', 'CARRO'];
  hud.setCarInfo(name[0], name[1]);
  hud.notify(`${name[0]} — pressione C para trocar a câmera.`, 'gold');
}

function resetPosition() {
  if (currentCar) {
    currentCar.phys.reset(3204, -1429, 0);
    player.pos.set(3209, world.height(3209, -1429), -1429);
    cameraRig.yaw = 0;
  } else {
    player.pos.set(3209, world.height(3209, -1429), -1429);
    player.vel.set(0, 0);
    cameraRig.yaw = 0;
  }
  cameraRig.initialized = false;
  hud.notify('Posição restaurada.', '');
}

// ---------------------------------------------------------------- missions
function startMission(i) {
  missionIndex = i;
  cpIndex = 0;
  const def = MISSIONS[i % MISSIONS.length];
  mission = {
    ...def,
    timeLeft: def.time,
    completed: false,
    distance: 0,
    target: def.checkpoints ? { ...def.checkpoints[0] } : { ...def.target },
    progress: 0,
  };
  updateBeacon();
  hud.setMission(missionState());
  if (i === 0) hud.notify('Missão iniciada: ' + def.name, 'gold');
  else hud.centerMsg('NOVA MISSÃO', def.name.toUpperCase(), def.objective, 2800);
}

function missionState() {
  if (!mission) return null;
  return {
    name: mission.name,
    objective: mission.objective,
    distance: mission.distance,
    timer: mission.timeLeft,
    progress: mission.progress,
    target: mission.target,
  };
}

function updateBeacon() {
  if (!mission || !missionBeacon) {
    if (missionBeacon) missionBeacon.visible = false;
    return;
  }
  const t = mission.target;
  const y = world.height(t.x, t.z);
  missionBeacon.position.set(t.x, y, t.z);
  missionBeacon.visible = true;
}

function updateMission(dt) {
  if (missionCooldown > 0) {
    missionCooldown -= dt;
    if (missionCooldown <= 0) {
      startMission((missionIndex + 1) % MISSIONS.length);
    }
    return;
  }
  if (!mission) return;
  const px = currentCar ? currentCar.phys.pos.x : player.pos.x;
  const pz = currentCar ? currentCar.phys.pos.z : player.pos.z;
  const d = Math.hypot(mission.target.x - px, mission.target.z - pz);
  mission.distance = d;
  if (mission.timeLeft != null) {
    mission.timeLeft -= dt;
    if (mission.timeLeft <= 0) {
      mission.timeLeft = mission.time;
      cpIndex = 0;
      if (mission.checkpoints) mission.target = { ...mission.checkpoints[0] };
      hud.notify('Tempo esgotado — missão reiniciada.', 'bad');
      audio.blip(160, 0.3, 'sawtooth', 0.06);
    }
  }
  const radius = mission.radius || 30;
  if (d < radius) {
    if (mission.checkpoints && cpIndex < mission.checkpoints.length - 1) {
      cpIndex++;
      mission.target = { ...mission.checkpoints[cpIndex] };
      mission.progress = cpIndex / mission.checkpoints.length;
      updateBeacon();
      hud.notify(`Checkpoint ${cpIndex + 1}/${mission.checkpoints.length}`, 'good');
      audio.blip(880, 0.12, 'triangle', 0.06);
      hud.setMission(missionState());
      return;
    }
    completeMission();
  }
}

function completeMission() {
  const reward = mission.reward || 0;
  money += reward;
  hud.setMoney(money);
  hud.setMission(null);
  hud.centerMsg('MISSÃO CONCLUÍDA', mission.name.toUpperCase(), `+ ${formatMoney(reward)}`, 3200);
  audio.chord([523, 659, 784, 1046], 0.4, 0.05);
  missionBeacon.visible = false;
  mission = null;
  missionCooldown = 4.5;
}

// ------------------------------------------------------------------ input
function gatherInput() {
  const t = hud.touch;
  let forward = 0, right = 0;
  if (keys.has('KeyW') || keys.has('ArrowUp')) forward += 1;
  if (keys.has('KeyS') || keys.has('ArrowDown')) forward -= 1;
  if (keys.has('KeyA') || keys.has('ArrowLeft')) right -= 1;
  if (keys.has('KeyD') || keys.has('ArrowRight')) right += 1;
  if (hud.touchMode) {
    forward += t.forward;
    right += t.right;
  }
  forward = clamp(forward, -1, 1);
  right = clamp(right, -1, 1);
  const sprint = keys.has('ShiftLeft') || keys.has('ShiftRight') || (hud.touchMode && t.sprint);
  const handbrake = keys.has('Space');
  const brake = keys.has('KeyS') || keys.has('ArrowDown') || (hud.touchMode && t.brake);
  if (hud.touchMode) {
    if (t.lookDX || t.lookDY) {
      cameraRig.addLook(t.lookDX * 1.2, t.lookDY * 1.2);
      t.lookDX = 0;
      t.lookDY = 0;
    }
  }
  return { forward, right, sprint, handbrake, brake };
}

// ------------------------------------------------------------------- loop
function frame(now) {
  requestAnimationFrame(frame);
  const rawDt = (now - lastFrame) / 1000;
  const dt = clamp(rawDt || 0.016, 0.001, 0.05);
  lastFrame = now;
  frameCount++;
  fpsAccum += rawDt;
  if (fpsAccum > 0.5) { fpsValue = frameCount / fpsAccum; frameCount = 0; fpsAccum = 0; }

  if (!playing) {
    introTime += dt;
    sky.update(dt, timeOfDay, camera.position);
    cameraRig.updateIntro(dt, introTime, CITY);
    world.update(dt, camera.position, timeOfDay, sky.night);
    traffic.update(dt, camera.position, null, sky.night, null);
    world.setCameraQuat(camera.quaternion);
    if (post) post.render(scene, camera, dt);
    else renderer.render(scene, camera);
    updateEnv(dt);
    return;
  }

  if (!paused && !hud.mapOpen) {
    gameTime += dt;
    updateGame(dt);
  }

  sky.update(dt, timeOfDay, camera.position);
  if (!paused && !hud.mapOpen) {
    world.update(dt, camera.position, timeOfDay, sky.night);
  } else {
    world.update(0, camera.position, timeOfDay, sky.night);
  }
  world.setCameraQuat(camera.quaternion);
  updateEnv(dt);

  if (!freeCam) {
    const speed = currentCar ? Math.abs(currentCar.phys.speed) : player.speed;
    cameraRig.update(dt, {
      playerPos: player.pos,
      playerHeading: player.heading,
      car: currentCar ? currentCar.car : null,
      carPhysics: currentCar ? currentCar.phys : null,
      speed,
      mode: currentCar ? cameraMode : 'foot',
      world,
    });
  }

  // headlights
  if (currentCar) {
    const on = autoHeadlights ? sky.night > 0.42 || currentCar.car.headlightsOn : currentCar.car.headlightsOn;
    if (autoHeadlights && sky.night > 0.42) currentCar.car.setHeadlights(true);
    else if (autoHeadlights && sky.night < 0.35) currentCar.car.setHeadlights(false);
  }

  // post params
  post.night = sky.night;
  post.exposure = lerp(1.16, 1.5, sky.night);
  post.bloomStrength = lerp(0.5, 1.0, sky.night);
  post.render(scene, camera, dt);

  // HUD
  const target = mission ? mission.target : null;
  hud.update(dt, {
    timeOfDay,
    dayIndex,
    money,
    health,
    armor,
    wanted,
    mission: missionState(),
    carName: currentCar ? (CAR_NAMES[currentCar.car.kind] || ['VEÍCULO'])[0] : null,
    carClass: currentCar ? (CAR_NAMES[currentCar.car.kind] || ['', ''])[1] : '',
    district,
    mode: currentCar ? 'car' : 'foot',
    playerPos: player.pos,
    heading: currentCar ? currentCar.phys.heading : player.heading,
    speed: currentCar ? currentCar.phys.speedKmh : 0,
    gear: currentCar ? currentCar.phys.gear : 'N',
    rpm: currentCar ? currentCar.phys.rpm : 0,
    biome: districtBiome,
    missionTarget: target,
    fps: fpsValue,
    prompt: currentCar ? null : (nearestEnterableCar().distance < 5.5 ? 'Entrar no veículo' : null),
  });

  if (missionBeacon && missionBeacon.visible) {
    const t = performance.now() * 0.001;
    const ud = missionBeacon.userData;
    missionBeacon.userData.ring.rotation.z += dt * 0.6;
    missionBeacon.userData.diamond.rotation.y += dt * 1.2;
    missionBeacon.userData.diamond.position.y = 9 + Math.sin(t * 1.6) * 1.2;
    ud.beamMat.opacity = 0.16 + Math.sin(t * 2) * 0.05;
    ud.ringMat.opacity = 0.55 + Math.sin(t * 2.6) * 0.25;
  }
}

let districtBiome = 'city';

function updateGame(dt) {
  timeOfDay += dt * (24 / (36 * 60));
  if (timeOfDay >= 24) { timeOfDay -= 24; dayIndex++; }
  const input = gatherInput();

  if (currentCar) {
    const phys = currentCar.phys;
    const carInput = {
      throttle: input.forward,
      brake: input.brake && input.forward <= 0 ? 1 : 0,
      steer: input.right,
      handbrake: input.handbrake,
    };
    if (input.sprint) carInput.throttle = Math.min(1, carInput.throttle + 0.35);
    phys.update(dt, carInput, sky.night);
    player.pos.copy(phys.pos);
    player.heading = phys.heading;
    player.speed = Math.abs(phys.speed);
    // collision damage
    if (phys.car.impact) {
      health = Math.max(0, health - 2);
      phys.car.impact = 0;
      audio.blip(90, 0.12, 'sawtooth', 0.05);
    }
    // driving audio
    audio.update(dt, {
      driving: true, rpm: phys.rpm, speed: Math.abs(phys.speed) * 3.6,
      throttle: Math.max(0, input.forward), drifting: phys.drifting, night: sky.night,
    });
    // exit auto? no
  } else {
    player.update(dt, {
      forward: input.forward,
      right: input.right,
      sprint: input.sprint,
      jump: keys.has('Space') || (hud.touchMode && hud.touch.jump),
    }, cameraRig.yaw);
    audio.update(dt, { driving: false, rpm: 0, speed: player.speed, throttle: 0, drifting: false, night: sky.night, onFoot: true });
  }

  // streaming
  world.updateChunks(player.pos);

  // traffic
  traffic.update(dt, player.pos, currentCar ? currentCar.phys : null, sky.night, currentCar ? currentCar.phys : null);

  // mission + district
  updateMission(dt);
  if (gameTime - lastDistrict > 1.2) {
    lastDistrict = gameTime;
    district = districtName(player.pos);
    districtBiome = world.biomeAt(player.pos.x, player.pos.z);
    hud.setDistrict(district);
  }

  // wanted decay slowly
  if (wanted > 0) {
    wanted = Math.max(0, wanted - dt * 0.02);
  }

  // mission timer display handled by HUD each frame via missionState
}

function districtName(pos) {
  const cw = world.cityWeight(pos.x, pos.z);
  const tw = world.townWeight(pos.x, pos.z);
  const sw = world.swampWeight(pos.x, pos.z);
  const h = world.height(pos.x, pos.z);
  const b = world.biomeAt(pos.x, pos.z);
  if (cw > 0.55) return 'AURORA CITY — CENTRO';
  if (cw > 0.25) return 'AURORA CITY — PERIFERIA';
  if (tw > 0.35) return 'VALE SERENO';
  if (sw > 0.5 && h < 20) return 'PÂNTANO DO SUL';
  if (b === 'snow') return 'PICOS NEVADOS';
  if (b === 'mountain') return 'SERRA DOURADA';
  if (b === 'forest') return 'FLORESTA NEGRA';
  if (b === 'water') return 'LAGO ESPELHO';
  return 'PLANÍCIES DE AURORA';
}

let envTimer = 0;
function updateEnv(dt) {
  envTimer += dt;
  if (sky.envDirty && envTimer > 2.5) {
    envTimer = 0;
    try {
      const env = sky.buildEnvironment(renderer);
      scene.environment = env;
      scene.environmentIntensity = lerp(0.55, 0.95, 1 - sky.night);
    } catch (e) {}
  }
}

// Debug API for testing / screenshots.
window.__aurora = {
  get world() { return world; },
  get sky() { return sky; },
  get player() { return player; },
  get camera() { return camera; },
  get cameraRig() { return cameraRig; },
  get cars() { return cars; },
  get currentCar() { return currentCar; },
  get state() { return { timeOfDay, money, wanted, missionIndex, cameraMode, paused, playing, fps: fpsValue }; },
  setTime(h) { timeOfDay = h; },
  setFreeCam(v) { freeCam = v; },
  setCamera(x, y, z, tx, ty, tz) {
    freeCam = true;
    camera.position.set(x, y, z);
    camera.lookAt(tx, ty, tz);
    camera.updateProjectionMatrix();
  },
  teleport(x, z, heading = 0) {
    if (currentCar) {
      currentCar.phys.reset(x, z, heading);
    } else {
      player.pos.set(x, world.height(x, z), z);
      player.vel.set(0, 0);
      player.heading = heading;
    }
    world.updateChunks(new THREE.Vector3(x, world.height(x, z), z), true);
    cameraRig.initialized = false;
  },
  enterCar(i = 0) {
    const e = cars[i];
    if (!e) return;
    player.pos.set(e.phys.pos.x + 2, world.height(e.phys.pos.x + 2, e.phys.pos.z), e.phys.pos.z);
    toggleVehicle();
  },
  exitCar() { if (currentCar) toggleVehicle(); },
  setMode(m) { if (currentCar) { cameraMode = m; cameraRig.initialized = false; } },
  start() { startPlaying(); },
  completeMission() { if (mission) completeMission(); },
  nextMission() { missionCooldown = 0.1; },
  hud: () => hud,
  post: () => post,
  fps: () => fpsValue,
  renderer,
};

// boot
init().catch((err) => {
  console.error(err);
  const text = $('load-text');
  if (text) text.textContent = 'ERRO AO INICIAR';
  const sub = $('load-sub');
  if (sub) sub.textContent = String(err && err.message ? err.message : err);
});
