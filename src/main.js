import * as THREE from 'three'
import { createMaterials } from './world/textures.js'
import { World, SPAWN } from './world/index.js'
import { Environment } from './world/environment.js'
import { Player, DEFAULT_STATS } from './entities/player.js'
import { VehicleManager } from './entities/vehicles.js'
import { NPCManager } from './entities/npcs.js'
import { PoliceSystem } from './entities/police.js'
import { AnimalManager } from './entities/animals.js'
import { Economy } from './systems/economy.js'
import { InteriorSystem } from './systems/interiors.js'
import { AudioFX } from './core/audio.js'
import { clamp, timeString, weatherLabel, fmtBRL, DISTRICTS } from './core/utils.js'

const $ = (id) => document.getElementById(id)
const SAVE_KEY = 'gtaBrasilRealLife.v1'
const QUALITY_KEY = 'gtaBrasilQuality'
const SOUND_KEY = 'gtaBrasilSound'
const TOUCH_KEY = 'gtaBrasilTouch'

const VALID_QUALITY = ['low', 'medium', 'high', 'ultra']
const storedQuality = localStorage.getItem(QUALITY_KEY)
const QUALITY = VALID_QUALITY.includes(storedQuality) ? storedQuality : 'high'
const IS_COARSE = window.matchMedia('(pointer: coarse)').matches
const touchPreference = localStorage.getItem(TOUCH_KEY)

const WEATHER_ICON = { clear: '☀', cloudy: '☁', rain: '🌧', storm: '⛈', fog: '🌫' }
const WEATHER_COLOR = { clear: '#8fd694', cloudy: '#c2cbc5', rain: '#7fb6da', storm: '#e0b25f', fog: '#b8c4c0' }
const TOPICS_TALK = ['chat', 'compliment', 'football', 'district']

let renderer
let scene
let camera
let world
let env
let materials
let player
let vehicles
let npcs
let police
let animals
let economy
let interiors
let audio

let started = false
let paused = false
let helpOpen = false
let phoneOpen = false
let phonePanel = 'home'
let dialogueNpc = null
let lastFrame = performance.now()
let simClock = 0
let autosaveTimer = 0
let previousTimeOfDay = null
let currentDistrict = ''
let districtBannerTimer = 0
let idleAngle = 2.2
let fpsSmoothed = 60
let visualClock = 0

const keys = Object.create(null)
const touchInput = { forward: 0, right: 0, run: false }
let jumpRequested = false
let customWaypoint = null
let messages = []
let initialSavePresent = false
let freshPlayer = null
let freshEconomy = null
let bootError = null

const tmpVec = new THREE.Vector3()
const mapBounds = { minX: -1060, maxX: 1060, minZ: -1080, maxZ: 980 }

// ---------------------------------------------------------------------------
// bootstrap
// ---------------------------------------------------------------------------
async function boot() {
  try {
    setupRenderer()
    await paintFrame()

    setProgress(12, 'Preparando o pôster da cidade...')
    materials = createMaterials()
    await paintFrame()

    setProgress(26, 'Construindo ruas, calçadas e a orla...')
    env = new Environment(scene, renderer, QUALITY)
    world = new World(scene, materials, QUALITY)
    world.env = env
    world.build()
    await paintFrame()

    setProgress(52, 'Levantando os prédios e o morro...')
    await paintFrame()

    setProgress(64, 'Acordando os moradores...')
    player = new Player(scene, world)
    player.camYaw = 0
    player.camPitch = 0.2
    vehicles = new VehicleManager(scene, world, player, camera)
    npcs = new NPCManager(scene, world, player, QUALITY)
    animals = new AnimalManager(scene, world, player)
    police = new PoliceSystem(scene, world, player, vehicles)
    vehicles.npcManager = npcs
    await paintFrame()

    setProgress(78, 'Abrindo o comércio e os interiores...')
    economy = new Economy(scene, world, player, npcs)
    interiors = new InteriorSystem(scene, renderer, world, player, economy, vehicles)
    interiors.cameraRef = camera
    audio = new AudioFX()
    initialSavePresent = !!readSave()
    freshPlayer = {
      inventory: JSON.parse(JSON.stringify(player.inventory)),
      clothes: player.clothes,
      money: player.money,
      bank: player.bank,
    }
    freshEconomy = JSON.parse(JSON.stringify(economy.serialize()))
    seedMessages()
    wireEvents()
    bindUI()
    applyQualityLabels()
    await paintFrame()

    setProgress(92, 'Ligando o asfalto e o sinal...')
    renderer.compile(scene, camera)
    await paintFrame()

    setProgress(100, 'Tudo pronto. A cidade espera por você.')
    env.setWeather('clear', true)
    previousTimeOfDay = env.timeOfDay
    updateHUD(true)
    drawMinimap()
    renderer.render(scene, camera)
    await paintFrame()

    $('loading').classList.add('hidden')
    $('start').classList.remove('hidden')
    $('btn-continue').classList.toggle('hidden', !initialSavePresent)
    $('gpu-note').textContent = 'Pronto para jogar · ' + new Date().toLocaleDateString('pt-BR')
    // Debug/inspection handle used by automated verification and curious players.
    window.__gta = {
      renderer, scene, camera, world, env, player, vehicles, npcs, police, animals, economy, interiors, audio,
      get state() { return { started, paused, helpOpen, phoneOpen, district: currentDistrict, fps: Math.round(fpsSmoothed) } },
      startGame, resetProgress, saveGame, loadGame, interact, openPhone, closePhone, togglePause, notify,
      teleport(x, z) {
        player.pos.set(x, world.groundHeight(x, z), z)
        player.vel.set(0, 0, 0)
        updateHUD(true)
        drawMinimap(true)
      },
    }
    requestAnimationFrame(frame)
  } catch (err) {
    console.error(err)
    bootError = err
    setProgress(100, 'Erro ao carregar o mundo: ' + (err?.message || err))
    const hint = document.querySelector('.loading-hint')
    if (hint) hint.textContent = 'Abra o console do navegador para ver os detalhes técnicos.'
  }
}

function setupRenderer() {
  const canvas = $('game')
  renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: QUALITY !== 'low',
    powerPreference: 'high-performance',
    stencil: false,
  })
  const dpr = window.devicePixelRatio || 1
  const maxRatio = QUALITY === 'ultra' ? 2 : QUALITY === 'high' ? 1.5 : QUALITY === 'medium' ? 1.2 : 1
  renderer.setPixelRatio(Math.min(dpr, maxRatio))
  renderer.setSize(window.innerWidth, window.innerHeight, false)
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.03
  renderer.shadowMap.enabled = QUALITY !== 'low'
  renderer.shadowMap.type = THREE.PCFSoftShadowMap
  renderer.setClearColor('#bfd3dc')

  scene = new THREE.Scene()
  scene.background = new THREE.Color('#a9c3ce')
  camera = new THREE.PerspectiveCamera(58, window.innerWidth / window.innerHeight, 0.12, 4200)
  camera.position.set(8, 7, 655)
  camera.lookAt(8, 2, 620)

  window.addEventListener('resize', onResize)
  canvas.addEventListener('contextmenu', (e) => e.preventDefault())
}

function onResize() {
  if (!renderer || !camera) return
  camera.aspect = window.innerWidth / window.innerHeight
  camera.updateProjectionMatrix()
  renderer.setSize(window.innerWidth, window.innerHeight, false)
}

function setProgress(pct, text) {
  const fill = $('loading-fill')
  if (fill) fill.style.width = Math.max(4, pct) + '%'
  const t = $('loading-text')
  if (t && text) t.textContent = text
}

function paintFrame() {
  return new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))
}

