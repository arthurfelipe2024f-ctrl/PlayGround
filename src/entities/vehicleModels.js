import * as THREE from 'three'
import { merge, colorize } from '../world/layout.js'
import { canvasTexture } from '../core/utils.js'

const glassMat = new THREE.MeshStandardMaterial({ color: 0x162228, roughness: 0.08, metalness: 0.9, envMapIntensity: 1.6 })
const wheelMat = new THREE.MeshStandardMaterial({ color: 0x141414, roughness: 0.85 })
const rimMat = new THREE.MeshStandardMaterial({ color: 0xb9bcc0, roughness: 0.35, metalness: 0.9 })
const headMat = new THREE.MeshStandardMaterial({ color: 0xfff4d8, emissive: 0xffe2a0, emissiveIntensity: 1.2 })
const tailMat = new THREE.MeshStandardMaterial({ color: 0x8e1a12, emissive: 0xff2a1a, emissiveIntensity: 1.0 })
const trimMat = new THREE.MeshStandardMaterial({ color: 0x1a1d20, roughness: 0.6, metalness: 0.3 })

function part(list, w, h, d, x, y, z, color, rx = 0, ry = 0) {
  const g = new THREE.BoxGeometry(w, h, d)
  if (rx) g.rotateX(rx)
  if (ry) g.rotateY(ry)
  g.translate(x, y, z)
  colorize(g, color)
  list.push(g)
  return g
}

function wheel(x, y, z, radius = 0.34, width = 0.24) {
  const g = new THREE.CylinderGeometry(radius, radius, width, 12)
  g.rotateZ(Math.PI / 2)
  g.translate(x, y, z)
  return g
}

function makeWheels(positions, radius = 0.34, width = 0.24, detailed = false) {
  const wheels = []
  const geos = positions.map(([x, z]) => wheel(x, radius, z, radius, width))
  const merged = merge(geos, null).geometry
  const mesh = new THREE.Mesh(merged, wheelMat)
  mesh.castShadow = true
  wheels.push(mesh)
  if (detailed) {
    // separate steerable front wheels for the player car
    mesh.visible = false
    const list = []
    for (const [x, z] of positions) {
      const w = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, width, 14).rotateZ(Math.PI / 2), wheelMat)
      w.position.set(x, radius, z)
      w.castShadow = true
      list.push(w)
      const rim = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.58, radius * 0.58, width + 0.02, 10).rotateZ(Math.PI / 2), rimMat)
      rim.position.set(x, radius, z)
      list.push(rim)
    }
    wheels.push(...list)
  }
  return wheels
}

