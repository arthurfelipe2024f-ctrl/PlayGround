import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

// FRONTLINE '44 — a small, self-contained Three.js battlefield.
const $ = (selector) => document.querySelector(selector);
const gameRoot = $('#game');
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x9ca49a);
scene.fog = new THREE.FogExp2(0x9ca49a, 0.0085);
const camera = new THREE.PerspectiveCamera(72, innerWidth / innerHeight, 0.1, 260);
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.65));
renderer.setSize(innerWidth, innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.12;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
gameRoot.appendChild(renderer.domElement);

const hemi = new THREE.HemisphereLight(0xdce5dc, 0x574b36, 2.0);
scene.add(hemi);
const sun = new THREE.DirectionalLight(0xffe6bd, 3.2);
sun.position.set(-38, 65, 24);
sun.castShadow = true;
sun.shadow.mapSize.set(1024, 1024);
sun.shadow.camera.left = -80; sun.shadow.camera.right = 80;
sun.shadow.camera.top = 80; sun.shadow.camera.bottom = -100;
scene.add(sun);

let started = false, paused = false, gameOver = false, elapsed = 0;
let selectedMode = 'ai', scoreBlue = 6, scoreRed = 4, weaponKick = 0;
let ammo = 8, reserve = 56, reloading = false, reloadTimer = 0;
let audioOn = true, audioContext = null, channel = null, roomId = 'frontline44-normandy-local';
const keys = new Set(), enemies = [], allies = [], tracers = [], remotePlayers = new Map();
const touchMove = { x: 0, y: 0 };
const player = { pos: new THREE.Vector3(0, 1.72, 10), yaw: 0, pitch: 0, hp: 100, damageAt: -20, active: true };
const raycaster = new THREE.Raycaster();
let lastTime = performance.now(), bobTime = 0, objectiveProgress = 38;
let gun;

function material(color, roughness = 0.9, extra = {}) { return new THREE.MeshStandardMaterial({ color, roughness, ...extra }); }
function addMesh(geometry, mat, x, y, z, parent = scene, cast = true) {
  const mesh = new THREE.Mesh(geometry, mat); mesh.position.set(x, y, z); mesh.castShadow = cast; mesh.receiveShadow = true; parent.add(mesh); return mesh;
}
function box(parent, x, y, z, sx, sy, sz, color, roughness = 0.94) {
  return addMesh(new THREE.BoxGeometry(sx, sy, sz), material(color, roughness), x, y, z, parent);
}
function makeGround() {
  const geo = new THREE.PlaneGeometry(110, 150, 100, 120); geo.rotateX(-Math.PI / 2);
  const positions = geo.attributes.position;
  for (let i = 0; i < positions.count; i++) {
    const x = positions.getX(i), z = positions.getZ(i);
    const undulation = Math.sin(x * 0.19 + z * 0.07) * 0.19 + Math.cos(z * 0.23) * 0.13;
    positions.setY(i, undulation + Math.max(0, (Math.abs(x) - 25) * 0.035));
  }
  geo.computeVertexNormals();
  const ground = new THREE.Mesh(geo, material(0x64654c)); ground.receiveShadow = true; scene.add(ground);
  const beach = addMesh(new THREE.PlaneGeometry(110, 16), material(0x9d9474), 0, 0.07, -76, scene, false); beach.rotation.x = -Math.PI / 2;
  const sea = addMesh(new THREE.PlaneGeometry(110, 44), new THREE.MeshStandardMaterial({ color: 0x596f70, roughness: 0.45, metalness: 0.08 }), 0, -0.02, -103, scene, false); sea.rotation.x = -Math.PI / 2;
  // Muddy wheel tracks and trampled grass patches.
  for (let i = 0; i < 38; i++) {
    const x = (Math.sin(i * 42.17) * 0.5) * 44, z = 12 - (i * 3.65) % 80;
    const patch = addMesh(new THREE.CircleGeometry(1.2 + (i % 4) * .55, 9), material(i % 3 ? 0x595744 : 0x74704e), x, .1, z, scene, false);
    patch.rotation.x = -Math.PI / 2; patch.scale.y = .3;
  }
}
function makeBuilding(x, z, w, d, h, color, ruined = false) {
  const group = new THREE.Group(); group.position.set(x, 0, z); scene.add(group);
  box(group, 0, h / 2, 0, w, h, d, color);
  const roof = addMesh(new THREE.ConeGeometry(Math.max(w, d) * .72, h * .55, 4), material(ruined ? 0x51483b : 0x59493b), 0, h + h * .22, 0, group);
  roof.rotation.y = Math.PI / 4;
  // Exposed dark window recesses give the village a lived-in silhouette.
  for (const side of [-1, 1]) for (let i = -1; i <= 1; i++) {
    const win = box(group, i * w * .27, h * .62, side * (d / 2 + .015), .42, .62, .05, 0x242b28);
    win.castShadow = false;
  }
  if (ruined) {
    roof.scale.set(.55, .55, .7); roof.position.set(w * .25, h + .25, -.1);
    box(group, -w * .34, h * .77, 0, .28, h * .5, d * .9, 0x655849);
  }
  return group;
}
function makeChurch() {
  const church = new THREE.Group(); church.position.set(0, 0, -53); scene.add(church);
  box(church, 0, 4.2, 0, 10, 8.4, 13, 0xb9ae91);
  const roof = addMesh(new THREE.ConeGeometry(8, 3.3, 4), material(0x51483d), 0, 10, 0, church); roof.rotation.y = Math.PI / 4;
  box(church, 0, 10, -5.2, 4, 13, 4, 0xb9ae91);
  const spire = addMesh(new THREE.ConeGeometry(2.6, 8, 4), material(0x54483a), 0, 20, -5.2, church); spire.rotation.y = Math.PI / 4;
  box(church, 0, 16, -5.2, .28, 2.2, .28, 0x41392e); box(church, 0, 16, -5.2, 1.4, .25, .25, 0x41392e);
  for (const x of [-3, 3]) { const win = box(church, x, 4.6, 6.53, 1, 2, .08, 0x303a39); win.castShadow = false; }
  const objective = new THREE.Mesh(new THREE.RingGeometry(5.6, 6.15, 48), new THREE.MeshBasicMaterial({ color: 0xd4b86c, transparent: true, opacity: .7, side: THREE.DoubleSide }));
  objective.rotation.x = -Math.PI / 2; objective.position.set(0, .18, -53); scene.add(objective);
  return objective;
}
function makeTree(x, z, scale = 1) {
  const group = new THREE.Group(); group.position.set(x, 0, z); group.scale.setScalar(scale); scene.add(group);
  const trunk = addMesh(new THREE.CylinderGeometry(.18, .32, 3.6, 7), material(0x4d4031), 0, 1.8, 0, group);
  const foliage = [0x485442, 0x596047, 0x62654b][Math.abs(Math.floor(x * 13 + z * 3)) % 3];
  for (let i = 0; i < 3; i++) addMesh(new THREE.IcosahedronGeometry(1.5 - i * .2, 1), material(foliage), Math.sin(i * 2) * .5, 3.4 + i * .8, Math.cos(i * 2) * .4, group);
  return group;
}
function makeHedge(x, z, length, angle = 0) {
  const hedge = addMesh(new THREE.BoxGeometry(length, 1.3, 1.15), material(0x404a37), x, .68, z);
  hedge.rotation.y = angle;
  for (let i = 0; i < Math.floor(length * 1.5); i++) addMesh(new THREE.IcosahedronGeometry(.42, 0), material(i % 2 ? 0x4e5a3d : 0x586044), x + (Math.random() - .5) * length, 1 + Math.random() * .45, z + (Math.random() - .5) * .8);
}
function makeSoldier(color, x, z, friendly = false) {
  const root = new THREE.Group(); root.position.set(x, 0, z); scene.add(root);
  const uniform = material(color), dark = material(0x34362e), skin = material(0x9a795d);
  const torso = addMesh(new THREE.CapsuleGeometry(.34, .58, 4, 7), uniform, 0, 1.08, 0, root);
  addMesh(new THREE.SphereGeometry(.24, 10, 8), skin, 0, 1.73, 0, root);
  const helmet = addMesh(new THREE.SphereGeometry(.29, 10, 6, 0, Math.PI * 2, 0, Math.PI * .57), material(friendly ? 0x4e5942 : 0x52483a), 0, 1.88, 0, root);
  helmet.scale.y = .8;
  for (const side of [-1, 1]) {
    const arm = addMesh(new THREE.CapsuleGeometry(.12, .43, 3, 5), uniform, side * .43, 1.15, -.02, root); arm.rotation.z = side * -.22;
    const leg = addMesh(new THREE.CapsuleGeometry(.14, .43, 3, 5), dark, side * .17, .42, 0, root); leg.rotation.z = side * .04;
  }
  const rifle = box(root, .17, 1.24, -.52, .12, .12, 1.15, 0x292b25); rifle.rotation.x = -.12;
  const target = addMesh(new THREE.SphereGeometry(.58, 8, 6), material(0xffffff, 1, { transparent: true, opacity: 0 }), 0, 1.1, 0, root, false);
  const entity = { root, target, alive: true, hp: 100, friendly, lastShot: performance.now() + Math.random() * 2000, walkSeed: Math.random() * 20, baseX: x, baseZ: z, meshes: [torso, helmet] };
  if (!friendly) { enemies.push(entity); target.userData.enemy = entity; }
  else allies.push(entity);
  return entity;
}
function makeVehicle(x, z, rotation = 0) {
  const tank = new THREE.Group(); tank.position.set(x, 0, z); tank.rotation.y = rotation; scene.add(tank);
  box(tank, 0, .8, 0, 4.5, 1.2, 6.4, 0x4a503d);
  box(tank, 0, 1.65, -.25, 2.8, .75, 3.2, 0x555a43);
  box(tank, 0, 2.05, -2.35, .22, .22, 3.5, 0x33372e);
  for (const side of [-1, 1]) {
    const track = box(tank, side * 2.15, .55, 0, .42, .72, 6.6, 0x292c27);
    for (let i = 0; i < 6; i++) addMesh(new THREE.CylinderGeometry(.28, .28, .18, 12), material(0x6a6654), side * 2.38, .52, -2.5 + i, tank).rotation.z = Math.PI / 2;
  }
}
function createWorld() {
  makeGround(); makeChurch();
  // Norman farmhouses and the village lane leading inland.
  makeBuilding(-14, -39, 8, 8, 5.2, 0x9b8e73, true);
  makeBuilding(15, -28, 9, 8, 6.5, 0xb6a98a);
  makeBuilding(-18, -16, 8, 7, 5.8, 0x8e836d);
  makeBuilding(17, -48, 7, 8, 5.7, 0x9f967c, true);
  makeBuilding(-9, -60, 7, 7, 5, 0xa59a7e);
  // Hedgerows, trees, shell craters, and debris provide cover on approach.
  makeHedge(-20, -8, 16, .08); makeHedge(20, -12, 14, -.13);
  makeHedge(-18, -29, 13, -.15); makeHedge(21, -36, 12, .12);
  makeHedge(-20, -53, 12, .2); makeHedge(18, -60, 12, -.15);
  for (let i = 0; i < 45; i++) {
    const x = (Math.sin(i * 19.17) * .5) * 51, z = 8 - (i * 13.41) % 70;
    if (Math.abs(x) < 11 && z < -45) continue;
    makeTree(x, z, .72 + (i % 5) * .09);
  }
  for (let i = 0; i < 28; i++) {
    const x = Math.sin(i * 9.71) * 26, z = -3 - (i * 11.3) % 68;
    const rock = addMesh(new THREE.DodecahedronGeometry(.3 + (i % 4) * .13, 0), material(i % 2 ? 0x59574c : 0x71694f), x, .25, z);
    rock.scale.set(1.4, .55, .8); rock.rotation.y = i;
  }
  makeVehicle(-9, -21, .22); makeVehicle(12, -43, -1.9);
  const smoke = [];
  for (let i = 0; i < 5; i++) {
    const puff = addMesh(new THREE.SphereGeometry(1.8 + (i % 2) * .4, 8, 7), new THREE.MeshBasicMaterial({ color: 0x4c4a43, transparent: true, opacity: .14 }), -12 + i * 5, 8 + i, -29 - i * 4, scene, false);
    smoke.push({ mesh: puff });
  }
  return smoke;
}
const smoke = createWorld();

function makeGun() {
  gun = new THREE.Group(); camera.add(gun); scene.add(camera);
  const wood = material(0x59432e), metal = material(0x343633, .48, { metalness: .48 });
  box(gun, .34, -.28, -.66, .16, .15, .78, 0x4a493d);
  const stock = box(gun, .3, -.24, -.29, .16, .15, .44, 0x59432e);
  const barrel = box(gun, .34, -.2, -1.18, .07, .07, .9, 0x343633, .5);
  gun.position.set(.35, -.34, -.58);
}
makeGun();
camera.position.set(36, 23, 45); camera.lookAt(0, 0, -23);
function getForward() { return new THREE.Vector3(-Math.sin(player.yaw), 0, -Math.cos(player.yaw)); }
function tone(frequency, duration = .08, type = 'sine', volume = .035) {
  if (!audioOn) return;
  try {
    audioContext ||= new (window.AudioContext || window.webkitAudioContext)();
    const osc = audioContext.createOscillator(), gain = audioContext.createGain();
    osc.type = type; osc.frequency.value = frequency; gain.gain.value = volume;
    gain.gain.exponentialRampToValueAtTime(.001, audioContext.currentTime + duration);
    osc.connect(gain); gain.connect(audioContext.destination); osc.start(); osc.stop(audioContext.currentTime + duration);
  } catch { /* Audio is optional. */ }
}
function updateHud() {
  $('#healthFill').style.width = `${player.hp}%`; $('#healthValue').textContent = Math.ceil(player.hp);
  $('#ammoValue').textContent = String(ammo).padStart(2, '0'); $('#reserveValue').textContent = String(reserve).padStart(3, '0');
  $('#blueScore').textContent = String(scoreBlue).padStart(2, '0'); $('#redScore').textContent = String(scoreRed).padStart(2, '0');
  $('#matchClock').textContent = `06:${String(Math.max(0, 42 - Math.floor(elapsed))).padStart(2, '0')}`;
  $('#objectiveFill').style.width = `${objectiveProgress}%`;
}
function makeTracer(from, to) {
  const geometry = new THREE.BufferGeometry().setFromPoints([from, to]);
  const line = new THREE.Line(geometry, new THREE.LineBasicMaterial({ color: 0xe9d296, transparent: true, opacity: .8 }));
  scene.add(line); tracers.push({ line, life: .12 });
}
function damagePlayer(amount) {
  if (!started || paused || gameOver) return;
  player.hp = Math.max(0, player.hp - amount); player.damageAt = elapsed;
  document.body.style.setProperty('--damage', String(Math.min(.55, amount / 35)));
  setTimeout(() => document.body.style.setProperty('--damage', '0'), 160); updateHud();
  if (player.hp <= 0) {
    gameOver = true; player.active = false; $('#centerMessage').innerHTML = '<span>VOCÊ FOI ATINGIDO</span><b>REAGRUPANDO...</b>';
    setTimeout(() => {
      player.hp = 100; player.pos.set(0, 1.72, 10); player.active = true; gameOver = false;
      $('#centerMessage').innerHTML = '<span>SETOR CONTESTADO</span><b>AVANCE ATÉ A IGREJA</b>'; updateHud();
    }, 2600);
  }
}
function fire() {
  if (!started || paused || reloading || !player.active || ammo <= 0) { if (ammo <= 0) beginReload(); return; }
  ammo--; weaponKick = .12; updateHud(); tone(115, .09, 'sawtooth', .035);
  const forward = new THREE.Vector3(0, 0, -1).applyEuler(camera.rotation);
  const origin = camera.position.clone(); raycaster.set(origin, forward); raycaster.far = 85;
  const targets = enemies.filter(e => e.alive).map(e => e.target);
  const hit = raycaster.intersectObjects(targets, false)[0];
  const end = hit ? hit.point : origin.clone().addScaledVector(forward, 55);
  makeTracer(origin.clone().add(new THREE.Vector3(0, -.2, 0)), end);
  if (hit && hit.object.userData.enemy) {
    const enemy = hit.object.userData.enemy; enemy.hp -= 50;
    $('#hitMarker').classList.add('visible'); setTimeout(() => $('#hitMarker').classList.remove('visible'), 120);
    if (enemy.hp <= 0) {
      enemy.alive = false; enemy.root.rotation.x = -.9; enemy.root.position.y = -.35; scoreBlue++;
      const feed = $('#killFeed'); feed.textContent = 'VOCÊ NEUTRALIZOU UM SOLDADO INIMIGO'; feed.classList.add('show'); setTimeout(() => feed.classList.remove('show'), 1800);
    }
  }
}
function beginReload() {
  if (reloading || ammo === 8 || reserve <= 0 || !started) return;
  reloading = true; reloadTimer = 1.75; $('#reloadIndicator').hidden = false; $('#ammoNote').textContent = 'RECARREGANDO'; tone(320, .05, 'triangle', .016);
}
function finishReload() {
  const amount = Math.min(8 - ammo, reserve); ammo += amount; reserve -= amount; reloading = false;
  $('#reloadIndicator').hidden = true; $('#ammoNote').textContent = 'CLIP EM USO'; updateHud(); tone(420, .07, 'triangle', .018);
}
function setPaused(value) {
  if (!started) return; paused = value; $('#pausePanel').hidden = !paused;
  if (paused) document.exitPointerLock?.(); else renderer.domElement.requestPointerLock?.();
}
function deploy() {
  started = true; paused = false; gameOver = false; elapsed = 0; objectiveProgress = 0; objectiveCaptured = false;
  player.pos.set(0, 1.72, 10); player.yaw = 0; player.pitch = 0; player.hp = 100; player.active = true;
  ammo = 8; reserve = 56; reloading = false;
  $('#hero').hidden = true; $('#hud').hidden = false; $('#shell').classList.add('in-game'); $('#pausePanel').hidden = true;
  if (selectedMode === 'ai') {
    for (const [i, p] of [[-12,-19], [9,-24], [-8,-38], [15,-48], [2,-32], [-17,-47], [12,-13], [0,-57]].entries()) {
      if (!enemies[i]) makeSoldier(i % 2 ? 0x564f42 : 0x635548, p[0], p[1]);
      else { enemies[i].alive = true; enemies[i].hp = 100; enemies[i].root.position.set(p[0], 0, p[1]); enemies[i].root.rotation.set(0,0,0); }
    }
    allies.forEach((ally, i) => { if (!ally.alive) { ally.alive = true; ally.hp = 100; ally.root.position.set((i % 2 ? 1 : -1) * 3, 0, 6 + i); } });
    if (!allies.length) for (let i=0;i<3;i++) makeSoldier(0x596147, (i%2?1:-1)*3, 6+i, true);
  } else {
    if (!channel) { channel = new BroadcastChannel(roomId); channel.onmessage = ({ data }) => receiveMessage(data); }
    channel.postMessage({ type: 'hello', id: clientId, name: callsign, pos: player.pos.toArray(), yaw: player.yaw });
  }
  updateHud(); tone(520, .12, 'triangle', .025);
  renderer.domElement.requestPointerLock?.();
}
const clientId = `${Math.random().toString(36).slice(2, 8)}-${Date.now()}`;
const callsign = `ALLY-${Math.floor(10 + Math.random() * 89)}`;
function receiveMessage(data) {
  if (!data || data.id === clientId) return;
  if (data.type === 'hello' || data.type === 'state') {
    let remote = remotePlayers.get(data.id);
    if (!remote) {
      const root = new THREE.Group(); scene.add(root);
      const torso = addMesh(new THREE.CapsuleGeometry(.34, .58, 4, 7), material(0x52636a), 0, 1.08, 0, root);
      addMesh(new THREE.SphereGeometry(.24, 10, 8), material(0x9a795d), 0, 1.73, 0, root);
      addMesh(new THREE.SphereGeometry(.29, 10, 6, 0, Math.PI * 2, 0, Math.PI * .57), material(0x4d594c), 0, 1.88, 0, root);
      remote = { root, lastSeen: performance.now(), torso }; remotePlayers.set(data.id, remote);
    }
    if (Array.isArray(data.pos)) remote.root.position.set(data.pos[0], 0, data.pos[2]);
    remote.root.rotation.y = data.yaw || 0; remote.lastSeen = performance.now();
  } else if (data.type === 'bye') { const remote = remotePlayers.get(data.id); if (remote) { scene.remove(remote.root); remotePlayers.delete(data.id); } }
}
function broadcast() {
  if (!channel) return;
  channel.postMessage({ type: 'state', id: clientId, name: callsign, pos: player.pos.toArray(), yaw: player.yaw, hp: player.hp });
  $('#squadCount').textContent = String(Math.min(6, remotePlayers.size + 1)).padStart(2, '0');
}
let objectiveCaptured = false;
function update(dt, now) {
  if (started && !paused) {
    elapsed += dt;
    const forward = getForward(), right = new THREE.Vector3(-forward.z, 0, forward.x), move = new THREE.Vector3();
    if (keys.has('KeyW') || keys.has('ArrowUp')) move.add(forward);
    if (keys.has('KeyS') || keys.has('ArrowDown')) move.sub(forward);
    if (keys.has('KeyD') || keys.has('ArrowRight')) move.add(right);
    if (keys.has('KeyA') || keys.has('ArrowLeft')) move.sub(right);
    move.addScaledVector(right, touchMove.x).addScaledVector(forward, -touchMove.y);
    const walking = move.lengthSq() > .001;
    if (walking && player.active) {
      move.normalize(); const speed = keys.has('ShiftLeft') || keys.has('ShiftRight') ? 7.2 : 4.15;
      player.pos.addScaledVector(move, speed * dt); bobTime += dt * speed;
    }
    player.pos.x = THREE.MathUtils.clamp(player.pos.x, -29, 29);
    player.pos.z = THREE.MathUtils.clamp(player.pos.z, -72, 14);
    player.pos.y = 1.72 + (walking ? Math.sin(bobTime * 1.7) * .035 : 0);
    camera.position.copy(player.pos); camera.rotation.order = 'YXZ'; camera.rotation.y = player.yaw; camera.rotation.x = player.pitch;
    if (weaponKick > 0) weaponKick = Math.max(0, weaponKick - dt * .42);
    gun.position.set(.35 + Math.sin(bobTime * 1.2) * .012, -.34 + Math.sin(bobTime * 2) * .012 - weaponKick, -.58 + weaponKick * .6);
    gun.rotation.x = weaponKick * 1.6;
    if (reloading && (reloadTimer -= dt) <= 0) finishReload();

    for (const enemy of enemies) {
      if (!enemy.alive) continue;
      const pos = enemy.root.position, dx = player.pos.x - pos.x, dz = player.pos.z - pos.z, d = Math.hypot(dx, dz);
      if (d < 22 && d > 7) {
        const aim = Math.atan2(-dx, -dz); enemy.root.rotation.y = aim;
        const movement = Math.sin(elapsed * .75 + enemy.walkSeed) * .38;
        enemy.root.position.x += Math.cos(aim) * dt * .2 + Math.cos(aim + 1.57) * movement * dt;
        enemy.root.position.z += Math.sin(aim) * dt * .2 + Math.sin(aim + 1.57) * movement * dt;
        if (now - enemy.lastShot > 2200 + Math.random() * 1800) {
          enemy.lastShot = now;
          if (Math.random() < THREE.MathUtils.clamp((24 - d) / 34, .08, .36)) damagePlayer(4 + Math.floor(Math.random() * 5));
          const start = enemy.root.position.clone().add(new THREE.Vector3(0, 1.2, 0));
          makeTracer(start, player.pos.clone().add(new THREE.Vector3((Math.random() - .5) * 1.8, (Math.random() - .5) * 1.3, 0)));
          tone(78, .07, 'square', .009);
        }
      } else {
        enemy.root.position.x = enemy.baseX + Math.sin(elapsed * .34 + enemy.walkSeed) * .55;
        enemy.root.position.z = enemy.baseZ + Math.cos(elapsed * .27 + enemy.walkSeed) * .5;
      }
    }
    for (let i = 0; i < allies.length; i++) {
      const ally = allies[i]; if (!ally.alive) continue;
      const tx = player.pos.x + (i % 2 ? 2.4 : -2.4), tz = player.pos.z + 3.2 + (i % 2) * 1.6;
      const dx = tx - ally.root.position.x, dz = tz - ally.root.position.z, d = Math.hypot(dx, dz);
      if (d > 1) { ally.root.position.x += dx / d * dt * .8; ally.root.position.z += dz / d * dt * .8; ally.root.rotation.y = Math.atan2(-dx, -dz); }
    }
    const objectiveDist = Math.hypot(player.pos.x, player.pos.z + 53);
    if (objectiveDist < 7 && !objectiveCaptured) {
      objectiveProgress = Math.min(100, objectiveProgress + dt * 13);
      if (objectiveProgress >= 100) {
        objectiveCaptured = true; scoreBlue++;
        $('#objectiveText').textContent = 'SETOR CONQUISTADO';
        $('#centerMessage').innerHTML = '<span>OBJETIVO CAPTURADO</span><b>VOCÊ MUDOU O CURSO DA BATALHA</b>';
      }
    } else if (!objectiveCaptured) $('#objectiveText').textContent = objectiveDist < 17 ? 'AVANCE ATÉ A IGREJA' : 'CAPTURE A IGREJA';
    if (elapsed - player.damageAt > 5 && player.hp < 100 && Math.random() < dt * .22) { player.hp = Math.min(100, player.hp + 1); updateHud(); }
    smoke.forEach((s, i) => { s.mesh.position.y = 8 + i * 1.35 + (elapsed * .4 + i) % 3; s.mesh.position.x += Math.sin(elapsed * .4 + i) * dt * .12; });
    const ring = scene.children.find(o => o.geometry?.type === 'RingGeometry');
    if (ring) { ring.material.opacity = .45 + Math.sin(elapsed * 2) * .2; ring.scale.setScalar(1 + Math.sin(elapsed * 2) * .035); }
    for (let i = tracers.length - 1; i >= 0; i--) {
      const tracer = tracers[i]; tracer.life -= dt; tracer.line.material.opacity = Math.max(0, tracer.life / .12);
      if (tracer.life <= 0) { scene.remove(tracer.line); tracer.line.geometry.dispose(); tracer.line.material.dispose(); tracers.splice(i, 1); }
    }
    for (const [id, remote] of remotePlayers) if (now - remote.lastSeen > 5000) { scene.remove(remote.root); remotePlayers.delete(id); }
    if (channel && Math.floor(elapsed * 8) !== Math.floor((elapsed - dt) * 8)) broadcast();
    if (Math.floor(elapsed * 2) !== Math.floor((elapsed - dt) * 2)) updateHud();
    $('#hud').style.filter = elapsed - player.damageAt < .2 ? `sepia(${Math.max(0, 1 - (elapsed - player.damageAt) * 5)}) saturate(1.3)` : 'none';
  }
}
function frame(now) {
  requestAnimationFrame(frame); const dt = Math.min(.05, (now - lastTime) / 1000); lastTime = now;
  update(dt, now); renderer.render(scene, camera);
}
requestAnimationFrame(frame);

for (const button of document.querySelectorAll('.mode-card')) {
  button.addEventListener('click', () => {
    selectedMode = button.dataset.mode;
    document.querySelectorAll('.mode-card').forEach(card => card.classList.toggle('selected', card === button));
    $('#lobbyHint').hidden = selectedMode !== 'multi';
  });
}
$('#deploy').addEventListener('click', deploy);
$('#soundToggle').addEventListener('click', () => {
  audioOn = !audioOn; $('#soundLabel').textContent = audioOn ? 'SOM LIGADO' : 'SOM DESLIGADO';
  $('#soundToggle').setAttribute('aria-pressed', String(audioOn)); if (audioOn) tone(520);
});
$('#resume').addEventListener('click', () => setPaused(false));
$('#exitGame').addEventListener('click', () => {
  started = false; paused = false; document.exitPointerLock?.();
  $('#hud').hidden = true; $('#hero').hidden = false; $('#shell').classList.remove('in-game');
});
$('#touchFire').addEventListener('pointerdown', event => { event.preventDefault(); fire(); });
$('#touchReload').addEventListener('pointerdown', event => { event.preventDefault(); beginReload(); });
const stick = $('#touchStick');
let stickPointer = null;
stick.addEventListener('pointerdown', event => { event.preventDefault(); stickPointer = event.pointerId; stick.setPointerCapture(stickPointer); });
stick.addEventListener('pointermove', event => {
  if (event.pointerId !== stickPointer) return;
  const rect = stick.getBoundingClientRect(), dx = event.clientX - (rect.left + rect.width / 2), dy = event.clientY - (rect.top + rect.height / 2);
  const length = Math.max(1, Math.hypot(dx, dy)), scale = Math.min(1, 29 / length);
  touchMove.x = dx / 29 * scale; touchMove.y = dy / 29 * scale;
  stick.firstElementChild.style.transform = `translate(${touchMove.x * 26}px, ${touchMove.y * 26}px)`;
});
const clearStick = () => { stickPointer = null; touchMove.x = 0; touchMove.y = 0; stick.firstElementChild.style.transform = ''; };
stick.addEventListener('pointerup', clearStick); stick.addEventListener('pointercancel', clearStick);
let lookPointer = null, lastPointerX = 0, lastPointerY = 0;
renderer.domElement.addEventListener('pointerdown', event => {
  if (!started || paused) return;
  if (event.pointerType === 'mouse') { if (document.pointerLockElement === renderer.domElement) fire(); else renderer.domElement.requestPointerLock?.(); }
  else { lookPointer = event.pointerId; lastPointerX = event.clientX; lastPointerY = event.clientY; renderer.domElement.setPointerCapture?.(event.pointerId); }
});
renderer.domElement.addEventListener('pointermove', event => {
  if (!started || paused) return;
  if (document.pointerLockElement === renderer.domElement) {
    player.yaw -= event.movementX * .0022; player.pitch = THREE.MathUtils.clamp(player.pitch - event.movementY * .0022, -1.32, 1.32);
  } else if (event.pointerId === lookPointer) {
    player.yaw -= (event.clientX - lastPointerX) * .006; player.pitch = THREE.MathUtils.clamp(player.pitch - (event.clientY - lastPointerY) * .006, -1.32, 1.32);
    lastPointerX = event.clientX; lastPointerY = event.clientY;
  }
});
renderer.domElement.addEventListener('pointerup', event => { if (event.pointerId === lookPointer) lookPointer = null; });
document.addEventListener('pointerlockchange', () => {
  if (started && !paused && document.pointerLockElement !== renderer.domElement && innerWidth >= 700) setPaused(true);
});
document.addEventListener('keydown', event => {
  if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(event.code)) event.preventDefault();
  keys.add(event.code);
  if (event.code === 'Escape' && started) { event.preventDefault(); setPaused(!paused); }
  if (event.code === 'KeyR') beginReload();
  if (event.code === 'Space') fire();
});
document.addEventListener('keyup', event => keys.delete(event.code));
window.addEventListener('blur', () => keys.clear());
window.addEventListener('beforeunload', () => channel?.postMessage({ type: 'bye', id: clientId }));
window.addEventListener('resize', () => {
  camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight); renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.65));
  document.body.classList.toggle('mobile', innerWidth < 700);
});
document.body.classList.toggle('mobile', innerWidth < 700);