// ---------------------------------------------------------------------------
// game state
// ---------------------------------------------------------------------------
function startGame(fromSave) {
  if (!world || !player) return
  started = true
  paused = false
  helpOpen = false
  phoneOpen = false
  $('start').classList.add('hidden')
  $('loading').classList.add('hidden')
  $('hud').classList.remove('hidden')
  $('phone').classList.add('hidden')
  $('dialogue').classList.add('hidden')
  $('fishing').classList.add('hidden')
  $('pause').classList.add('hidden')
  $('help').classList.add('hidden')
  document.body.classList.remove('is-loading')
  audio.init()
  audio.setMuted(localStorage.getItem(SOUND_KEY) === '0')
  updateTouchVisibility()
  previousTimeOfDay = env.timeOfDay
  currentDistrict = ''
  updateDistrict(true)
  updateHUD(true)
  drawMinimap()
  notify(fromSave ? 'Jogo carregado. Bem-vindo de volta à cidade.' : 'Bem-vindo ao GTA BRASIL REAL LIFE. Explore, trabalhe e sobreviva.', 'success')
  if (fromSave) awaitishFade()
}

function awaitishFade() {
  const fade = $('fade')
  if (!fade) return
  fade.classList.add('on')
  setTimeout(() => fade.classList.remove('on'), 260)
}

function readSave() {
  try {
    const raw = localStorage.getItem(SAVE_KEY)
    if (!raw) return null
    const data = JSON.parse(raw)
    if (!data || data.version !== 1) return null
    return data
  } catch (err) {
    console.warn('Save inválido', err)
    return null
  }
}

function saveGame(announce = true) {
  if (!started || !player) return
  const data = {
    version: 1,
    savedAt: Date.now(),
    player: player.serialize(),
    economy: economy.serialize(),
    vehicles: vehicles.serialize(),
    env: { timeOfDay: env.timeOfDay, weather: env.weather },
    quality: QUALITY,
    district: currentDistrict,
  }
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(data))
    if (announce) notify('Jogo salvo com sucesso.', 'success')
    $('btn-continue').classList.remove('hidden')
    initialSavePresent = true
  } catch (err) {
    if (announce) notify('Não foi possível salvar neste navegador.', 'danger')
    console.warn(err)
  }
}

function loadGame() {
  const data = readSave()
  if (!data) return false
  if (data.player) player.load(data.player)
  if (data.economy) economy.load(data.economy)
  if (data.env) {
    if (typeof data.env.timeOfDay === 'number') env.timeOfDay = data.env.timeOfDay
    if (data.env.weather) env.setWeather(data.env.weather, true)
  }
  if (data.vehicles && Array.isArray(data.vehicles.parked)) {
    for (const saved of data.vehicles.parked) {
      const v = vehicles.parked.find(p => p.id === saved.id) ||
        vehicles.parked.find(p => p.owned && saved.owned) ||
        (saved.id === vehicles.boat?.id ? vehicles.boat : null)
      if (!v) continue
      if (typeof saved.fuel === 'number') v.fuel = saved.fuel
      if (typeof saved.damage === 'number') v.damage = saved.damage
      if (typeof saved.heading === 'number') v.heading = saved.heading
    }
  }
  if (!player.adoptedPet && data.player?.adoptedPet) player.adoptedPet = data.player.adoptedPet
  return true
}

function resetProgress() {
  localStorage.removeItem(SAVE_KEY)
  initialSavePresent = false
  $('btn-continue').classList.add('hidden')
  if (phoneOpen) closePhone()
  if (dialogueNpc) closeDialogue()
  if (interiors?.active) interiors.exit()
  if (vehicles?.active) vehicles.exit()
  police?.clearUnits()

  player.pos.set(SPAWN.x, world.groundHeight(SPAWN.x, SPAWN.z), SPAWN.z)
  player.vel.set(0, 0, 0)
  player.stats = { ...DEFAULT_STATS }
  player.money = freshPlayer.money
  player.bank = freshPlayer.bank
  player.inventory = JSON.parse(JSON.stringify(freshPlayer.inventory))
  player.clothes = freshPlayer.clothes
  player.wanted = 0
  player.adoptedPet = null
  player.setClothing(player.clothes)
  player.camYaw = 0
  player.camPitch = 0.2
  player.hidden = false
  player.mesh.visible = true

  economy.load(JSON.parse(JSON.stringify(freshEconomy)))
  economy.activeJob = null
  economy.objective = null
  economy.racing = false
  economy.raceTimer = 0
  economy.deliveryStage = 0
  economy.fishing.active = false
  economy.clearObjective()

  env.timeOfDay = 17.18
  env.setWeather('clear', true)
  previousTimeOfDay = env.timeOfDay
  customWaypoint = null
  currentDistrict = ''
  seedMessages()
  $('fishing').classList.add('hidden')
  updateDistrict(true)
  updateHUD(true)
  drawMinimap()
  notify('Novo jogo iniciado. Boa sorte, carioca.', 'success')
}

// ---------------------------------------------------------------------------
// main loop
// ---------------------------------------------------------------------------
function frame(now) {
  if (bootError) return
  requestAnimationFrame(frame)
  const rawDt = Math.min(0.06, Math.max(0.0001, (now - lastFrame) / 1000))
  lastFrame = now
  visualClock += rawDt
  fpsSmoothed += (1 / rawDt - fpsSmoothed) * 0.03
  if (!started) {
    idleScene(rawDt)
    return
  }
  if (paused || helpOpen) {
    updateHUD()
    renderer.render(scene, camera)
    return
  }

  const dt = rawDt
  const input = readInput()
  simClock += dt

  env.update(dt, camera, player.pos)
  checkDayRollover()
  world.update(dt, simClock, env, player.pos)

  if (interiors.active) {
    interiors.update(dt, input)
    economy.update(dt, env, vehicles)
    renderer.render(interiors.scene, camera)
  } else {
    if (!vehicles.active) player.update(dt, input, world, env, camera)
    vehicles.update(dt, input)
    npcs.update(dt, env, player)
    animals.update(dt, env)
    police.update(dt)
    economy.update(dt, env, vehicles)
    renderer.render(scene, camera)
  }

  audio.update(dt, env, player.wanted)
  updateDistrict(false)
  updateInteractionPrompt()
  updateHUD()
  updateFishingUI()
  updatePhoneLive()
  drawMinimap()
  updateWeatherLayer()

  autosaveTimer += dt
  if (autosaveTimer > 30) {
    autosaveTimer = 0
    saveGame(false)
  }
}

function idleScene(dt) {
  if (!player || !world) return
  idleAngle += dt * 0.055
  const cx = SPAWN.x + Math.sin(idleAngle) * 23
  const cz = SPAWN.z + Math.cos(idleAngle) * 20 + 4
  camera.position.set(cx, 8.5 + Math.sin(idleAngle * 1.7) * 1.6, cz)
  camera.lookAt(SPAWN.x, 2.2, SPAWN.z - 6)
  env?.update(dt, camera, player.pos)
  world.update(dt, simClock, env, player.pos)
  npcs?.update(dt, env, player)
  animals?.update(dt, env)
  vehicles?.update(dt, zeroInput())
  renderer.render(scene, camera)
}

function zeroInput() {
  return { forward: 0, right: 0, run: false, jump: false, handbrake: false }
}

