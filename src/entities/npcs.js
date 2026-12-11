import * as THREE from 'three'
import { mulberry32, pick, clamp } from '../core/utils.js'
import { districtAt } from '../world/layout.js'

const FIRST_M = ['João', 'Pedro', 'Lucas', 'Gabriel', 'Rafael', 'Bruno', 'Thiago', 'Diego', 'Felipe', 'Marcelo', 'Rodrigo', 'André', 'Gustavo', 'Leandro', 'Caio', 'Vitor', 'Renato', 'Fábio', 'Sérgio', 'Paulo', 'Ricardo', 'Alex', 'Wesley', 'Wallace', 'Cleiton', 'Anderson', 'Jailson', 'Carlinhos', 'Zé', 'Chico']
const FIRST_F = ['Maria', 'Ana', 'Juliana', 'Fernanda', 'Camila', 'Larissa', 'Patrícia', 'Aline', 'Bruna', 'Letícia', 'Vanessa', 'Débora', 'Jéssica', 'Tatiane', 'Rafaela', 'Bianca', 'Carolina', 'Daniela', 'Renata', 'Gabriela', 'Luana', 'Michele', 'Sandra', 'Cláudia', 'Rose', 'Cida', 'Dona Neide', 'Tia Zélia']
const LAST = ['Silva', 'Santos', 'Oliveira', 'Souza', 'Pereira', 'Lima', 'Carvalho', 'Ferreira', 'Almeida', 'Ribeiro', 'Rocha', 'Nascimento', 'Barbosa', 'Araújo', 'Melo', 'Gomes', 'Martins', 'Dias', 'Teixeira', 'Moreira', 'Costa', 'Cardoso', 'Moura', 'Freitas']
const JOBS = ['Motorista de ônibus', 'Vendedora', 'Garçom', 'Professora', 'Enfermeira', 'Segurança', 'Motoboy', 'Cozinheira', 'Mecânico', 'Técnico de TI', 'Farmacêutica', 'Comerciante', 'Pescador', 'Músico', 'Estudante', 'Motorista de aplicativo', 'Faxineira', 'Padeiro', 'Dentista', 'Engenheira', 'Agricultor', 'Vendedor ambulante', 'Pedreiro', 'Manicure', 'Policial de folga', 'Jornalista', 'Designer', 'Funcionário público', 'Cabeleireiro']
const TRAITS = ['simpático', 'desconfiado', 'brincalhão', 'fofoqueiro', 'tímido', 'festeiro', 'trabalhador', 'religioso', 'malandro', 'sério', 'sonhador', 'estressado', 'solidário', 'vaidoso']
const TEAMS = ['Flamengo', 'Corinthians', 'Palmeiras', 'Vasco', 'Fluminense', 'Botafogo', 'São Paulo', 'Grêmio', 'Internacional', 'Bahia', 'Sport', 'Cruzeiro', 'Atlético-MG', 'Santos']
const FOODS = ['feijoada', 'açaí', 'pão de queijo', 'coxinha', 'pastel', 'churrasco', 'moqueca', 'baião de dois', 'tapioca', 'bolo de milho', 'hot dog', 'marmita', 'frango com quiabo', 'farofa']
const MUSIC = ['samba', 'funk carioca', 'sertanejo', 'pagode', 'forró', 'MPB', 'rock nacional', 'gospel', 'rap', 'axé']
const DISTRICTS = ['Centro', 'Copacabana', 'Rocinha', 'Jardins', 'Paulista', 'Lapa', 'Lagoa', 'Porto', 'Interior']
const DREAMS = ['abrir o próprio negócio', 'comprar uma casa na praia', 'passar no concurso', 'viajar para o Nordeste', 'colocar os filhos na faculdade', 'ser reconhecido como artista', 'pagar as contas em dia', 'aposentar na roça']
const SKINS = [0x8d5a3b, 0xa8714a, 0x6f432b, 0xb98a63, 0x5a3520, 0xc99b74, 0x7d4f33]
const SHIRTS = [0xf2d44f, 0xd94f3d, 0x2f7fb8, 0x3f9a5a, 0xf0efe9, 0x8e44ad, 0xe8803a, 0x4a4f55, 0xc95d8a, 0x2d9d92, 0x1d1f22, 0xf5f0df]
const PANTS = [0x2b3a55, 0x22262a, 0x4a3b2d, 0x6b7c8a, 0x2c6a4a, 0x7a6a50, 0x3d3d3d, 0x9b8c6d]
const HAIRS = [0x17110c, 0x241a12, 0x3b2a1a, 0x0e0e0e, 0x5a4030, 0x7a6a5a, 0xa08a6a]