export function createCar(type = 'hatch', color = 0xd94f3d, detailed = false) {
  const group = new THREE.Group()
  const bodyParts = []
  const glassParts = []
  const front = [], rear = []
  let wheelInfo = { r: 0.34, positions: [[-0.82, 1.25], [0.82, 1.25], [-0.82, -1.25], [0.82, -1.25]] }
  let length = 4
  let name = 'Carro popular'

  if (type === 'hatch' || type === 'sedan' || type === 'taxi' || type === 'suv' || type === 'pickup' || type === 'police') {
    const isSUV = type === 'suv' || type === 'police'
    const isPickup = type === 'pickup'
    const isSedan = type === 'sedan' || type === 'taxi' || type === 'police'
    const w = isSUV ? 1.95 : 1.78
    const l = isPickup ? 5.15 : isSedan ? 4.65 : 3.95
    const ride = isSUV ? 0.58 : 0.5
    const paint = type === 'taxi' ? 0xf2c230 : type === 'police' ? 0x1d2a3a : color
    length = l
    name = type === 'taxi' ? 'Táxi' : type === 'police' ? 'Viatura' : isPickup ? 'Picape' : isSUV ? 'SUV' : isSedan ? 'Sedã' : 'Hatch'
    part(bodyParts, w, 0.46, l, 0, ride, 0, paint)
    part(bodyParts, w * 0.98, 0.16, l * 0.98, 0, ride + 0.28, 0, paint)
    // hood + bumpers
    part(bodyParts, w * 0.92, 0.16, 0.75, 0, ride + 0.3, l / 2 - 0.5, paint)
    part(bodyParts, w * 0.96, 0.22, 0.3, 0, ride - 0.05, l / 2 - 0.08, 0x22262a)
    part(bodyParts, w * 0.96, 0.22, 0.3, 0, ride - 0.05, -l / 2 + 0.08, 0x22262a)
    part(bodyParts, w * 0.6, 0.18, 0.1, 0, ride + 0.1, l / 2 + 0.02, 0x101214)
    part(bodyParts, w * 0.35, 0.1, 0.06, 0, ride + 0.18, l / 2 + 0.03, 0xd8d8d8)
    // cabin
    const cabL = isPickup ? 1.55 : isSedan ? 2.1 : 1.85
    const cabZ = isPickup ? 0.75 : isSedan ? -0.15 : -0.2
    part(bodyParts, w * 0.9, 0.5, cabL, 0, ride + 0.62, cabZ, paint)
    part(bodyParts, w * 0.82, 0.06, cabL * 0.92, 0, ride + 0.87, cabZ, paint)
    // pillars
    for (const [px, pz] of [[-w * 0.44, cabZ + cabL / 2 - 0.08], [w * 0.44, cabZ + cabL / 2 - 0.08], [-w * 0.44, cabZ - cabL / 2 + 0.08], [w * 0.44, cabZ - cabL / 2 + 0.08]]) {
      part(bodyParts, 0.07, 0.5, 0.1, px, ride + 0.6, pz, paint)
    }
    // glass band
    part(glassParts, w * 0.87, 0.44, cabL * 0.92, 0, ride + 0.65, cabZ, 0x000000)
    // windshield/back angles
    const ws = new THREE.BoxGeometry(w * 0.84, 0.04, cabL * 0.5)
    ws.rotateX(-0.55)
    ws.translate(0, ride + 0.7, cabZ + cabL / 2 - 0.1)
    colorize(ws, 0x000000)
    glassParts.push(ws)
    const rs = new THREE.BoxGeometry(w * 0.84, 0.04, cabL * 0.5)
    rs.rotateX(0.55)
    rs.translate(0, ride + 0.7, cabZ - cabL / 2 + 0.1)
    colorize(rs, 0x000000)
    glassParts.push(rs)
    // mirrors
    part(bodyParts, 0.18, 0.1, 0.12, -w / 2 - 0.08, ride + 0.8, cabZ + cabL / 2 - 0.2, 0x1b1e21)
    part(bodyParts, 0.18, 0.1, 0.12, w / 2 + 0.08, ride + 0.8, cabZ + cabL / 2 - 0.2, 0x1b1e21)
    // lights
    for (const sx of [-1, 1]) {
      part(front, 0.32, 0.12, 0.06, sx * w * 0.3, ride + 0.12, l / 2 + 0.02, 0xffffff)
      part(rear, 0.3, 0.14, 0.06, sx * w * 0.31, ride + 0.14, -l / 2 - 0.02, 0xffffff)
    }
    if (isPickup) {
      part(bodyParts, w * 0.94, 0.1, 2.1, 0, ride + 0.32, -1.35, paint)
      for (const sx of [-1, 1]) part(bodyParts, 0.12, 0.45, 2.1, sx * w * 0.46, ride + 0.55, -1.35, paint)
      part(bodyParts, w * 0.94, 0.4, 0.1, 0, ride + 0.5, -l / 2 + 0.1, paint)
    }
    if (isSUV) {
      part(bodyParts, w * 1.01, 0.1, l * 0.7, 0, ride + 0.92, -0.1, 0x1a1d20)
      part(bodyParts, 0.09, 0.75, 0.09, -w * 0.35, ride + 0.85, l / 2 - 0.4, 0x22262a)
    }
    wheelInfo = { r: ride + 0.02, positions: [[-w / 2 + 0.03, l / 2 - 0.85], [w / 2 - 0.03, l / 2 - 0.85], [-w / 2 + 0.03, -l / 2 + 0.85], [w / 2 - 0.03, -l / 2 + 0.85]] }
    if (type === 'taxi') {
      const signTex = canvasTexture(128, 48, (ctx, w2, h2) => {
        ctx.fillStyle = '#ffd43b'; ctx.fillRect(0, 0, w2, h2)
        ctx.fillStyle = '#111'; ctx.font = 'bold 30px Arial'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('TÁXI', w2 / 2, h2 / 2)
      }, { repeat: false })
      const sign = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.22, 0.35), [
        new THREE.MeshStandardMaterial({ map: signTex }), new THREE.MeshStandardMaterial({ map: signTex }),
        new THREE.MeshStandardMaterial({ color: 0x222 }), new THREE.MeshStandardMaterial({ color: 0x222 }),
        new THREE.MeshStandardMaterial({ map: signTex }), new THREE.MeshStandardMaterial({ map: signTex }),
      ])
      sign.position.set(0, ride + 0.98, cabZ)
      group.add(sign)
    }
    if (type === 'police') {
      part(bodyParts, w * 0.5, 0.3, l * 0.6, 0, ride + 0.25, 0, 0xf0efe8)
      part(bodyParts, w * 0.52, 0.26, 0.35, 0, ride + 0.25, l / 2 - 0.4, 0xf0efe8)
      part(bodyParts, 0.5, 0.1, 0.9, 0, ride + 0.28, -0.2, 0x0d5c9e)
      name = 'Viatura'
    }
  } else if (type === 'bus') {
    const w = 2.55, l = 11.4
    name = 'Ônibus urbano'
    length = l
    part(bodyParts, w, 1.3, l, 0, 0.95, 0, 0xf2c230)
    part(bodyParts, w, 0.7, l, 0, 2.35, 0, 0xf2c230)
    part(bodyParts, w * 0.98, 1.1, l * 0.98, 0, 1.75, 0, 0xf2c230)
    part(glassParts, w * 1.005, 0.9, l * 0.9, 0, 2.0, 0, 0x000000)
    part(glassParts, w * 0.9, 1.1, 0.1, 0, 2.0, l / 2 + 0.01, 0x000000)
    part(glassParts, w * 0.9, 0.85, 0.1, 0, 2.1, -l / 2 - 0.01, 0x000000)
    part(bodyParts, w, 0.35, l * 0.99, 0, 0.3, 0, 0x2f5e3f)
    part(bodyParts, 0.8, 1.9, 0.1, 1.0, 1.2, l / 2 + 0.02, 0x1a2228)
    part(bodyParts, w + 0.06, 0.1, 2.4, 0, 2.75, 0.5, 0xd9d5c8)
    const destTex = canvasTexture(512, 96, (ctx, w2, h2) => {
      ctx.fillStyle = '#101010'; ctx.fillRect(0, 0, w2, h2)
      ctx.fillStyle = '#ffb020'; ctx.font = 'bold 52px Arial'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
      ctx.fillText('VIAÇÃO BRASIL — CENTRO', w2 / 2, h2 / 2)
    }, { repeat: false })
    const dest = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 0.42), new THREE.MeshBasicMaterial({ map: destTex }))
    dest.position.set(0, 2.72, l / 2 + 0.02)
    group.add(dest)
    for (const sx of [-1, 1]) {
      part(front, 0.5, 0.2, 0.08, sx * 0.8, 0.65, l / 2 + 0.02, 0xffffff)
      part(rear, 0.4, 0.2, 0.08, sx * 0.85, 0.7, -l / 2 - 0.02, 0xffffff)
    }
    wheelInfo = { r: 0.52, positions: [[-1.15, 3.7], [1.15, 3.7], [-1.15, -3.1], [1.15, -3.1], [-1.15, -4.0], [1.15, -4.0]] }
  } else if (type === 'moto') {
    name = 'Motocicleta'
    length = 2.1
    const black = 0x1a1a1a
    part(bodyParts, 0.3, 0.35, 1.2, 0, 0.85, 0, color)
    part(bodyParts, 0.34, 0.16, 0.55, 0, 1.02, 0.25, color)
    part(bodyParts, 0.24, 0.18, 0.95, 0, 0.9, -0.15, black)
    part(bodyParts, 0.1, 0.55, 0.1, 0, 0.5, 0.62, 0xb0b3b6)
    part(bodyParts, 0.62, 0.06, 0.1, 0, 1.18, 0.6, 0x222222)
    part(bodyParts, 0.1, 0.1, 0.25, 0, 0.62, 0.5, 0xfff2c0)
    part(bodyParts, 0.12, 0.08, 0.08, 0, 0.52, -0.75, 0xff2a1a)
    wheelInfo = { r: 0.4, positions: [[0, 0.82], [0, -0.82]] }
    // rider
    const riderMat = new THREE.MeshStandardMaterial({ color: 0x2b3a55, roughness: 0.8 })
    const helmetMat = new THREE.MeshStandardMaterial({ color: 0xe8e2d0, roughness: 0.3, metalness: 0.4 })
    const rider = new THREE.Mesh(new THREE.CapsuleGeometry(0.18, 0.35, 4, 8), riderMat)
    rider.position.set(0, 1.55, -0.1)
    group.add(rider)
    const helmet = new THREE.Mesh(new THREE.SphereGeometry(0.17, 10, 8), helmetMat)
    helmet.position.set(0, 1.9, -0.05)
    group.add(helmet)
  } else if (type === 'helicopter') {
    name = 'Helicóptero'
    length = 6
    part(bodyParts, 1.6, 1.4, 3.2, 0, 1.7, 0, 0x22303c)
    part(bodyParts, 1.5, 1.0, 1.7, 0, 1.3, 1.7, 0x22303c)
    part(glassParts, 1.35, 1.05, 1.3, 0, 1.75, 1.6, 0x000000)
    part(bodyParts, 0.5, 0.4, 4.2, 0, 1.85, -3.3, 0x22303c)
    part(bodyParts, 0.2, 1.5, 0.4, 0, 2.4, -5.1, 0x22303c)
    part(bodyParts, 1.9, 0.12, 1.0, 0, 1.0, 0, 0xd8d5cc)
    part(bodyParts, 0.12, 0.5, 0.12, -0.8, 0.55, 0.7, 0x777)
    part(bodyParts, 0.12, 0.5, 0.12, 0.8, 0.55, 0.7, 0x777)
    part(bodyParts, 0.12, 0.5, 0.12, -0.8, 0.55, -0.8, 0x777)
    part(bodyParts, 0.12, 0.5, 0.12, 0.8, 0.55, -0.8, 0x777)
    const rotor = new THREE.Group()
    for (let i = 0; i < 4; i++) {
      const blade = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.04, 5.2), trimMat)
      blade.position.z = 0
      blade.rotation.y = i * Math.PI / 2
      rotor.add(blade)
    }
    rotor.position.set(0, 2.8, 0)
    group.add(rotor)
    group.userData.rotor = rotor
    const tailRotor = new THREE.Group()
    for (let i = 0; i < 3; i++) {
      const blade = new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.1, 0.16), trimMat)
      blade.rotation.z = i * Math.PI / 3
      tailRotor.add(blade)
    }
    tailRotor.position.set(0.2, 2.35, -5.1)
    tailRotor.rotation.y = Math.PI / 2
    group.add(tailRotor)
    group.userData.tailRotor = tailRotor
  } else if (type === 'boat') {
    name = 'Barco'
    length = 7
    part(bodyParts, 2.0, 0.9, 6.2, 0, 0.5, 0, 0xeeeae0)
    part(bodyParts, 1.6, 0.5, 4.2, 0, 0.95, -0.3, 0x2f6a9a)
    part(glassParts, 1.4, 0.5, 1.4, 0, 1.35, 0.5, 0x000000)
    part(bodyParts, 1.8, 0.1, 1.6, 0, 1.68, 0.4, 0xf2f0e8)
    part(bodyParts, 1.2, 0.3, 4.0, 0, 0.98, -0.2, 0xb99a6e)
    part(bodyParts, 0.12, 0.8, 0.12, 0, 1.2, -2.6, 0x888888)
    part(rear, 0.3, 0.2, 0.1, 0, 1.4, -3.05, 0xffffff)
    group.userData.boat = true
  } else {
    // fallback hatch
    return createCar('hatch', color, detailed)
  }

  const bodyMat = new THREE.MeshStandardMaterial({
    vertexColors: true, roughness: 0.32, metalness: 0.6, envMapIntensity: 1.25,
  })
  const bodyGeo = merge(bodyParts, null).geometry
  const body = new THREE.Mesh(bodyGeo, bodyMat)
  body.castShadow = true
  body.receiveShadow = true
  group.add(body)

  if (glassParts.length) {
    const gm = new THREE.Mesh(merge(glassParts, null).geometry, glassMat)
    gm.castShadow = false
    group.add(gm)
    group.userData.glass = gm
  }
  if (front.length) {
    const f = new THREE.Mesh(merge(front, null).geometry, headMat)
    group.add(f)
    group.userData.headlights = f
  }
  if (rear.length) {
    const r = new THREE.Mesh(merge(rear, null).geometry, tailMat)
    group.add(r)
    group.userData.taillights = r
  }
  const wheels = makeWheels(wheelInfo.positions, wheelInfo.r, type === 'bus' ? 0.34 : 0.22, detailed)
  for (const w of wheels) { if (w) { group.add(w) } }
  group.userData.wheels = wheels
  group.userData.type = type
  group.userData.length = length
  group.userData.name = name
  group.userData.paint = color

  if (type === 'police') {
    const red = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.16, 0.22), new THREE.MeshStandardMaterial({ color: 0xff2211, emissive: 0xff2211, emissiveIntensity: 1 }))
    red.position.set(-0.35, 1.18, -0.2)
    const blue = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.16, 0.22), new THREE.MeshStandardMaterial({ color: 0x2255ff, emissive: 0x2255ff, emissiveIntensity: 0.3 }))
    blue.position.set(0.35, 1.18, -0.2)
    group.add(red, blue)
    group.userData.lightbar = { red, blue }
  }
  if (type === 'boat') group.userData.isBoat = true
  if (type === 'helicopter') group.userData.isHeli = true
  return group
}