function readInput() {
  if (!started || paused || helpOpen || phoneOpen || dialogueNpc || economy?.fishing.active) return zeroInput()
  const fwd = (keys.KeyW || keys.ArrowUp ? 1 : 0) - (keys.KeyS || keys.ArrowDown ? 1 : 0)
  const side = (keys.KeyD || keys.ArrowRight ? 1 : 0) - (keys.KeyA || keys.ArrowLeft ? 1 : 0)
  const forward = clamp(fwd + touchInput.forward, -1, 1)
  const right = clamp(side + touchInput.right, -1, 1)
  const jump = !!keys.Space || jumpRequested
  jumpRequested = false
  return {
    forward,
    right,
    run: !!(keys.ShiftLeft || keys.ShiftRight || touchInput.run),
    jump,
    handbrake: !!keys.Space,
  }
}

function checkDayRollover() {
  if (previousTimeOfDay === null) { previousTimeOfDay = env.timeOfDay; return }
  if (env.timeOfDay < previousTimeOfDay - 12) {
    economy.onNewDay(economy.day + 1)
    addMessage('Diário da Cidade', `Dia ${economy.day} começou. O aluguel foi debitado e os imóveis renderam.`)
    notify(`Dia ${economy.day}. Um novo dia na cidade.`, 'info')
  }
  previousTimeOfDay = env.timeOfDay
}

// ---------------------------------------------------------------------------
// interaction
// ---------------------------------------------------------------------------
function nearFuelSpot() {
  if (!world.fuelSpots) return false
  return world.fuelSpots.some(s => Math.hypot(player.pos.x - s.x, player.pos.z - s.z) < 7)
}

function isFishingSpot() {
  const pier = Math.hypot(player.pos.x - 150, player.pos.z - 832) < 16
  const lake = Math.hypot(player.pos.x + 330, player.pos.z - 340)
  return pier || (lake > 92 && lake < 126 && !world.isWater(player.pos.x, player.pos.z))
}

function nearestDoor() {
  let best = null, bd = 4.2
  for (const d of (world.doors || [])) {
    const dist = Math.hypot(player.pos.x - d.x, player.pos.z - d.z)
    if (dist < bd) { bd = dist; best = d }
  }
  return best
}

function getInteraction() {
  if (!started || paused || helpOpen || phoneOpen || dialogueNpc || economy.fishing.active) return null
  if (interiors.active) {
    const i = interiors.findInteraction()
    return i ? { type: 'interior', label: i.label } : null
  }
  if (vehicles.active) {
    return nearFuelSpot()
      ? { type: 'fuel', label: 'Abastecer veículo' }
      : { type: 'exitVehicle', label: 'Sair do veículo' }
  }
  const door = nearestDoor()
  if (door) return { type: 'door', door, label: door.label || `Entrar — ${door.name}` }
  const npc = npcs.nearestTalkable(player.pos, 3.1)
  if (npc) return { type: 'npc', npc, label: `Conversar com ${npc.identity.name}` }
  if (nearFuelSpot()) {
    const v = vehicles.getNearbyVehicle(player.pos, 6)
    if (v) return { type: 'fuel', label: 'Abastecer veículo' }
  }
  const vehicle = vehicles.getNearbyVehicle(player.pos, 4.6)
  if (vehicle) return { type: 'vehicle', vehicle, label: `Entrar — ${vehicle.name}` }
  const animal = animals.nearest(player.pos, 3.2)
  if (animal) {
    if (animal.kind === 'dog' && !animal.adopted) return { type: 'adopt', animal, label: `Adotar ${animal.name || 'o cachorro'}` }
    return { type: 'feed', animal, label: `Alimentar ${animal.name || 'o animal'}` }
  }
  if (isFishingSpot()) return { type: 'fishing', label: 'Pescar' }
  return null
}

function interact() {
  if (!started || paused || helpOpen || phoneOpen || dialogueNpc) return
  if (economy.fishing.active) return
  if (interiors.active) {
    interiors.interact()
    updateHUD(true)
    return
  }
  if (vehicles.active) {
    if (nearFuelSpot()) {
      const res = vehicles.refuel()
      if (!res.ok && res.message) notify(res.message, 'danger')
      audio.click()
    } else {
      vehicles.exit()
    }
    return
  }
  const interaction = getInteraction()
  if (!interaction) return
  audio.click()
  switch (interaction.type) {
    case 'door': {
      if (vehicles.active) vehicles.exit()
      interiors.enter(interaction.door)
      break
    }
    case 'npc': {
      openDialogue(interaction.npc)
      break
    }
    case 'vehicle': {
      vehicles.enter(interaction.vehicle)
      break
    }
    case 'adopt': {
      animals.adopt(interaction.animal)
      break
    }
    case 'feed': {
      animals.feed(interaction.animal)
      break
    }
    case 'fishing': {
      economy.fishing.active = false
      economy.startFishing()
      break
    }
    case 'fuel': {
      const res = vehicles.refuel()
      if (!res.ok && res.message) notify(res.message, 'danger')
      break
    }
  }
}

function updateInteractionPrompt() {
  const prompt = $('context-prompt')
  const label = $('context-label')
  const interaction = getInteraction()
  if (!interaction) {
    prompt.classList.add('hidden')
    return
  }
  prompt.classList.remove('hidden')
  label.textContent = interaction.label
}

// ---------------------------------------------------------------------------
// dialogue
// ---------------------------------------------------------------------------
function openDialogue(npc) {
  if (!npc) return
  dialogueNpc = npc
  npcs.startTalk(npc)
  const id = npc.identity
  $('dialogue').classList.remove('hidden')
  $('dialogue-avatar').textContent = id.female ? '👩' : '🧑'
  $('dialogue-name').textContent = id.name
  $('dialogue-meta').textContent = `${id.age} anos · ${id.job} · ${id.district}`
  $('dialogue-text').textContent = firstLine(npc)
  $('dialogue-affinity').textContent = `Afinidade ${id.memory.affinity}`
  audio.ui()
}

function firstLine(npc) {
  const id = npc.identity
  const met = id.memory.met > 1
  if (met) return `Ah, você de novo! ${id.traits[0][0].toUpperCase()}${id.traits[0].slice(1)} do jeito que é, hein. O que manda hoje?`
  const options = [
    `E aí, irmão. Tô só de passagem por ${id.district}. Você é daqui?`,
    `Boa tarde! ${id.mood[0].toUpperCase()}${id.mood.slice(1)} hoje, mas a cidade não para, né?`,
    `Opa. Tudo certo? Sou ${id.job.toLowerCase()} e moro no ${id.district}. Conhece a área?`,
    `Fala, mano. Se segura: o dia hoje tá puxado. Quer trocar uma ideia?`,
  ]
  return options[Math.floor(Math.random() * options.length)]
}