function makeIdentities(count, rng) {
  const ids = []
  for (let i = 0; i < count; i++) {
    const female = rng() > 0.52
    const name = `${pick(rng, female ? FIRST_F : FIRST_M)} ${pick(rng, LAST)}`
    const age = 16 + Math.floor(rng() * 63)
    const job = age < 22 && rng() > 0.55 ? 'Estudante' : pick(rng, JOBS)
    const traits = []
    while (traits.length < 2) {
      const t = pick(rng, TRAITS)
      if (!traits.includes(t)) traits.push(t)
    }
    ids.push({
      id: 'npc' + i,
      name, age, female, job, traits,
      team: pick(rng, TEAMS),
      food: pick(rng, FOODS),
      music: pick(rng, MUSIC),
      district: pick(rng, DISTRICTS),
      dream: pick(rng, DREAMS),
      mood: pick(rng, ['tranquilo', 'animado', 'cansado', 'apressado', 'desconfiado', 'feliz']),
      skin: pick(rng, SKINS),
      shirt: pick(rng, SHIRTS),
      pants: pick(rng, PANTS),
      hair: pick(rng, HAIRS),
      hasUmbrella: rng() > 0.5,
      hasBag: rng() > 0.55,
      heightScale: 0.9 + rng() * 0.18,
      widthScale: 0.92 + rng() * 0.16,
      memory: { met: 0, chats: 0, lastTopic: null, affinity: 0, gifts: 0 },
      schedule: {
        wake: 5.5 + rng() * 2,
        workStart: 7 + rng() * 2,
        workEnd: 16 + rng() * 3,
        sleep: 22 + rng() * 2,
      },
      voice: 0.8 + rng() * 0.5,
    })
  }
  return ids
}

function activityFor(npc, hour, env, district) {
  if (hour < npc.schedule.wake || hour > npc.schedule.sleep) return 'indo para casa'
  if (hour < npc.schedule.workStart) return 'a caminho do trabalho'
  if (hour < 12) return 'trabalhando'
  if (hour < 13.5) return 'almoçando'
  if (hour < npc.schedule.workEnd) return 'trabalhando'
  if (hour < 20) return district === 'copacabana' ? 'curtindo a praia' : 'voltando para casa'
  if (hour < 23) return pick(Math.random, ['no bar com amigos', 'passeando no calçadão', 'voltando para casa'])
  return 'indo dormir'
}

export class NPCManager {
  constructor(scene, world, player, quality = 'high') {
    this.scene = scene
    this.world = world
    this.player = player
    this.rng = mulberry32(3311)
    this.quality = quality
    this.maxCount = quality === 'ultra' ? 110 : quality === 'high' ? 88 : quality === 'medium' ? 64 : 42
    this.identities = makeIdentities(520, this.rng)
    this.active = []
    this.conversation = null
    this.clock = 0
    this.talkedTo = new Set()
    this.buildInstances()
    this.populate()
  }

