import * as THREE from 'three'
import { SHOPS } from '../world/buildings.js'
import { LANDMARKS } from '../world/buildings.js'
import { pick, fmtBRL, clamp } from '../core/utils.js'

const JOBS = [
  { id: 'entrega', name: 'Entregador RangoJá', icon: '🛵', desc: 'Retire o pedido no Mercado Popular e entregue no destino.', base: 95, level: 1, xp: 0, color: '#e8803a' },
  { id: 'taxi', name: 'Motorista de aplicativo', icon: '🚕', desc: 'Busque o passageiro no ponto de táxi e leve ao destino.', base: 70, level: 1, xp: 0, color: '#f2c230' },
  { id: 'corrida', name: 'Corrida de rua', icon: '🏁', desc: 'Passe por 5 checkpoints antes do tempo acabar.', base: 650, level: 1, xp: 0, color: '#d94f3d' },
  { id: 'pesca', name: 'Pescador', icon: '🎣', desc: 'Pesque no píer da praia e venda o pescado.', base: 45, level: 1, xp: 0, color: '#2f7fb8' },
  { id: 'mecanico', name: 'Ajudante de oficina', icon: '🔧', desc: 'Conserte veículos na Oficina do Baiano.', base: 120, level: 1, xp: 0, color: '#8a9198' },
]

const PROPERTIES = [
  { id: 'kitnet', name: 'Kitnet da Praia', price: 0, owned: true, icon: '🏠', desc: 'Seu cantinho em Copacabana, a 30 segundos do mar.', income: 0 },
  { id: 'apto', name: 'Apartamento Copacabana', price: 380000, icon: '🏢', desc: '2 quartos, vista lateral do mar, portaria 24h.', income: 1800 },
  { id: 'casa', name: 'Casa nos Jardins', price: 620000, icon: '🏡', desc: '3 quartos, quintal com mangueira e churrasqueira.', income: 2600 },
  { id: 'cobertura', name: 'Cobertura Ipanema', price: 1450000, icon: '🌅', desc: 'Piscina privativa, vista do Arpoador e do Cristo.', income: 6500 },
  { id: 'loja', name: 'Loja no Centro', price: 250000, icon: '🏪', desc: 'Ponto comercial movimentado na Av. Paulista.', income: 1400 },
  { id: 'fazenda', name: 'Sítio Boa Vista', price: 890000, icon: '🌾', desc: 'Gado, horta e um pôr do sol sem fim no interior.', income: 3100 },
]

export class Economy {
  constructor(scene, world, player, npcs) {
    this.scene = scene
    this.world = world
    this.player = player
    this.npcs = npcs
    this.jobs = JOBS.map(j => ({ ...j }))
    this.activeJob = null
    this.objective = null
    this.raceTimer = 0
    this.raceIndex = 0
    this.deliveryStage = 0
    this.properties = PROPERTIES.map(p => ({ ...p }))
    this.taxesDue = 0
    this.day = 1
    this.lastObjectivePos = null
    this.buildBeacon()
    this.fishing = { active: false, t: 0, pos: 0.1, dir: 1, zone: 0.5, width: 0.14 }
  }