function talkTopic(topic) {
  const npc = dialogueNpc
  if (!npc) return
  const id = npc.identity
  const mem = id.memory
  let line = ''
  if (topic === 'chat') {
    const lines = [
      `Cara, o ${id.district} tá mudando demais. Antes era tudo mato, hoje tem prédio até no céu.`,
      `Meu sonho é ${id.dream}. Um dia eu chego lá, pode crer.`,
      `Hoje eu acordei às ${timeString(id.schedule.wake)} e já saí correndo. Vida de ${id.job.toLowerCase()} não é fácil.`,
      `Você sabia que eu sou ${id.team} desde criança? Minha família inteira.`,
      `Tô pensando em pedir um açaí depois do trabalho. Aqui perto tem um que é uma beleza.`,
      `O trânsito na Avenida Atlântica hoje tá um caos. Melhor andar de metrô.`,
    ]
    line = lines[Math.floor(Math.random() * lines.length)]
    mem.affinity += 1
  } else if (topic === 'compliment') {
    const lines = [
      'Ô, valeu mesmo! Você tem bom gosto, hein. A autoestima agradece.',
      'Tô precisando ouvir isso hoje. Obrigado, de verdade.',
      'Hahaha, para! Mas confessa: eu sou simpático mesmo.',
    ]
    line = lines[Math.floor(Math.random() * lines.length)]
    mem.affinity += 3
    player.addStat('mood', 3)
  } else if (topic === 'football') {
    const lines = [
      `Futebol? Só ${id.team}. Domingo tem jogo e eu já separei a camisa.`,
      `Nem me fala do ${id.team}. O juiz roubou a gente naquele clássico.`,
      `Se o ${id.team} ganhar o campeonato, eu prometo que pago uma rodada de açaí pro pessoal.`,
      `Eu jogo de lateral na pelada do bairro. Sou ruim, mas tenho raça.`,
    ]
    line = lines[Math.floor(Math.random() * lines.length)]
    mem.affinity += 2
  } else if (topic === 'district') {
    const lines = [
      `O ${id.district} é bom demais. Tem padaria na esquina, vizinho fofoqueiro e tudo.`,
      `Se você for pro centro, cuidado com o trânsito e com os guardinhas.`,
      `Aqui perto tem o Mercado Popular. O pão de queijo da Padaria Pão de Ouro é patrimônio nacional.`,
      `Dizem que a vista lá do morro é a mais bonita da cidade. Mas não vá de noite sozinho, tá?`,
    ]
    line = lines[Math.floor(Math.random() * lines.length)]
    mem.affinity += 1
  }
  mem.lastTopic = topic
  npc.mood = mem.affinity > 12 ? 'animado' : npc.mood
  $('dialogue-text').textContent = line
  $('dialogue-affinity').textContent = `Afinidade ${mem.affinity}`
  audio.ui()
}

function closeDialogue() {
  if (!dialogueNpc) return
  npcs.endTalk()
  dialogueNpc = null
  $('dialogue').classList.add('hidden')
}

// ---------------------------------------------------------------------------
// phone + UI lists
// ---------------------------------------------------------------------------
function openPhone(panel = 'home') {
  if (!started || paused || helpOpen) return
  if (dialogueNpc) closeDialogue()
  phoneOpen = true
  phonePanel = panel
  $('phone').classList.remove('hidden')
  switchPhonePanel(panel)
  refreshPhone()
  audio.ui()
}

function closePhone() {
  phoneOpen = false
  $('phone').classList.add('hidden')
}

function togglePhone() {
  if (!started || paused || helpOpen) return
  if (phoneOpen) closePhone()
  else openPhone('home')
}

function switchPhonePanel(panel) {
  phonePanel = panel
  const titles = { home: 'Início', map: 'Mapa', bank: 'Banco Verde', jobs: 'Trabalhos', properties: 'Imóveis', messages: 'Mensagens', settings: 'Ajustes' }
  $('phone-app-title').textContent = titles[panel] || 'Início'
  document.querySelectorAll('.phone-panel').forEach(p => {
    p.classList.toggle('hidden', p.dataset.panel !== panel)
  })
  document.querySelectorAll('.phone-nav button').forEach(b => {
    b.classList.toggle('active', b.dataset.tab === panel)
  })
  if (panel === 'map') drawPhoneMap()
  refreshPhone()
}

function refreshPhone() {
  if (!player) return
  $('phone-cash').textContent = fmtBRL(player.money)
  $('phone-bank').textContent = fmtBRL(player.bank)
  $('bank-balance').textContent = fmtBRL(player.bank)
  $('bank-cash').textContent = fmtBRL(player.money)
  $('phone-time').textContent = env?.timeString || '17:00'
  $('phone-battery').textContent = '100%'
  $('set-first-person').checked = !!player.firstPerson
  $('set-sound').checked = localStorage.getItem(SOUND_KEY) !== '0'
  $('set-touch').checked = !$('touch-ui').classList.contains('hidden')
  if (phonePanel === 'settings') {
    $('set-quality').value = QUALITY
    $('set-quality-label').textContent = qualityName(QUALITY)
  }
  if (phonePanel === 'jobs') renderJobs()
  if (phonePanel === 'properties') renderProperties()
  if (phonePanel === 'messages') renderMessages()
  if (phonePanel === 'home') renderHomeStatus()
  if (phonePanel === 'map') drawPhoneMap()
}

function renderHomeStatus() {
  const s = player.stats
  const rows = [
    ['Fome', Math.round(s.hunger)], ['Sede', Math.round(s.thirst)],
    ['Energia', Math.round(s.energy)], ['Higiene', Math.round(s.hygiene)],
    ['Saúde', Math.round(s.health)], ['Humor', Math.round(s.mood)],
    ['Físico', Math.round(s.fitness)], ['Procurado', player.wanted + '★'],
  ]
  $('phone-status-list').innerHTML = rows.map(([k, v]) => `<div>${k}<b>${v}</b></div>`).join('')
  const district = DISTRICTS.find(d => d.id === currentDistrict)
  $('phone-tip').textContent = `Você está em ${district?.short || 'Copacabana'}, Dia ${economy?.day || 1}. Press E perto de portas, carros e pessoas.`
}

function renderJobs() {
  const list = $('jobs-list')
  if (!economy) return
  list.innerHTML = economy.jobs.map(job => {
    const active = economy.activeJob?.id === job.id
    const disabled = economy.activeJob && !active
    return `<div class="list-item">
      <div class="list-icon">${job.icon}</div>
      <div class="list-body"><b>${job.name}</b><p>${job.desc}</p><span class="list-tag">Nível ${job.level} · XP ${job.xp}/${job.level * 100} · base ${fmtBRL(job.base)}</span></div>
      <button data-job="${job.id}" class="${active ? 'owned' : ''}" ${disabled || active ? 'disabled' : ''}>${active ? 'Ativo' : 'Aceitar'}</button>
    </div>`
  }).join('')
  list.querySelectorAll('[data-job]').forEach(btn => {
    btn.addEventListener('click', () => {
      const res = economy.startJob(btn.dataset.job)
      if (!res.ok && res.message) notify(res.message, 'danger')
      refreshPhone()
    })
  })
  $('btn-cancel-job').classList.toggle('hidden', !economy.activeJob)
}

function renderProperties() {
  const list = $('properties-list')
  if (!economy) return
  list.innerHTML = economy.properties.map(p => `<div class="list-item">
    <div class="list-icon">${p.icon}</div>
    <div class="list-body"><b>${p.name}</b><p>${p.desc}</p><span class="list-tag">${p.owned ? 'Seu imóvel' : 'À venda'} · renda ${fmtBRL(p.income)}/dia</span></div>
    <button data-property="${p.id}" class="${p.owned ? 'owned' : ''}" ${p.owned ? 'disabled' : ''}>${p.owned ? 'Seu' : fmtBRL(p.price)}</button>
  </div>`).join('')
  list.querySelectorAll('[data-property]').forEach(btn => {
    btn.addEventListener('click', () => {
      const res = economy.buyProperty(btn.dataset.property)
      if (!res.ok) notify(res.message || 'Não foi possível comprar.', 'danger')
      else {
        const prop = economy.properties.find(p => p.id === btn.dataset.property)
        addMessage('Imobiliária Carioca', `Parabéns pela compra: ${prop?.name || 'seu novo imóvel'}. O rendimento cai todo dia no banco.`)
      }
      refreshPhone()
      audio.money()
    })
  })
}

function renderMessages() {
  $('messages-list').innerHTML = messages.map(m => `<div class="message-item ${m.unread ? 'unread' : ''}">
    <header><span>${m.from}</span><span>${m.time}</span></header><p>${m.text}</p>
  </div>`).join('')
  for (const m of messages) m.unread = false
}

function addMessage(from, text) {
  messages.unshift({ from, text, time: env?.timeString || timeString(17), unread: true })
  messages = messages.slice(0, 24)
  if (phoneOpen && phonePanel === 'messages') renderMessages()
}