  buildInstances() {
    const unit = new THREE.BoxGeometry(1, 1, 1)
    const armGeo = unit.clone().translate(0, -0.5, 0)
    const legGeo = unit.clone().translate(0, -0.5, 0)
    const headGeo = new THREE.SphereGeometry(0.5, 8, 6)
    const hairGeo = new THREE.SphereGeometry(0.5, 8, 5, 0, Math.PI * 2, 0, Math.PI * 0.55)
    const eyeGeo = new THREE.BoxGeometry(1, 1, 1)
    const bagGeo = new THREE.BoxGeometry(1, 1, 1)
    const umbGeo = new THREE.ConeGeometry(1, 0.45, 8)
    const mkMat = (rough = 0.82) => new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: rough })
    const count = this.maxCount
    const mk = (geo, mat, shadow = false) => {
      const m = new THREE.InstancedMesh(geo, mat, count)
      m.instanceMatrix.setUsage(THREE.DynamicDrawUsage)
      m.frustumCulled = false
      m.castShadow = shadow && this.quality !== 'low'
      m.receiveShadow = false
      m.count = 0
      this.scene.add(m)
      return m
    }
    this.torso = mk(unit, mkMat(0.85), true)
    this.head = mk(headGeo, mkMat(0.7), true)
    this.hair = mk(hairGeo, mkMat(0.9))
    this.armL = mk(armGeo, mkMat(0.75))
    this.armR = mk(armGeo, mkMat(0.75))
    this.legL = mk(legGeo, mkMat(0.85), true)
    this.legR = mk(legGeo, mkMat(0.85), true)
    this.eyes = mk(eyeGeo, new THREE.MeshBasicMaterial({ color: 0x1a1410 }))
    this.bag = mk(bagGeo, mkMat(0.9))
    this.umbrella = mk(umbGeo, new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9, side: THREE.DoubleSide }))
    this.parts = [this.torso, this.head, this.hair, this.armL, this.armR, this.legL, this.legR, this.eyes, this.bag, this.umbrella]
    this._m1 = new THREE.Matrix4()
    this._m2 = new THREE.Matrix4()
    this._q = new THREE.Quaternion()
    this._v = new THREE.Vector3()
    this._s = new THREE.Vector3()
    this._root = new THREE.Matrix4()
  }

  populate() {
    for (let i = 0; i < this.maxCount; i++) {
      const npc = this.makeActive(this.identities[i])
      this.active.push(npc)
    }
  }

  makeActive(identity) {
    const home = this.randomAnchor(20, 150)
    const jitterA = Math.random() * Math.PI * 2
    const jitterR = 1 + Math.random() * 3
    let x = home.x + Math.cos(jitterA) * jitterR
    let z = home.z + Math.sin(jitterA) * jitterR
    if (this.world.isBlocked(x, z, 0.5) || this.world.isWater(x, z)) { x = home.x; z = home.z }
    const routine = this.routinePoints(home)
    return {
      identity,
      x, z, y: this.world.groundHeight(x, z),
      yaw: Math.random() * Math.PI * 2,
      speed: 0, anim: Math.random() * 6,
      state: 'walk', timer: 1 + Math.random() * 5,
      tx: x, tz: z, anchor: home,
      home: routine.home, work: routine.work, meal: routine.meal, social: routine.social,
      walking: true, heightScale: identity.heightScale,
      widthScale: identity.widthScale,
      knocked: 0, mood: identity.mood,
      wet: false,
      hasUmbrella: identity.hasUmbrella,
      phase: Math.random() * 10,
    }
  }

  routinePoints(home) {
    const ok = (a) => a && !this.world.isBlocked(a.x, a.z, 0.5) && !this.world.isWater(a.x, a.z)
    const pick = (minD, maxD, avoid) => {
      const anchors = this.world.crowdAnchors || []
      for (let i = 0; i < anchors.length; i++) {
        const a = anchors[i]
        if (Math.hypot(a.x - home.x, a.z - home.z) < Math.max(minD, 14)) continue
        if (avoid) {
          const d = Math.hypot(a.x - avoid.x, a.z - avoid.z)
          if (d < Math.max(minD, 14)) continue
        }
        if (ok(a)) return a
      }
      return home
    }
    return {
      home,
      work: pick(26, 340),
      meal: pick(8, 160),
      social: pick(8, 280),
    }
  }

  routineTarget(n) {
    const env = this.world.env
    if (!env || !n.home) return null
    const hour = env.timeOfDay
    const id = n.identity
    const s = id.schedule || { wake: 5.5, workStart: 7, workEnd: 16, sleep: 22 }
    const at = (k) => { const p = n[k]; return p ? { x: p.x, z: p.z } : null }
    if (hour < s.wake || hour > s.sleep) return at('home')
    if (hour < s.workStart) return at('work')
    if (hour >= 12 && hour < 13.5) return at('meal')
    if (hour < s.workEnd) return null
    if (hour >= 20) {
      const socialJob = /lanchonete|restaurante|Garçom|comerciante|Vendedora|Cozinheira/.test(id.job || '')
      const socialTrait = (id.traits || []).some(t => t === 'festeiro' || t === 'brincalhão' || t === 'sonhador')
      if (socialJob || socialTrait) return at('social')
    }
    return at('home')
  }

  nextTarget(n) {
    return this.routineTarget(n)
  }

  randomAnchor(minD = 18, maxD = 140) {
    const px = this.player.pos.x, pz = this.player.pos.z
    const candidates = this.world.crowdAnchors.filter(a => {
      const d = Math.hypot(a.x - px, a.z - pz)
      return d > minD && d < maxD
    })
    const hour = (this.world.env?.timeOfDay ?? 17)
    let filtered = candidates
    if (hour > 16 && hour < 21) filtered = candidates.filter(a => a.z > 560 || a.district === 'copacabana' || Math.random() > 0.6)
    if (filtered.length === 0) filtered = candidates
    if (filtered.length === 0) {
      return { x: px + (Math.random() - 0.5) * 60, z: pz + (Math.random() - 0.5) * 60 }
    }
    for (let i = 0; i < 8; i++) {
      const a = filtered[Math.floor(Math.random() * filtered.length)]
      if (!this.world.isBlocked(a.x, a.z, 0.5) && !this.world.isWater(a.x, a.z)) return this.jitterAnchor(a)
    }
    const a = filtered[Math.floor(Math.random() * filtered.length)]
    return this.jitterAnchor(a)
  }

  jitterAnchor(a) {
    const r = 1 + Math.random() * 4
    const t = Math.random() * Math.PI * 2
    const x = a.x + Math.cos(t) * r
    const z = a.z + Math.sin(t) * r
    if (this.world.isBlocked(x, z, 0.5) || this.world.isWater(x, z)) return { ...a }
    return { ...a, x, z }
  }

  findNear(x, z, range = 3) {
    let best = null, bd = range
    for (const n of this.active) {
      if (n.knocked > 0) continue
      const d = Math.hypot(n.x - x, n.z - z)
      if (d < bd) { bd = d; best = n }
    }
    return best
  }

  nearestTalkable(pos, range = 3) {
    let best = null, bd = range
    for (const n of this.active) {
      if (n.knocked > 0) continue
      const d = Math.hypot(n.x - pos.x, n.z - pos.z)
      if (d < bd) { bd = d; best = n }
    }
    return best
  }

  knock(npc, force = 8) {
    npc.knocked = 3.5
    npc.speed = 0
    npc.knockForce = Math.min(20, force)
    npc.state = 'down'
  }

  startTalk(npc) {
    this.conversation = npc
    npc.state = 'talk'
    npc.timer = 999
    npc.identity.memory.met++
    npc.identity.memory.chats++
    this.talkedTo.add(npc.identity.id)
    window.dispatchEvent(new CustomEvent('gta:npcTalk', { detail: npc.identity }))
  }

  endTalk() {
    if (this.conversation) {
      this.conversation.state = 'walk'
      this.conversation.timer = 0.2
      this.conversation = null
    }
  }

  update(dt, env, player) {
    this.clock += dt
    this.world.env = env
    const hour = env.timeOfDay
    const wanted = player.wanted
    const rain = env.rainAmount
    const px = player.pos.x, pz = player.pos.z
    const maxCount = env.isNight ? Math.floor(this.maxCount * 0.62) : this.maxCount

    // recycle far or fill
    while (this.active.length < maxCount) {
      const id = this.identities[Math.floor(Math.random() * this.identities.length)]
      this.active.push(this.makeActive(id))
    }
    if (this.active.length > maxCount) {
      for (let i = this.active.length - 1; i >= 0 && this.active.length > maxCount; i--) {
        if (this.active[i] !== this.conversation) this.active.splice(i, 1)
      }
    }
    for (let i = 0; i < this.active.length; i++) {
      const n = this.active[i]
      const distP = Math.hypot(n.x - px, n.z - pz)
      const isTalking = this.conversation === n
      if (distP > 230) {
        n.state = 'walk'
        const p = this.nextTarget(n) || this.randomAnchor(25, 170)
        n.x = p.x; n.z = p.z; n.y = this.world.groundHeight(p.x, p.z)
        n.anchor = p
        n.tx = p.x; n.tz = p.z
        n.knocked = 0
        continue
      }
      if (n.knocked > 0) {
        n.knocked -= dt
        n.y = Math.max(this.world.groundHeight(n.x, n.z) - 0.2, n.y - dt * 4)
        if (n.knocked <= 0) {
          const p = this.nextTarget(n) || this.randomAnchor(30, 120)
          n.x = p.x; n.z = p.z; n.y = this.world.groundHeight(p.x, p.z)
          n.state = 'walk'
          n.tx = p.x; n.tz = p.z
        }
      } else if (isTalking) {
        const dx = px - n.x, dz = pz - n.z
        n.yaw = Math.atan2(dx, dz)
        n.speed = 0
        n.state = 'talk'
      } else {
        // flee if wanted and close
        if (wanted >= 2 && distP < 14) {
          const dx = n.x - px, dz = n.z - pz
          const len = Math.hypot(dx, dz) || 1
          n.tx = clamp(n.x + dx / len * 18, -900, 900)
          n.tz = clamp(n.z + dz / len * 18, -900, 900)
          n.speed = 4.6
          n.state = 'flee'
          n.timer = 2.2
        }
        n.timer -= dt
        if (n.state === 'flee' && n.timer <= 0) { n.state = 'walk'; n.timer = 1; n.speed = 0 }
        if (n.state === 'walk' || n.state === 'flee') {
          const dx = n.tx - n.x, dz = n.tz - n.z
          const d = Math.hypot(dx, dz)
          if (d < 0.9) {
            n.state = 'idle'
            n.timer = 0.8 + Math.random() * 3.5
            n.speed = 0
            const na = this.nextTarget(n)
            if (na) { n.tx = na.x; n.tz = na.z }
          } else {
            const sp = n.state === 'flee' ? 4.6 : rain > 0.25 ? 2.0 : 1.15 + Math.random() * 0.35
            n.speed = sp
            const nx = n.x + dx / d * sp * dt
            const nz = n.z + dz / d * sp * dt
            if (!this.world.isBlocked(nx, nz, 0.35) && !this.world.isWater(nx, nz)) {
              n.x = nx; n.z = nz
              n.yaw = Math.atan2(dx, dz)
            } else {
              const na = this.nextTarget(n) || this.randomAnchor(8, 60)
              n.tx = na.x; n.tz = na.z
            }
          }
        } else if (n.state === 'idle') {
          n.speed = 0
          if (n.timer <= 0) {
            const na = this.nextTarget(n)
            if (na) {
              n.state = 'walk'
              n.timer = 0.3
              n.tx = na.x; n.tz = na.z
            } else {
              n.timer = 0.6
            }
          }
        }
      }
      // clamp & ground
      n.y = this.world.groundHeight(n.x, n.z)
      n.anim += dt * (n.speed > 0.1 ? 2.2 + n.speed * 2.4 : 0.8)
    }
    this.updateInstances(dt, env)
  }

  updateInstances(dt, env) {
    const count = this.active.length
    for (const p of this.parts) { p.count = count }
    const root = this._root
    const m1 = this._m1, m2 = this._m2
    const posV = this._v, scaleV = this._s, q = this._q
    const rain = env.rainAmount > 0.18

    const setPart = (mesh, i, ox, oy, oz, rx, rz, sx, sy, sz, color) => {
      posV.set(ox, oy, oz)
      q.setFromEuler(new THREE.Euler(rx, 0, rz))
      scaleV.set(sx, sy, sz)
      m2.compose(posV, q, scaleV)
      m1.multiplyMatrices(root, m2)
      mesh.setMatrixAt(i, m1)
      if (color !== undefined) mesh.setColorAt(i, color instanceof THREE.Color ? color : new THREE.Color(color))
    }

    for (let i = 0; i < count; i++) {
      const n = this.active[i]
      const id = n.identity
      const s = n.heightScale
      const w = n.widthScale
      const bob = n.speed > 0.2 ? Math.abs(Math.sin(n.anim)) * 0.035 : Math.sin(this.clock * 1.3 + i) * 0.006
      const rootY = n.y + bob - (n.knocked > 0 ? 0.75 : 0)
      posV.set(n.x, rootY, n.z)
      q.setFromEuler(new THREE.Euler(n.knocked > 0 ? -Math.PI / 2 : 0, n.yaw, 0))
      scaleV.set(s * w, s, s * w)
      root.compose(posV, q, scaleV)

      const swing = n.speed > 0.2 ? Math.sin(n.anim) * 0.55 : Math.sin(this.clock * 0.8 + i) * 0.03
      const armSwing = n.state === 'talk' ? Math.sin(this.clock * 2 + i) * 0.22 - 0.2 : -swing * 0.75
      const legSwing = n.speed > 0.2 ? swing : 0
      const shirt = new THREE.Color(id.shirt)
      const skin = new THREE.Color(id.skin)
      const pants = new THREE.Color(id.pants)
      const hairC = new THREE.Color(id.hair)

      setPart(this.torso, i, 0, 1.16, 0, 0, 0, 0.52, 0.64, 0.3, shirt)
      setPart(this.head, i, 0, 1.72, 0, 0, 0, 0.36, 0.4, 0.36, skin)
      setPart(this.hair, i, 0, 1.78, 0, 0, 0, 0.4, 0.42, 0.4, hairC)
      setPart(this.eyes, i, 0, 1.75, n.knocked > 0 ? 0.16 : 0.17, 0, 0, 0.18, 0.028, 0.02, 0x111111)
      setPart(this.armL, i, -0.32, 1.45, 0, armSwing, 0.08, 0.135, 0.58, 0.135, skin)
      setPart(this.armR, i, 0.32, 1.45, 0, -armSwing, -0.08, 0.135, 0.58, 0.135, skin)
      setPart(this.legL, i, -0.14, 0.86, 0, legSwing, 0, 0.185, 0.84, 0.2, pants)
      setPart(this.legR, i, 0.14, 0.86, 0, -legSwing, 0, 0.185, 0.84, 0.2, pants)
      if (id.hasBag && n.knocked <= 0) {
        setPart(this.bag, i, 0, 1.12, -0.24, 0, 0, 0.32, 0.36, 0.16, new THREE.Color(0x38414a))
      } else {
        setPart(this.bag, i, 0, -50, 0, 0, 0, 0.001, 0.001, 0.001, new THREE.Color(0x38414a))
      }
      if (rain && n.hasUmbrella) {
        setPart(this.umbrella, i, 0.08, 2.25, 0.05, 0, 0, 1.0, 0.7, 1.0, new THREE.Color(0x222a33))
      } else {
        setPart(this.umbrella, i, 0, -50, 0, 0, 0, 0.001, 0.001, 0.001)
      }
    }
    for (const p of this.parts) {
      p.instanceMatrix.needsUpdate = true
      if (p.instanceColor) p.instanceColor.needsUpdate = true
    }
  }

  getTalkableInfo(npc) {
    return {
      name: npc.identity.name,
      age: npc.identity.age,
      job: npc.identity.job,
      traits: npc.identity.traits,
      mood: npc.mood,
      district: npc.identity.district,
      team: npc.identity.team,
      memory: npc.identity.memory,
    }
  }
}