  buildBeacon() {
    const g = new THREE.Group()
    const ring = new THREE.Mesh(new THREE.RingGeometry(1.1, 1.5, 32), new THREE.MeshBasicMaterial({ color: 0xffd23b, transparent: true, opacity: 0.85, side: THREE.DoubleSide, depthWrite: false }))
    ring.rotation.x = -Math.PI / 2
    ring.position.y = 0.2
    g.add(ring)
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 14, 16, 1, true), new THREE.MeshBasicMaterial({ color: 0xffd23b, transparent: true, opacity: 0.14, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending }))
    shaft.position.y = 7
    g.add(shaft)
    g.visible = false
    this.scene.add(g)
    this.beacon = g
    this.beaconRing = ring
  }

  getJob(id) { return this.jobs.find(j => j.id === id) }

  startJob(id) {
    const job = this.getJob(id)
    if (!job) return { ok: false, message: 'Emprego não encontrado' }
    if (this.activeJob) return { ok: false, message: 'Finalize o trabalho atual primeiro' }
    this.activeJob = job
    this.raceIndex = 0
    if (id === 'entrega') {
      this.deliveryStage = 0
      this.setObjective(-198, 589, 'Retirar pedido no Mercado Popular')
      window.dispatchEvent(new CustomEvent('gta:notify', { detail: { text: 'Trabalho aceito: Entregador RangoJá. Vá até o Mercado Popular.', kind: 'success' } }))
    } else if (id === 'taxi') {
      this.setObjective(-168, 596, 'Passageiro esperando no ponto de táxi')
      window.dispatchEvent(new CustomEvent('gta:notify', { detail: { text: 'Trabalho aceito: Motorista de app. Pegue um carro e busque o passageiro.', kind: 'success' } }))
    } else if (id === 'corrida') {
      const spots = this.raceSpots()
      this.setObjective(spots[0].x, spots[0].z, 'Checkpoint 1 de 5')
      this.raceTimer = 150
      window.dispatchEvent(new CustomEvent('gta:notify', { detail: { text: 'Corrida de rua iniciada! Passe pelos 5 checkpoints.', kind: 'success' } }))
    } else if (id === 'pesca') {
      this.setObjective(150, 832, 'Pesque no fim do píer')
      window.dispatchEvent(new CustomEvent('gta:notify', { detail: { text: 'Vá até o píer e use [E] para pescar. Pressione [ESPAÇO] na hora certa!', kind: 'success' } }))
    } else if (id === 'mecanico') {
      this.setObjective(-198 + 11 * 36, 589, 'Atenda na Oficina do Baiano')
      window.dispatchEvent(new CustomEvent('gta:notify', { detail: { text: 'Trabalho aceito: Ajudante de oficina. Conserte veículos na oficina.', kind: 'success' } }))
    }
    return { ok: true }
  }

  raceSpots() {
    const base = [[-240, 360], [-120, 120], [120, -120], [360, 240], [240, 600]]
    return base.map(([x, z]) => ({ x, z }))
  }

  setObjective(x, z, label) {
    this.objective = { x, z, label, radius: 5 }
    if (this.beacon) {
      this.beacon.visible = true
      this.beacon.position.set(x, 0, z)
    }
  }

  clearObjective() {
    this.objective = null
    if (this.beacon) this.beacon.visible = false
  }

  completeJob(reason = '') {
    if (!this.activeJob) return
    const job = this.activeJob
    if (job.id === 'pesca') { this.activeJob = null; this.clearObjective(); return }
    const dist = Math.hypot(this.player.pos.x - (Object.values(this.deliveryStage ? {} : {})[0] || 0), 0)
    let reward = job.base
    if (job.id === 'entrega') reward = 95 + Math.round(Math.random() * 40)
    if (job.id === 'taxi') reward = 70 + Math.round(Math.random() * 50)
    if (job.id === 'corrida') reward = 650
    reward = Math.round(reward * (1 + (job.level - 1) * 0.12))
    job.xp += 25 + (job.id === 'corrida' ? 50 : 0)
    while (job.xp >= job.level * 100) { job.xp -= job.level * 100; job.level++; window.dispatchEvent(new CustomEvent('gta:notify', { detail: { text: `${job.name}: nível ${job.level}! Pagamentos +12%.`, kind: 'success' } })) }
    this.player.money += reward
    this.player.stats.mood = clamp(this.player.stats.mood + 6, 0, 100)
    this.activeJob = null
    this.raceIndex = 0
    this.deliveryStage = 0
    this.clearObjective()
    window.dispatchEvent(new CustomEvent('gta:notify', { detail: { text: `Trabalho concluído! +${fmtBRL(reward)}${reason ? ' — ' + reason : ''}`, kind: 'success' } }))
    window.dispatchEvent(new CustomEvent('gta:jobDone', { detail: { reward, job: job.id } }))
    void dist
  }

  update(dt, env, vehicles) {
    if (this.beacon) {
      const t = performance.now() * 0.001
      this.beaconRing.scale.setScalar(1 + Math.sin(t * 2.5) * 0.08)
      this.beacon.rotation.y = t * 0.4
    }
    if (this.fishing.active) this.updateFishing(dt)
    if (!this.activeJob) return
    const job = this.activeJob
    const p = this.player.pos
    if (job.id === 'corrida') {
      this.raceTimer -= dt
      if (this.raceTimer <= 0) {
        this.activeJob = null
        this.clearObjective()
        window.dispatchEvent(new CustomEvent('gta:notify', { detail: { text: 'Tempo esgotado! A corrida foi perdida.', kind: 'danger' } }))
        return
      }
      const spots = this.raceSpots()
      const sp = spots[this.raceIndex]
      if (sp && Math.hypot(p.x - sp.x, p.z - sp.z) < 8) {
        this.raceIndex++
        if (this.raceIndex >= spots.length) this.completeJob('Corrida vencida!')
        else {
          this.setObjective(spots[this.raceIndex].x, spots[this.raceIndex].z, `Checkpoint ${this.raceIndex + 1} de 5`)
          window.dispatchEvent(new CustomEvent('gta:notify', { detail: { text: `Checkpoint ${this.raceIndex}/5 — ${Math.ceil(this.raceTimer)}s restantes` } }))
        }
      }
      return
    }
    if (!this.objective) return
    const d = Math.hypot(p.x - this.objective.x, p.z - this.objective.z)
    if (job.id === 'entrega') {
      if (this.deliveryStage === 0 && d < 6) {
        this.deliveryStage = 1
        const spots = LANDMARKS.filter(l => Math.hypot(l.x - p.x, l.z - p.z) > 150 && Math.hypot(l.x - p.x, l.z - p.z) < 600)
        const dest = pick(Math.random, spots.length ? spots : LANDMARKS)
        this.setObjective(dest.x, dest.z, `Entregar pedido em ${dest.name}`)
        window.dispatchEvent(new CustomEvent('gta:notify', { detail: { text: `Pedido coletado! Entregue em ${dest.name}.` } }))
      } else if (this.deliveryStage === 1 && d < 7) {
        this.completeJob('Entrega realizada')
      }
    } else if (job.id === 'taxi') {
      if (this.deliveryStage === 0 && d < 7) {
        this.deliveryStage = 1
        const spots = LANDMARKS.filter(l => Math.hypot(l.x - p.x, l.z - p.z) > 200 && Math.hypot(l.x - p.x, l.z - p.z) < 700)
        const dest = pick(Math.random, spots.length ? spots : LANDMARKS)
        this.setObjective(dest.x, dest.z, `Levar passageiro até ${dest.name}`)
        window.dispatchEvent(new CustomEvent('gta:notify', { detail: { text: `Passageiro embarcou! Destino: ${dest.name}.` } }))
        if (!vehicles.active) window.dispatchEvent(new CustomEvent('gta:notify', { detail: { text: 'O passageiro estranhou: você está a pé! Pegue um carro.', kind: 'danger' } }))
      } else if (this.deliveryStage === 1 && d < 9 && vehicles.active) {
        this.completeJob('Corrida finalizada')
      }
    } else if (job.id === 'mecanico') {
      if (d < 6) {
        this.setObjective(-198 + 11 * 36, 589, 'Aguardando veículo para conserto')
      }
    }
  }

  startFishing() {
    this.fishing.active = true
    this.fishing.t = 0
    this.fishing.pos = 0.08
    this.fishing.dir = 1
    this.fishing.zone = 0.35 + Math.random() * 0.4
    window.dispatchEvent(new CustomEvent('gta:fishingStart'))
  }

  updateFishing(dt) {
    const f = this.fishing
    f.t += dt
    f.pos += f.dir * dt * (0.55 + f.t * 0.03)
    if (f.pos > 1) { f.pos = 1; f.dir = -1 }
    if (f.pos < 0) { f.pos = 0; f.dir = 1 }
  }

  finishFishing() {
    if (!this.fishing.active) return
    const f = this.fishing
    f.active = false
    const hit = Math.abs(f.pos - f.zone) < f.width
    if (hit) {
      const fish = pick(Math.random, ['Tilápia', 'Robalo', 'Sardinha', 'Bagre', 'Garoupa'])
      const value = 20 + Math.round(Math.random() * 70)
      this.player.addItem({ id: 'peixe', name: fish, qty: 1, icon: '🐟', type: 'food', value: 30, price: value })
      this.player.money += value
      window.dispatchEvent(new CustomEvent('gta:notify', { detail: { text: `Você pescou um(a) ${fish}! Vendido por ${fmtBRL(value)}.`, kind: 'success' } }))
    } else {
      window.dispatchEvent(new CustomEvent('gta:notify', { detail: { text: 'O peixe escapou... tente de novo.', kind: 'danger' } }))
    }
    window.dispatchEvent(new CustomEvent('gta:fishingEnd', { detail: { hit } }))
    if (this.activeJob && this.activeJob.id === 'pesca') this.activeJob = null
  }

  cancelJob() {
    if (!this.activeJob) return
    this.activeJob = null
    this.clearObjective()
    window.dispatchEvent(new CustomEvent('gta:notify', { detail: { text: 'Trabalho cancelado.' } }))
  }

  deposit(v) {
    v = Math.min(v, this.player.money)
    if (v <= 0) return false
    this.player.money -= v
    this.player.bank += v
    window.dispatchEvent(new CustomEvent('gta:notify', { detail: { text: `${fmtBRL(v)} depositado no Banco Verde.` } }))
    return true
  }

  withdraw(v) {
    v = Math.min(v, this.player.bank)
    if (v <= 0) return false
    this.player.bank -= v
    this.player.money += v
    window.dispatchEvent(new CustomEvent('gta:notify', { detail: { text: `${fmtBRL(v)} sacado.` } }))
    return true
  }

  pix(value, name = 'Contato') {
    if (value <= 0 || value > this.player.bank) return { ok: false, message: 'Saldo insuficiente' }
    this.player.bank -= value
    if (name === 'Maria Silva') window.dispatchEvent(new CustomEvent('gta:notify', { detail: { text: `PIX de ${fmtBRL(value)} enviado para ${name}.`, kind: 'success' } }))
    else window.dispatchEvent(new CustomEvent('gta:notify', { detail: { text: `PIX de ${fmtBRL(value)} enviado para ${name}. Comprovante salvo.`, kind: 'success' } }))
    return { ok: true }
  }

  buyProperty(id) {
    const p = this.properties.find(p => p.id === id)
    if (!p) return { ok: false, message: 'Imóvel não encontrado' }
    if (p.owned) return { ok: false, message: 'Você já é proprietário' }
    if (this.player.bank < p.price) return { ok: false, message: `Saldo insuficiente. Faltam ${fmtBRL(p.price - this.player.bank)}` }
    this.player.bank -= p.price
    p.owned = true
    this.player.stats.mood = clamp(this.player.stats.mood + 10, 0, 100)
    window.dispatchEvent(new CustomEvent('gta:notify', { detail: { text: `Parabéns! Você comprou: ${p.name}.`, kind: 'success' } }))
    return { ok: true }
  }

  onNewDay(day) {
    this.day = day
    const rent = 45
    this.player.money = Math.max(0, this.player.money - rent)
    window.dispatchEvent(new CustomEvent('gta:notify', { detail: { text: `Dia ${day} — aluguel da kitnet debitado: ${fmtBRL(rent)}.` } }))
    let income = 0
    for (const p of this.properties) if (p.owned) income += p.income
    if (income > 0) {
      this.player.bank += income
      window.dispatchEvent(new CustomEvent('gta:notify', { detail: { text: `Rendimentos de aluguel: +${fmtBRL(income)}.`, kind: 'success' } }))
    }
  }

  serialize() {
    return {
      jobs: this.jobs, activeJob: this.activeJob?.id || null, properties: this.properties,
      day: this.day,
    }
  }

  load(data) {
    if (!data) return
    if (Array.isArray(data.jobs)) {
      for (const saved of data.jobs) {
        const job = this.jobs.find(j => j.id === saved.id)
        if (job) Object.assign(job, saved)
      }
      if (data.activeJob) this.activeJob = this.jobs.find(j => j.id === data.activeJob) || null
    }
    if (Array.isArray(data.properties)) {
      for (const saved of data.properties) {
        const prop = this.properties.find(p => p.id === saved.id)
        if (prop) Object.assign(prop, saved)
      }
    }
    if (typeof data.day === 'number') this.day = data.day
  }
}