function seedMessages() {
  messages = [
    { from: 'Banco Verde', text: 'Sua conta está ativa. Use o app para depositar, sacar e pagar com PIX.', time: '09:12', unread: true },
    { from: 'Dona Neide', text: 'Rapaz, aparece aqui em casa um dia desses. Tô fazendo um bolo de milho.', time: '11:40', unread: true },
    { from: 'RangoJá', text: 'Tem entrega esperando por você. Aceite o trabalho no app Trabalhos e faça seu dinheiro.', time: '13:05', unread: true },
  ]
}

function updatePhoneLive() {
  if (!phoneOpen) return
  if (!env) return
  $('phone-time').textContent = env.timeString
  $('bank-balance').textContent = fmtBRL(player.bank)
  $('bank-cash').textContent = fmtBRL(player.money)
  $('phone-cash').textContent = fmtBRL(player.money)
  $('phone-bank').textContent = fmtBRL(player.bank)
  if (phonePanel === 'map') drawPhoneMap()
}

// ---------------------------------------------------------------------------
// HUD
// ---------------------------------------------------------------------------
function updateHUD(force = false) {
  if (!started || !env) return
  $('hud-clock').textContent = env.timeString
  $('hud-day').textContent = `Dia ${economy.day}`
  $('hud-weather').textContent = `${WEATHER_ICON[env.weather] || '☀'} ${weatherLabel(env.weather)}`
  $('hud-weather').style.color = WEATHER_COLOR[env.weather] || '#fff'

  const district = DISTRICTS.find(d => d.id === currentDistrict)
  $('hud-district').textContent = district ? district.name : 'Copacabana'
  $('hud-cash').textContent = fmtBRL(player.money)
  $('hud-bank').textContent = fmtBRL(player.bank)

  for (const key of ['hunger', 'thirst', 'energy', 'hygiene', 'health', 'mood', 'fitness']) {
    const value = Math.round(player.stats[key] ?? 0)
    const bar = $(`stat-${key}`)
    const label = $(`stat-${key}-value`)
    if (bar) {
      bar.style.width = clamp(value, 0, 100) + '%'
      bar.classList.toggle('low', value < 25)
    }
    if (label) label.textContent = value
  }

  renderWanted()
  updateObjectiveCard()
  updateMissionBanner()
  updateSpeedo()

  if (paused) renderPauseStats()
}

function renderWanted() {
  const el = $('hud-wanted')
  const stars = player.wanted || 0
  if (el.children.length !== 5) {
    el.innerHTML = '<span class="star">★</span>'.repeat(5)
  }
  Array.from(el.children).forEach((s, i) => s.classList.toggle('on', i < stars))
}

function updateObjectiveCard() {
  const title = $('objective-title')
  const dist = $('objective-dist')
  const obj = economy?.objective || (customWaypoint ? { ...customWaypoint, label: 'Ponto marcado' } : null)
  if (!obj) {
    title.textContent = 'Explore a cidade'
    const d = world.nearestLandmark(player.pos.x, player.pos.z)
    dist.textContent = d ? `Próximo: ${d.name}` : 'Sem objetivo ativo'
    return
  }
  title.textContent = obj.label || 'Objetivo'
  const meters = Math.round(Math.hypot(player.pos.x - obj.x, player.pos.z - obj.z))
  dist.textContent = `${meters} m de distância`
}

function updateMissionBanner() {
  const banner = $('mission-banner')
  if (economy?.activeJob) {
    let extra = ''
    if (economy.activeJob.id === 'corrida') extra = ` · ${Math.ceil(economy.raceTimer)}s`
    banner.textContent = `${economy.activeJob.icon} ${economy.activeJob.name}${extra}`
    banner.classList.remove('hidden')
  } else {
    banner.classList.add('hidden')
  }
}

function updateSpeedo() {
  const speedo = $('speedo')
  if (!vehicles?.active) {
    speedo.classList.add('hidden')
    return
  }
  speedo.classList.remove('hidden')
  const v = vehicles.active
  $('vehicle-name').textContent = v.name || 'Veículo'
  $('speed-value').textContent = Math.round(vehicles.getSpeedKmh())
  $('fuel-fill').style.width = clamp((v.fuel / 45) * 100, 0, 100) + '%'
}

function updateDistrict(force) {
  if (!world || !player) return
  const id = world.getDistrict(player.pos.x, player.pos.z)
  if (!force && id === currentDistrict) return
  currentDistrict = id
  const d = DISTRICTS.find(x => x.id === id)
  if (!d) return
  $('hud-district').textContent = d.name
  const banner = $('location-banner')
  banner.innerHTML = `<span>Bairro</span><b>${d.short}</b>`
  banner.classList.remove('hidden')
  // restart CSS animation
  banner.style.animation = 'none'
  void banner.offsetWidth
  banner.style.animation = ''
  districtBannerTimer = 3.4
  $('hud-district').style.color = d.color
  if (force) return
}

function updateWeatherLayer() {
  if (!env) return
  const rain = $('weather-layer')
  rain.style.opacity = String(clamp(env.rainAmount * 0.9, 0, 0.9))
}

function notify(text, kind = 'info') {
  const wrap = $('notifications')
  if (!wrap) return
  const el = document.createElement('div')
  el.className = `notification ${kind}`
  el.textContent = text
  wrap.prepend(el)
  while (wrap.children.length > 5) wrap.lastElementChild.remove()
  setTimeout(() => {
    el.classList.add('out')
    setTimeout(() => el.remove(), 320)
  }, 4200)
}

// ---------------------------------------------------------------------------
// maps
// ---------------------------------------------------------------------------
function mapPoint(x, z, w, h) {
  return {
    x: (x - mapBounds.minX) / (mapBounds.maxX - mapBounds.minX) * w,
    y: (z - mapBounds.minZ) / (mapBounds.maxZ - mapBounds.minZ) * h,
  }
}

function drawMap(ctx, w, h, phone = false) {
  const scale = w / 220
  ctx.clearRect(0, 0, w, h)
  ctx.fillStyle = phone ? '#0f1b14' : '#14231a'
  ctx.fillRect(0, 0, w, h)

  // ocean
  const ocean = mapPoint(0, 748, w, h)
  ctx.fillStyle = '#1d4258'
  ctx.fillRect(0, ocean.y, w, h - ocean.y)
  ctx.fillStyle = 'rgba(120,190,215,0.18)'
  for (let i = 0; i < 5; i++) ctx.fillRect(0, ocean.y + 4 + i * 7 * scale, w, 1 * scale)

  // lake
  const lake = mapPoint(-330, 340, w, h)
  ctx.beginPath()
  ctx.arc(lake.x, lake.y, (106 / (mapBounds.maxX - mapBounds.minX)) * w, 0, Math.PI * 2)
  ctx.fillStyle = '#24566a'
  ctx.fill()

  // park / favela accents
  drawCircleWorld(ctx, -330, 340, 150, 'rgba(80,150,90,0.14)', w, h)
  drawCircleWorld(ctx, 610, -70, 190, 'rgba(210,120,80,0.14)', w, h)

  // roads
  ctx.lineCap = 'round'
  ctx.strokeStyle = phone ? '#666d64' : '#5d645d'
  ctx.lineWidth = Math.max(1, 2.2 * scale)
  for (const line of [-600, -480, -360, -240, -120, 0, 120, 240, 360, 480, 600]) {
    const a = mapPoint(line, -660, w, h)
    const b = mapPoint(line, 660, w, h)
    ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke()
    const c = mapPoint(-660, line, w, h)
    const d = mapPoint(660, line, w, h)
    ctx.beginPath(); ctx.moveTo(c.x, c.y); ctx.lineTo(d.x, d.y); ctx.stroke()
  }

  // beach road highlight
  const beachA = mapPoint(-660, 650, w, h)
  const beachB = mapPoint(660, 650, w, h)
  ctx.strokeStyle = 'rgba(245,197,66,0.28)'
  ctx.lineWidth = Math.max(1, 3 * scale)
  ctx.beginPath(); ctx.moveTo(beachA.x, beachA.y); ctx.lineTo(beachB.x, beachB.y); ctx.stroke()

  // shops
  if (world.doors) {
    for (const door of world.doors) {
      if (door.kind === 'shop') drawDot(ctx, door.x, door.z, w, h, phone ? '#9ce0b7' : '#79c99a', phone ? 3.6 : 1.8)
    }
    const home = world.doors.find(d => d.kind === 'home')
    if (home) drawDot(ctx, home.x, home.z, w, h, '#f5c542', phone ? 5 : 2.6)
  }

  // landmarks
  if (phone) {
    ctx.font = `${11 * scale}px "Segoe UI", sans-serif`
    for (const l of world.landmarks || []) {
      if (Math.abs(l.x) > 1050 || Math.abs(l.z) > 1050) continue
      const p = mapPoint(l.x, l.z, w, h)
      ctx.fillStyle = 'rgba(255,255,255,0.55)'
      ctx.textAlign = 'center'
      ctx.fillText(l.icon || '•', p.x, p.y - 6 * scale)
      ctx.fillStyle = 'rgba(255,255,255,0.45)'
      ctx.font = `${8 * scale}px "Segoe UI", sans-serif`
      ctx.fillText(l.name.replace('Praia de ', '').replace('Morro da ', ''), p.x, p.y + 12 * scale)
      ctx.font = `${11 * scale}px "Segoe UI", sans-serif`
    }
  }

  // vehicles
  for (const v of vehicles?.parked || []) {
    if (Math.abs(v.x) > 1050 || Math.abs(v.z) > 1050) continue
    drawDot(ctx, v.x, v.z, w, h, phone ? '#63b9e8' : 'rgba(99,185,232,0.8)', phone ? 3 : 1.5)
  }
  for (const v of vehicles?.traffic || []) {
    drawDot(ctx, v.x, v.z, w, h, phone ? '#3d7f9f' : 'rgba(99,185,232,0.55)', phone ? 2 : 1)
  }
  for (const u of police?.units || []) {
    drawDot(ctx, u.x, u.z, w, h, '#ff5a4a', phone ? 4 : 2)
  }

  // objective
  const obj = economy?.objective || (customWaypoint ? { ...customWaypoint, label: 'Ponto marcado' } : null)
  if (obj) {
    const p = mapPoint(obj.x, obj.z, w, h)
    const pulse = 1 + Math.sin(visualClock * 4) * 0.18
    ctx.beginPath()
    ctx.arc(p.x, p.y, (phone ? 9 : 4.5) * pulse, 0, Math.PI * 2)
    ctx.strokeStyle = '#f5c542'
    ctx.lineWidth = phone ? 2.5 : 1.4
    ctx.stroke()
    ctx.beginPath()
    ctx.arc(p.x, p.y, phone ? 3.5 : 1.7, 0, Math.PI * 2)
    ctx.fillStyle = '#f5c542'
    ctx.fill()
  }

  // player arrow
  const pp = mapPoint(player.pos.x, player.pos.z, w, h)
  const heading = vehicles?.active ? vehicles.active.heading : player.camYaw
  ctx.save()
  ctx.translate(pp.x, pp.y)
  ctx.rotate(heading)
  const size = phone ? 9 : 4.6
  ctx.beginPath()
  ctx.moveTo(0, -size * 1.35)
  ctx.lineTo(size * 0.8, size)
  ctx.lineTo(0, size * 0.45)
  ctx.lineTo(-size * 0.8, size)
  ctx.closePath()
  ctx.fillStyle = '#ffffff'
  ctx.shadowColor = 'rgba(0,0,0,0.8)'
  ctx.shadowBlur = 4
  ctx.fill()
  ctx.restore()
}

function drawCircleWorld(ctx, x, z, radius, color, w, h) {
  const p = mapPoint(x, z, w, h)
  const rx = radius / (mapBounds.maxX - mapBounds.minX) * w
  const rz = radius / (mapBounds.maxZ - mapBounds.minZ) * h
  ctx.beginPath()
  ctx.ellipse(p.x, p.y, rx, rz, 0, 0, Math.PI * 2)
  ctx.fillStyle = color
  ctx.fill()
}

function drawDot(ctx, x, z, w, h, color, size) {
  const p = mapPoint(x, z, w, h)
  ctx.beginPath()
  ctx.arc(p.x, p.y, size, 0, Math.PI * 2)
  ctx.fillStyle = color
  ctx.fill()
}

let minimapTick = 0
function drawMinimap(force = false) {
  const canvas = $('minimap')
  if (!canvas || !player) return
  minimapTick++
  if (!force && minimapTick % 6 !== 0) return
  const ctx = canvas.getContext('2d')
  drawMap(ctx, canvas.width, canvas.height, false)
}

let phoneMapTick = 0
function drawPhoneMap() {
  const canvas = $('phone-map')
  if (!canvas || !player) return
  phoneMapTick++
  if (phoneMapTick % 8 !== 0) return
  const ctx = canvas.getContext('2d')
  drawMap(ctx, canvas.width, canvas.height, true)
}

// ---------------------------------------------------------------------------
// fishing
// ---------------------------------------------------------------------------
function updateFishingUI() {
  if (!economy) return
  const f = economy.fishing
  const panel = $('fishing')
  if (!f.active) {
    if (!panel.classList.contains('hidden')) panel.classList.add('hidden')
    return
  }
  panel.classList.remove('hidden')
  const left = clamp((f.zone - f.width) * 100, 0, 100)
  const width = clamp(f.width * 200, 4, 100)
  $('fishing-zone').style.left = left + '%'
  $('fishing-zone').style.width = width + '%'
  $('fishing-marker').style.left = clamp(f.pos * 100, 1, 99) + '%'
  const near = Math.abs(f.pos - f.zone) < f.width
  $('fishing-status').textContent = near ? 'Agora! Pressione Espaço!' : 'Esperando o peixe...'
  $('fishing-status').style.color = near ? '#7de0ac' : ''
}

function cancelFishing() {
  economy.fishing.active = false
  $('fishing').classList.add('hidden')
}

// ---------------------------------------------------------------------------
// pause / help / settings
// ---------------------------------------------------------------------------
function togglePause(force) {
  if (!started) return
  const next = typeof force === 'boolean' ? force : !paused
  paused = next
  $('pause').classList.toggle('hidden', !paused)
  if (paused) {
    if (phoneOpen) closePhone()
    if (dialogueNpc) closeDialogue()
    renderPauseStats()
    $('context-prompt').classList.add('hidden')
  }
  audio.ui()
}

function renderPauseStats() {
  $('pause-stats').innerHTML = [
    ['DINHEIRO', fmtBRL(player.money)],
    ['BANCO', fmtBRL(player.bank)],
    ['DIA', economy.day],
    ['HORA', env.timeString],
    ['BAIRRO', DISTRICTS.find(d => d.id === currentDistrict)?.short || '—'],
    ['PROCURADO', player.wanted + ' ★'],
  ].map(([k, v]) => `<div>${k}<b>${v}</b></div>`).join('')
}

function toggleHelp(force) {
  if (!started) return
  const next = typeof force === 'boolean' ? force : !helpOpen
  helpOpen = next
  $('help').classList.toggle('hidden', !helpOpen)
  if (helpOpen) {
    $('pause').classList.add('hidden')
    paused = false
  }
  audio.ui()
}

function bindUI() {
  $('btn-new').addEventListener('click', () => {
    audio.init()
    if (initialSavePresent && !window.confirm('Começar um jogo novo apaga o progresso salvo. Continuar?')) return
    resetProgress()
    startGame(false)
  })
  $('btn-continue').addEventListener('click', () => {
    audio.init()
    if (loadGame()) startGame(true)
    else notify('Nenhum save válido encontrado.', 'danger')
  })

  $('quality-select').addEventListener('change', (e) => changeQuality(e.target.value))
  $('set-quality').addEventListener('change', (e) => changeQuality(e.target.value))

  $('btn-phone').addEventListener('click', togglePhone)
  $('btn-map').addEventListener('click', () => { if (phoneOpen) switchPhonePanel('map'); else openPhone('map') })
  $('btn-help').addEventListener('click', () => toggleHelp(true))
  $('btn-pause').addEventListener('click', () => togglePause(true))
  $('btn-help-close').addEventListener('click', () => toggleHelp(false))

  $('phone-close').addEventListener('click', closePhone)
  document.querySelectorAll('.phone-nav button').forEach(btn => {
    btn.addEventListener('click', () => switchPhonePanel(btn.dataset.tab))
  })
  document.querySelectorAll('[data-quick]').forEach(btn => {
    btn.addEventListener('click', () => {
      const q = btn.dataset.quick
      if (q === 'save') { saveGame(); return }
      switchPhonePanel(q)
    })
  })

  $('btn-deposit').addEventListener('click', () => {
    const v = parseFloat($('bank-amount').value) || 0
    if (economy.deposit(v)) { audio.money(); notify(`${fmtBRL(Math.min(v, player.money + v))} depositado.`, 'success') }
    refreshPhone()
  })
  $('btn-withdraw').addEventListener('click', () => {
    const v = parseFloat($('bank-amount').value) || 0
    if (economy.withdraw(v)) { audio.money(); notify(`${fmtBRL(Math.min(v, player.bank + v))} sacado.`, 'success') }
    refreshPhone()
  })
  $('btn-deposit-all').addEventListener('click', () => {
    if (economy.deposit(player.money)) audio.money()
    refreshPhone()
  })
  document.querySelectorAll('[data-pix]').forEach(btn => {
    btn.addEventListener('click', () => {
      const res = economy.pix(parseFloat(btn.dataset.value) || 0, btn.dataset.pix)
      if (!res.ok) notify(res.message, 'danger')
      refreshPhone()
    })
  })

  $('btn-cancel-job').addEventListener('click', () => {
    economy.cancelJob()
    refreshPhone()
  })

  $('set-first-person').addEventListener('change', (e) => {
    player.firstPerson = e.target.checked
    if (player.firstPerson) player.camPitch = 0.02
  })
  $('set-sound').addEventListener('change', (e) => {
    const muted = !e.target.checked
    localStorage.setItem(SOUND_KEY, muted ? '0' : '1')
    if (audio.ready) audio.setMuted(muted)
    else if (!muted) audio.init()
  })
  $('set-touch').addEventListener('change', (e) => {
    localStorage.setItem(TOUCH_KEY, e.target.checked ? '1' : '0')
    $('touch-ui').classList.toggle('hidden', !e.target.checked)
  })
  $('btn-save').addEventListener('click', () => saveGame())
  $('btn-reset').addEventListener('click', () => {
    if (!window.confirm('Apagar todo o progresso e reiniciar do zero?')) return
    closePhone()
    resetProgress()
  })

  $('btn-resume').addEventListener('click', () => togglePause(false))
  $('btn-pause-save').addEventListener('click', () => saveGame())
  $('btn-pause-phone').addEventListener('click', () => { togglePause(false); openPhone('home') })
  $('btn-pause-help').addEventListener('click', () => toggleHelp(true))
  $('btn-pause-reset').addEventListener('click', () => {
    if (!window.confirm('Apagar todo o progresso e reiniciar do zero?')) return
    togglePause(false)
    resetProgress()
  })

  document.querySelectorAll('[data-talk]').forEach(btn => {
    btn.addEventListener('click', () => {
      const topic = btn.dataset.talk
      if (topic === 'bye') closeDialogue()
      else talkTopic(topic)
    })
  })
  $('dialogue-close').addEventListener('click', closeDialogue)

  const phoneMap = $('phone-map')
  phoneMap.addEventListener('click', (e) => {
    const rect = phoneMap.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    const x = mapBounds.minX + px * (mapBounds.maxX - mapBounds.minX)
    const z = mapBounds.minZ + py * (mapBounds.maxZ - mapBounds.minZ)
    customWaypoint = { x, z }
    notify(`Ponto marcado: ${Math.round(x)}, ${Math.round(z)}`, 'info')
    drawPhoneMap()
  })

  // -------- touch controls --------
  bindTouchControls()

  // -------- keyboard --------
  window.addEventListener('keydown', onKeyDown)
  window.addEventListener('keyup', onKeyUp)
  window.addEventListener('blur', () => { for (const k of Object.keys(keys)) keys[k] = false; touchInput.forward = 0; touchInput.right = 0; touchInput.run = false })

  // -------- mouse look --------
  setupMouseLook()
}

function changeQuality(value) {
  if (!VALID_QUALITY.includes(value)) return
  localStorage.setItem(QUALITY_KEY, value)
  $('quality-select').value = value
  $('set-quality').value = value
  $('set-quality-label').textContent = qualityName(value)
  notify('Qualidade alterada. Recarregue a página para aplicar.', 'info')
}

function qualityName(q) {
  return ({ low: 'Baixo', medium: 'Médio', high: 'Alto', ultra: 'Ultra' })[q] || 'Alto'
}

function applyQualityLabels() {
  $('quality-select').value = QUALITY
  $('set-quality').value = QUALITY
  $('set-quality-label').textContent = qualityName(QUALITY)
  $('set-sound').checked = localStorage.getItem(SOUND_KEY) !== '0'
  $('set-touch').checked = !$('touch-ui').classList.contains('hidden')
}

function updateTouchVisibility() {
  const stored = localStorage.getItem(TOUCH_KEY)
  const show = stored === '1' || (stored !== '0' && IS_COARSE)
  $('touch-ui').classList.toggle('hidden', !show)
  $('set-touch').checked = show
}

// ---------------------------------------------------------------------------
// input
// ---------------------------------------------------------------------------
function onKeyDown(e) {
  if (!started) return
  const tag = (e.target?.tagName || '').toLowerCase()
  if ((tag === 'input' || tag === 'select' || tag === 'textarea') && e.code !== 'Escape') return

  if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault()

  if (!e.repeat) {
    if (e.code === 'Escape') {
      if (helpOpen) { toggleHelp(false); return }
      if (dialogueNpc) { closeDialogue(); return }
      if (economy.fishing.active) { cancelFishing(); return }
      if (phoneOpen) { closePhone(); return }
      togglePause()
      return
    }
    if (e.code === 'KeyP') { togglePhone(); return }
    if (e.code === 'KeyM') { if (phoneOpen) switchPhonePanel('map'); else openPhone('map'); return }
    if (e.code === 'KeyH') { toggleHelp(); return }
    if (e.code === 'KeyE') {
      if (economy.fishing.active) economy.finishFishing()
      else interact()
      return
    }
    if (e.code === 'KeyF') { if (vehicles.active) vehicles.horn(); return }
    if (e.code === 'KeyL') { if (vehicles.active) vehicles.toggleLights(); return }
    if (e.code === 'KeyG') { if (vehicles.active) vehicles.refuel(); return }
  }

  if (e.code === 'Space' && economy?.fishing.active) {
    if (!e.repeat) economy.finishFishing()
    return
  }

  keys[e.code] = true
}

function onKeyUp(e) {
  keys[e.code] = false
}

function setupMouseLook() {
  const canvas = $('game')
  let dragging = false
  let lastX = 0, lastY = 0

  canvas.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'touch') return
    if (!started || paused || helpOpen || phoneOpen || dialogueNpc) return
    dragging = true
    lastX = e.clientX
    lastY = e.clientY
    canvas.setPointerCapture?.(e.pointerId)
  })
  canvas.addEventListener('pointermove', (e) => {
    if (!dragging) return
    const dx = e.clientX - lastX
    const dy = e.clientY - lastY
    lastX = e.clientX
    lastY = e.clientY
    rotateLook(dx, dy)
  })
  const end = () => { dragging = false }
  canvas.addEventListener('pointerup', end)
  canvas.addEventListener('pointercancel', end)
  canvas.addEventListener('pointerleave', () => { if (!dragging) return })
}

function rotateLook(dx, dy) {
  if (interiors?.active) { interiors.rotateCamera(dx, dy); return }
  if (vehicles?.active) {
    vehicles.camOrbit = clamp((vehicles.camOrbit || 0) - dx * 0.0045, -1.9, 1.9)
    return
  }
  if (!player) return
  player.camYaw -= dx * 0.0026
  player.camPitch = clamp(player.camPitch + dy * 0.0022, -0.22, 1.08)
}

function bindTouchControls() {
  const joystick = $('joystick')
  const knob = $('joystick-knob')
  let joyId = null
  const resetJoy = () => {
    joyId = null
    touchInput.forward = 0
    touchInput.right = 0
    knob.style.transform = 'translate(-50%, -50%)'
  }
  joystick.addEventListener('pointerdown', (e) => {
    if (!started || paused || helpOpen || phoneOpen || dialogueNpc) return
    joyId = e.pointerId
    joystick.setPointerCapture(e.pointerId)
    moveJoystick(e)
  })
  function moveJoystick(e) {
    if (e.pointerId !== joyId) return
    const rect = joystick.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    let dx = e.clientX - cx
    let dy = e.clientY - cy
    const max = rect.width * 0.36
    const len = Math.hypot(dx, dy)
    if (len > max) { dx = dx / len * max; dy = dy / len * max }
    knob.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px))`
    touchInput.right = dx / max
    touchInput.forward = -dy / max
  }
  joystick.addEventListener('pointermove', (e) => {
    if (e.pointerId !== joyId) return
    moveJoystick(e)
  })
  joystick.addEventListener('pointerup', resetJoy)
  joystick.addEventListener('pointercancel', resetJoy)

  const look = $('look-area')
  let lookId = null
  let lx = 0, ly = 0
  look.addEventListener('pointerdown', (e) => {
    if (!started || paused || helpOpen || phoneOpen || dialogueNpc) return
    lookId = e.pointerId
    lx = e.clientX
    ly = e.clientY
    look.setPointerCapture(e.pointerId)
  })
  look.addEventListener('pointermove', (e) => {
    if (e.pointerId !== lookId) return
    rotateLook((e.clientX - lx) * 1.5, (e.clientY - ly) * 1.5)
    lx = e.clientX
    ly = e.clientY
  })
  const endLook = () => { lookId = null }
  look.addEventListener('pointerup', endLook)
  look.addEventListener('pointercancel', endLook)

  const run = $('touch-run')
  run.addEventListener('pointerdown', (e) => { e.preventDefault(); touchInput.run = true })
  run.addEventListener('pointerup', () => { touchInput.run = false })
  run.addEventListener('pointercancel', () => { touchInput.run = false })
  run.addEventListener('pointerleave', () => { touchInput.run = false })

  $('touch-jump').addEventListener('pointerdown', (e) => { e.preventDefault(); jumpRequested = true })
  $('touch-interact').addEventListener('pointerdown', (e) => {
    e.preventDefault()
    if (economy?.fishing.active) economy.finishFishing()
    else interact()
  })
  $('touch-phone').addEventListener('pointerdown', (e) => { e.preventDefault(); togglePhone() })
}

// ---------------------------------------------------------------------------
// events
// ---------------------------------------------------------------------------
function wireEvents() {
  window.addEventListener('gta:notify', (e) => {
    notify(e.detail?.text || '', e.detail?.kind || 'info')
    if (e.detail?.kind === 'success') audio?.success()
    else if (e.detail?.kind === 'danger') audio?.danger()
    else audio?.notify()
  })
  window.addEventListener('gta:weather', () => {
    if (env) updateWeatherLayer()
  })
  window.addEventListener('gta:thunder', () => {
    audio?.thunder()
    const lightning = $('lightning')
    if (!lightning) return
    lightning.style.opacity = '0.85'
    setTimeout(() => { lightning.style.opacity = '0' }, 140)
    setTimeout(() => { lightning.style.opacity = '0.4' }, 260)
    setTimeout(() => { lightning.style.opacity = '0' }, 420)
  })
  window.addEventListener('gta:crash', (e) => audio?.crash())
  window.addEventListener('gta:horn', () => audio?.horn())
  window.addEventListener('gta:footstep', () => audio?.step())
  window.addEventListener('gta:splash', () => audio?.splash())
  window.addEventListener('gta:enterVehicle', () => {
    $('speedo').classList.remove('hidden')
    notify('Você entrou no veículo. Cuidado com as multas.', 'info')
  })
  window.addEventListener('gta:exitVehicle', () => {
    $('speedo').classList.add('hidden')
  })
  window.addEventListener('gta:enterInterior', (e) => {
    $('interior-label').textContent = e.detail?.name || 'Interior'
    $('interior-label').classList.remove('hidden')
    $('context-prompt').classList.add('hidden')
    $('speedo').classList.add('hidden')
  })
  window.addEventListener('gta:exitInterior', () => {
    $('interior-label').classList.add('hidden')
  })
  window.addEventListener('gta:openBank', () => {
    if (!phoneOpen) openPhone('bank')
    else switchPhonePanel('bank')
  })
  window.addEventListener('gta:jobDone', (e) => {
    const job = economy?.getJob(e.detail?.job)
    addMessage('Trabalhos', `${job?.name || 'Trabalho'} concluído. Você recebeu ${fmtBRL(e.detail?.reward || 0)}.`)
    refreshPhone()
  })
  window.addEventListener('gta:sleep', (e) => {
    const fade = $('fade')
    if (!fade) return
    fade.classList.add('on')
    setTimeout(() => fade.classList.remove('on'), 700)
  })
  window.addEventListener('gta:arrest', (e) => {
    notify(`Preso em flagrante. Fiança: ${fmtBRL(e.detail?.fine || 0)}.`, 'danger')
    const fade = $('fade')
    if (fade) {
      fade.classList.add('on')
      setTimeout(() => fade.classList.remove('on'), 1200)
    }
  })
  window.addEventListener('gta:wanted', () => {
    renderWanted()
  })
  window.addEventListener('gta:stat', () => {
    if (phoneOpen) refreshPhone()
  })
  window.addEventListener('gta:fishingEnd', () => {
    $('fishing').classList.add('hidden')
  })
  window.addEventListener('beforeunload', () => {
    if (started && !bootError) saveGame(false)
  })
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && started && !paused && !phoneOpen) {
      // don't force pause; just remember the frame gap is capped
    }
  })
}

// ---------------------------------------------------------------------------
// start
// ---------------------------------------------------------------------------
boot()
