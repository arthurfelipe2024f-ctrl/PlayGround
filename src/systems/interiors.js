import * as THREE from 'three';
import { clamp, rand, pick, TAU } from '../core/utils.js';
import { makeInteriorTextures } from '../world/textures.js';

const THEMES = {
  apartment: { wall: 0xe4dccd, accent: 0xff3d81, floor: 0x8a6547, name: 'SEU APARTAMENTO' },
  club: { wall: 0x18121f, accent: 0xff3d81, floor: 0x201828, name: 'CLUB NEON' },
  gunshop: { wall: 0x2a2c30, accent: 0xff4d5e, floor: 0x3a3c40, name: 'ARMAS VICE' },
  clothes: { wall: 0xf2ece2, accent: 0xff5d9a, floor: 0xd8c8b0, name: 'PRAIA MODA' },
  bank: { wall: 0xe8e4da, accent: 0xffcf5c, floor: 0xcfc8b8, name: 'BANCO VICE' },
  hospital: { wall: 0xe8f0f4, accent: 0x4aa8ff, floor: 0xd0d8dc, name: 'HOSPITAL VICE' },
  market: { wall: 0xf0eee6, accent: 0x5ce88a, floor: 0xc8c4b8, name: 'MERCADO TROPICAL' },
  casino: { wall: 0x2a1420, accent: 0xffcf5c, floor: 0x3a1a28, name: 'CASSINO SOL' },
  garage: { wall: 0x4a4e52, accent: 0x2ee6d6, floor: 0x3a3e42, name: 'GARAGEM VICE' },
  gym: { wall: 0x3a3e44, accent: 0x5ce88a, floor: 0x2e3236, name: 'ACADEMIA FERRO' },
  dealer: { wall: 0x1e2a36, accent: 0xffb347, floor: 0x2a3642, name: 'VICE MOTORS' },
  restaurant: { wall: 0x6a4a34, accent: 0xffb347, floor: 0x4a3424, name: 'CUBAN CORNER' },
  hotel: { wall: 0xd8c8a8, accent: 0xffcf5c, floor: 0x8a6a4a, name: 'HOTEL VICE' },
  bar: { wall: 0x4a3226, accent: 0xffb347, floor: 0x3a261c, name: 'BAR DO ZÉ' },
};

export class Interiors {
  constructor(scene, world, game) {
    this.scene = scene;
    this.world = world;
    this.game = game;
    this.map = {};
    this.current = null;
    this.nearStation = null;
    this.textures = makeInteriorTextures();
    this.textures.floor.repeat.set(8, 6);
    this.textures.floor.needsUpdate = true;
    this.textures.wall.repeat.set(6, 1);
    this.clerks = [];
    this.buildAll();
  }

  buildAll() {
    const ids = Object.keys(THEMES);
    ids.forEach((id, idx) => {
      const baseY = -500 - idx * 40;
      const group = new THREE.Group();
      group.position.set(0, baseY, 0);
      group.visible = false;
      this.scene.add(group);
      const theme = THEMES[id];
      const bounds = { minX: -17, maxX: 17, minZ: -12, maxZ: 12, baseY };
      const interior = { id, group, baseY, bounds, theme, stations: [], clerks: [], neon: [] };
      this._buildRoom(interior);
      this._buildTheme(interior);
      this._buildClerk(interior);
      this._addStation(interior, 0, 10.5, 'Sair', '🚪', 'exit');
      this.map[id] = interior;
    });
  }

  _mat(color, opts = {}) {
    return new THREE.MeshStandardMaterial({ color, roughness: opts.rough ?? .8, metalness: opts.metal ?? .05, emissive: opts.emissive ?? 0x000000, emissiveIntensity: opts.ei ?? 0 });
  }

  _box(interior, w, h, d, x, y, z, color, opts = {}) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), this._mat(color, opts));
    m.position.set(x, y, z);
    m.castShadow = !!opts.shadow; m.receiveShadow = true;
    interior.group.add(m);
    return m;
  }

  _buildRoom(interior) {
    const t = interior.theme;
    const floorMat = new THREE.MeshStandardMaterial({ map: this.textures.floor, roughness: .55, metalness: .1 });
    if (interior.id === 'club') floorMat.emissive = new THREE.Color(0x120a16);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(34, 24), floorMat);
    floor.rotation.x = -Math.PI / 2; floor.position.y = .01; floor.receiveShadow = true;
    interior.group.add(floor);
    const ceilMat = this._mat(0x22242a, { rough: .9 });
    const ceil = new THREE.Mesh(new THREE.PlaneGeometry(34, 24), ceilMat);
    ceil.rotation.x = Math.PI / 2; ceil.position.y = 4.4;
    interior.group.add(ceil);
    // walls
    const wallMat = this._mat(t.wall, { rough: .85 });
    const w1 = new THREE.Mesh(new THREE.BoxGeometry(34, 4.4, .4), wallMat); w1.position.set(0, 2.2, -12); interior.group.add(w1);
    const w2 = new THREE.Mesh(new THREE.BoxGeometry(.4, 4.4, 24), wallMat); w2.position.set(-17, 2.2, 0); interior.group.add(w2);
    const w3 = new THREE.Mesh(new THREE.BoxGeometry(.4, 4.4, 24), wallMat); w3.position.set(17, 2.2, 0); interior.group.add(w3);
    // south wall with door gap
    const w4a = new THREE.Mesh(new THREE.BoxGeometry(14, 4.4, .4), wallMat); w4a.position.set(-10, 2.2, 12); interior.group.add(w4a);
    const w4b = new THREE.Mesh(new THREE.BoxGeometry(14, 4.4, .4), wallMat); w4b.position.set(10, 2.2, 12); interior.group.add(w4b);
    const lintel = new THREE.Mesh(new THREE.BoxGeometry(6, 1.4, .4), wallMat); lintel.position.set(0, 3.7, 12); interior.group.add(lintel);
    // door frame
    const frameMat = this._mat(0x2a2c30, { metal: .6, rough: .4 });
    for (const s of [-1, 1]) {
      const f = new THREE.Mesh(new THREE.BoxGeometry(.25, 3, .5), frameMat);
      f.position.set(s * 3, 1.5, 12); interior.group.add(f);
    }
    // glass doors
    const glassMat = new THREE.MeshStandardMaterial({ color: 0x8fd3e8, transparent: true, opacity: .25, roughness: .05, metalness: .8 });
    for (const s of [-1, 1]) {
      const g = new THREE.Mesh(new THREE.BoxGeometry(2.8, 3, .08), glassMat);
      g.position.set(s * 1.5, 1.5, 12); interior.group.add(g);
    }
    // baseboards
    const baseMat = this._mat(0x2a2622, { rough: .7 });
    for (const [w, d, x, z] of [[34, .12, 0, -11.8], [.12, 24, -16.8, 0], [.12, 24, 16.8, 0]]) {
      const b = new THREE.Mesh(new THREE.BoxGeometry(w, .3, d), baseMat); b.position.set(x, .15, z); interior.group.add(b);
    }
    // ceiling light strips
    const lightMat = new THREE.MeshStandardMaterial({ color: 0xfff2d8, emissive: 0xffe6b8, emissiveIntensity: 2.2 });
    for (const x of [-8, 8]) {
      const s = new THREE.Mesh(new THREE.BoxGeometry(12, .08, .4), lightMat);
      s.position.set(x, 4.3, -2); interior.group.add(s);
    }
    // lights
    const amb = new THREE.AmbientLight(0xfff0dc, .55); interior.group.add(amb);
    const p1 = new THREE.PointLight(0xffd9a8, 1.2, 30, 1.4); p1.position.set(-6, 3.6, 2); interior.group.add(p1);
    const p2 = new THREE.PointLight(t.accent, 1.0, 26, 1.6); p2.position.set(8, 3.2, -6); interior.group.add(p2);
    // sign
    const sign = this._sign(t.name, '#' + new THREE.Color(t.accent).getHexString());
    sign.position.set(0, 3.3, -11.7);
    interior.group.add(sign);
  }

  _sign(text, color) {
    const c = document.createElement('canvas'); c.width = 512; c.height = 128;
    const ctx = c.getContext('2d');
    ctx.clearRect(0, 0, 512, 128);
    ctx.font = '900 46px system-ui, sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.shadowColor = color; ctx.shadowBlur = 24;
    ctx.fillStyle = color;
    ctx.fillText(text, 256, 64);
    const tex = new THREE.CanvasTexture(c);
    const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, toneMapped: false, side: THREE.DoubleSide });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(13, 3.2), mat);
    return m;
  }

  _stationMesh(x, z, color) {
    const g = new THREE.Group();
    const ring = new THREE.Mesh(new THREE.RingGeometry(.55, .75, 24), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: .8, side: THREE.DoubleSide }));
    ring.rotation.x = -Math.PI / 2; ring.position.y = .04;
    g.add(ring);
    const glow = new THREE.Mesh(new THREE.CircleGeometry(.55, 24), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: .15, side: THREE.DoubleSide }));
    glow.rotation.x = -Math.PI / 2; glow.position.y = .03; g.add(glow);
    g.position.set(x, .02, z);
    g.userData.ring = ring;
    return g;
  }

  _addStation(interior, x, z, label, icon, action, price = 0) {
    const color = interior.theme.accent;
    const mesh = this._stationMesh(x, z, color);
    interior.group.add(mesh);
    interior.stations.push({ x, z, label, icon, action, price, mesh, id: interior.id });
  }

  _buildClerk(interior) {
    const t = interior.theme;
    const g = new THREE.Group();
    const skin = this._mat(0xc98d62, { rough: .7 });
    const shirt = this._mat(t.accent === 0xff3d81 ? 0xf2ede2 : t.accent, { rough: .8 });
    const pants = this._mat(0x22262e, { rough: .9 });
    const torso = new THREE.Mesh(new THREE.BoxGeometry(.44, .6, .25), shirt); torso.position.y = 1.2; g.add(torso);
    const head = new THREE.Mesh(new THREE.SphereGeometry(.17, 8, 6), skin); head.position.y = 1.66; g.add(head);
    const hair = new THREE.Mesh(new THREE.SphereGeometry(.18, 8, 6, 0, TAU, 0, Math.PI * .55), this._mat(0x241a12)); hair.position.y = 1.7; g.add(hair);
    const legL = new THREE.Mesh(new THREE.BoxGeometry(.14, .74, .17), pants); legL.position.set(-.12, .48, 0); g.add(legL);
    const legR = legL.clone(); legR.position.x = .12; g.add(legR);
    const armL = new THREE.Mesh(new THREE.BoxGeometry(.11, .5, .12), shirt); armL.position.set(-.28, 1.2, 0); g.add(armL);
    const armR = armL.clone(); armR.position.x = .28; g.add(armR);
    g.traverse((o) => { o.castShadow = true; });
    g.position.set(rand(-4, 4), 0, -7.5);
    interior.group.add(g);
    interior.clerks.push({ mesh: g, phase: rand(0, TAU), base: g.position.clone() });
    const label = this._sign('ATENDIMENTO', '#' + new THREE.Color(t.accent).getHexString());
    label.position.set(g.position.x, 2.7, -9.5);
    label.scale.set(.45, .45, .45);
    interior.group.add(label);
  }

  _buildTheme(interior) {
    const t = interior.theme;
    const id = interior.id;
    const wood = 0x6a4a32;
    if (id === 'apartment') {
      this._box(interior, 4, .5, 6, -6, .35, -2, 0x3a3a40); // bed base
      this._box(interior, 3.6, .4, 5.6, -6, .75, -2, 0xf0eadc); // mattress
      this._box(interior, 1.8, .5, 1.1, -6, .95, -4.2, 0xff5d7a); // pillow
      this._box(interior, 5, 1.6, 1.4, -6, .8, 1.6, 0x4a4e58); // sofa base
      this._box(interior, 4.6, .5, 1.2, -6, 1.7, 1.8, 0x5a5e68); // sofa back
      this._box(interior, 4, 2.2, .3, 5, 1.6, -7, 0x1a1c22); // TV
      this._box(interior, 6, .5, 1.2, 5, .5, -6.6, wood); // TV stand
      this._box(interior, 3, 1.4, 2, 6, .7, 2, 0xd8c8a8); // wardrobe
      this._addStation(interior, -6, -5.4, 'Dormir e salvar', '🛏️', 'sleep');
      this._addStation(interior, 6, 2, 'Trocar de roupa', '👕', 'wardrobe');
      this._addStation(interior, 5, -5.2, 'Assistir TV', '📺', 'tv');
      this._addStation(interior, 0, 6, 'Cofre pessoal', '💰', 'safe');
    } else if (id === 'club') {
      const floorMat = new THREE.MeshStandardMaterial({ color: 0x120a16, emissive: 0xff3d81, emissiveIntensity: .25, roughness: .2, metalness: .4 });
      const dance = new THREE.Mesh(new THREE.PlaneGeometry(14, 10), floorMat); dance.rotation.x = -Math.PI / 2; dance.position.set(0, .03, 1); interior.group.add(dance);
      for (let i = 0; i < 8; i++) {
        const c = i % 2 ? 0x2ee6d6 : 0xff3d81;
        const tile = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 1.4), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: .55 }));
        tile.rotation.x = -Math.PI / 2; tile.position.set(-6 + (i % 4) * 4, .05, -2 + Math.floor(i / 4) * 5); interior.group.add(tile);
      }
      this._box(interior, 10, 1.2, 1.4, 8, .7, -9, 0x2a1a24); // bar
      this._box(interior, 10, .12, 1.6, 8, 1.35, -9, 0xffcf5c, { metal: .6, rough: .3 }); // bar top
      for (let i = 0; i < 5; i++) this._box(interior, .5, .9, .5, 4 + i * 2, .5, -7.6, 0x3a2a34);
      // DJ booth
      this._box(interior, 5, 1.2, 1.4, 0, .7, -10.5, 0x1a1a22);
      this._box(interior, 1.2, 1.2, .4, -1, 1.6, -10.5, 0x2ee6d6, { emissive: 0x2ee6d6, ei: 1.5 });
      this._box(interior, 1.2, 1.2, .4, 1, 1.6, -10.5, 0xff3d81, { emissive: 0xff3d81, ei: 1.5 });
      this._addStation(interior, 8, -7.4, 'Pedir drink — $40', '🍸', 'drink', 40);
      this._addStation(interior, 0, -9, 'Dançar', '🕺', 'dance');
      this._addStation(interior, -8, 4, 'Mesa VIP', '🪑', 'vip', 120);
    } else if (id === 'gunshop') {
      this._box(interior, 10, 1.1, 1.4, 0, .65, -8, 0x2a2c30);
      this._box(interior, 10, .12, 1.5, 0, 1.25, -8, 0x5a5e62, { metal: .8, rough: .3 });
      for (let i = 0; i < 6; i++) {
        const g = this._box(interior, .12, .5, .7, -3 + i * 1.2, 1.55, -8, 0x1a1c20, { metal: .8, rough: .3 });
        g.rotation.z = .15;
      }
      this._box(interior, 6, 2.4, .4, 8, 1.4, -11.6, 0x3a1a1e);
      this._addStation(interior, -2, -6.6, 'Comprar Pistola — $800', '🔫', 'buyPistol', 800);
      this._addStation(interior, 1.5, -6.6, 'Comprar SMG — $2.500', '🔫', 'buySmg', 2500);
      this._addStation(interior, 5, -6.6, 'Munição — $150', '📦', 'buyAmmo', 150);
      this._addStation(interior, 8, -6.6, 'Colete — $500', '🛡️', 'buyArmor', 500);
    } else if (id === 'clothes') {
      for (let i = 0; i < 4; i++) {
        this._box(interior, 6, 2.6, .5, -9 + i * 6, 1.4, -10, 0xe8e2d6);
        for (let j = 0; j < 4; j++) {
          const c = [0xff5d7a, 0x2ee6d6, 0xffcf5c, 0x2a6f9a][j];
          this._box(interior, 1, 1.4, .2, -11 + i * 6 + j * 1.4, 1.6, -9.7, c);
        }
      }
      this._box(interior, 5, 1.1, 1.2, 0, .6, -2, 0xd8c8b0);
      this._addStation(interior, 0, 0, 'Comprar roupa — $250', '👕', 'clothes', 250);
      this._addStation(interior, -6, 2, 'Corte de cabelo — $100', '💈', 'haircut', 100);
      this._addStation(interior, 6, 2, 'Tatuagem — $400', '🖋️', 'tattoo', 400);
    } else if (id === 'bank') {
      this._box(interior, 14, 1.2, 1.6, 0, .7, -8, 0xd8d0c0);
      this._box(interior, 14, .12, 1.7, 0, 1.35, -8, 0xffcf5c, { metal: .7, rough: .25 });
      for (let i = 0; i < 3; i++) {
        this._box(interior, .5, 2.2, .5, -10 + i * 10, 1.1, -11.5, 0xffcf5c, { metal: .7, rough: .3 });
      }
      // vault
      this._box(interior, 5, 3.4, .6, 11, 1.7, -11.5, 0x8a8a90, { metal: .9, rough: .2 });
      this._box(interior, .9, .9, .2, 9.2, 1.7, -11.15, 0xffcf5c, { metal: .8, rough: .3 });
      this._addStation(interior, -5, -6.4, 'Depositar $500', '💳', 'deposit', 500);
      this._addStation(interior, 0, -6.4, 'Sacar $500', '💵', 'withdraw', 500);
      this._addStation(interior, 11, -8.5, 'Assaltar o cofre', '🔓', 'robBank');
    } else if (id === 'hospital') {
      for (let i = 0; i < 3; i++) {
        this._box(interior, 2, .5, 4, -10 + i * 4, .5, -6, 0xe8f0f4);
        this._box(interior, 2.2, .2, 4.2, -10 + i * 4, .8, -6, 0xcfe8f0);
      }
      this._box(interior, 8, 1.1, 1.2, 8, .6, -8, 0xd8e8f0);
      this._box(interior, 6, 2.2, .3, 8, 1.6, -11.6, 0x4aa8ff, { emissive: 0x4aa8ff, ei: .4 });
      this._addStation(interior, 8, -6.4, 'Tratamento completo — $250', '🏥', 'heal', 250);
      this._addStation(interior, -10, -3, 'Descansar', '🛏️', 'rest');
    } else if (id === 'market') {
      for (let i = 0; i < 5; i++) {
        this._box(interior, 1.4, 2.4, 9, -12 + i * 6, 1.2, -3, 0xd8d4c8);
        for (let j = 0; j < 5; j++) {
          const c = [0xff5d7a, 0xffcf5c, 0x5ce88a, 0x4aa8ff, 0xffb347][j];
          this._box(interior, 1, .4, .8, -12 + i * 6, 1.4 + j * .35, -6 + (j % 3) * 2.5, c);
        }
      }
      this._box(interior, 7, 1.1, 1.2, 8, .6, 4, 0xc8c4b8);
      this._addStation(interior, 8, 6, 'Comprar comida — $30', '🍔', 'food', 30);
      this._addStation(interior, 2, 6, 'Comprar bebida — $15', '🥤', 'drink', 15);
      this._addStation(interior, -4, 6, 'Comprar kit médico — $120', '💊', 'medkit', 120);
    } else if (id === 'casino') {
      const carpet = new THREE.Mesh(new THREE.PlaneGeometry(30, 20), new THREE.MeshStandardMaterial({ color: 0x3a1424, roughness: .9 }));
      carpet.rotation.x = -Math.PI / 2; carpet.position.y = .02; interior.group.add(carpet);
      // blackjack tables
      for (let i = 0; i < 2; i++) {
        const table = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 3.4, .9, 16), new THREE.MeshStandardMaterial({ color: 0x2a5a3a, roughness: .8 }));
        table.position.set(-8 + i * 12, .55, -2); interior.group.add(table);
        const top = new THREE.Mesh(new THREE.CylinderGeometry(3.3, 3.3, .1, 16), new THREE.MeshStandardMaterial({ color: 0x1a6a3a, roughness: .4 }));
        top.position.set(-8 + i * 12, 1.05, -2); interior.group.add(top);
      }
      for (let i = 0; i < 6; i++) {
        const slot = this._box(interior, 2, 2.4, 1, -14 + i * 5.2, 1.2, -10.5, 0x2a1420, { emissive: 0xffcf5c, ei: .25 });
        this._box(interior, 1.4, .8, .1, -14 + i * 5.2, 1.7, -9.95, 0xffcf5c, { emissive: 0xffcf5c, ei: 1.2 });
      }
      this._addStation(interior, -8, 1.6, 'Mesa de Blackjack — $100', '🃏', 'blackjack', 100);
      this._addStation(interior, 4, 1.6, 'Caça-níqueis — $50', '🎰', 'slots', 50);
    } else if (id === 'garage') {
      this._box(interior, 12, .5, 6, 0, .3, -2, 0x2a2e32);
      // lift
      this._box(interior, 1.5, 2.4, 1.5, -6, 1.2, -2, 0x8a8e92, { metal: .8 });
      this._box(interior, 1.5, 2.4, 1.5, 6, 1.2, -2, 0x8a8e92, { metal: .8 });
      for (let i = 0; i < 4; i++) this._box(interior, 3, 1.6, .4, -8 + i * 5, 1.2, -11.5, 0x4a4e52);
      this._addStation(interior, -6, 1.5, 'Pintar veículo — $300', '🎨', 'paint', 300);
      this._addStation(interior, 0, 1.5, 'Reparar veículo — $500', '🔧', 'repair', 500);
      this._addStation(interior, 6, 1.5, 'Neon underglow — $800', '💡', 'neon', 800);
    } else if (id === 'gym') {
      for (let i = 0; i < 3; i++) {
        this._box(interior, 3, .5, 1.2, -9 + i * 6, .6, -4, 0x2e3236);
        this._box(interior, .2, 1.4, .2, -9.8 + i * 6, 1, -4, 0x8a8e92);
        this._box(interior, .2, 1.4, .2, -8.2 + i * 6, 1, -4, 0x8a8e92);
      }
      // treadmill row
      for (let i = 0; i < 4; i++) this._box(interior, 1.4, .3, 3, 6 + (i % 2) * 3, .4, -8 + Math.floor(i / 2) * 4, 0x1e2226);
      this._addStation(interior, -9, -1.5, 'Treinar — $50', '💪', 'gym', 50);
      this._addStation(interior, 0, -1.5, 'Luta — $80', '🥊', 'fight', 80);
    } else if (id === 'dealer') {
      // podium with car
      this._box(interior, 8, .4, 6, 0, .2, -2, 0x2a3642);
      const car = new THREE.Group();
      const b = new THREE.Mesh(new THREE.BoxGeometry(3.6, .8, 7), new THREE.MeshStandardMaterial({ color: 0xff5d7a, roughness: .25, metalness: .7 }));
      b.position.y = 1; car.add(b);
      const c2 = new THREE.Mesh(new THREE.BoxGeometry(3, .7, 3.4), new THREE.MeshStandardMaterial({ color: 0xff5d7a, roughness: .25, metalness: .7 }));
      c2.position.set(0, 1.6, -.4); car.add(c2);
      car.position.set(0, .4, -2); car.rotation.y = Math.PI / 2; interior.group.add(car);
      this._addStation(interior, 0, 2.4, 'Comprar Comet GT — $48.000', '🚗', 'buyCar', 48000);
      this._addStation(interior, -7, 2.4, 'Comprar SUV — $24.000', '🚙', 'buySuv', 24000);
      this._addStation(interior, 7, 2.4, 'Comprar Moto — $18.000', '🏍️', 'buyBike', 18000);
    } else if (id === 'restaurant') {
      for (let i = 0; i < 4; i++) {
        const x = -10 + (i % 2) * 7, z = -4 + Math.floor(i / 2) * 6;
        this._box(interior, 2.4, .15, 2.4, x, .8, z, 0xd8c8a8);
        this._box(interior, .2, .8, .2, x, .4, z, 0x4a3424);
        for (const s of [-1, 1]) this._box(interior, .7, .9, .7, x + s * 1.6, .45, z, 0x8a5a3a);
      }
      this._box(interior, 10, 1.1, 1.4, 8, .6, -8, 0x4a3424);
      this._addStation(interior, 8, -6.4, 'Prato cubano — $45', '🍛', 'food', 45);
      this._addStation(interior, -8, 2, 'Mesa para dois', '🍽️', 'dine', 80);
    } else if (id === 'hotel') {
      this._box(interior, 12, 1.2, 1.6, 0, .7, -8, 0x8a6a4a);
      this._box(interior, 12, .12, 1.7, 0, 1.35, -8, 0xffcf5c, { metal: .7, rough: .25 });
      this._box(interior, 8, .5, 6, -8, .35, 2, 0x5a4a3a);
      this._box(interior, 7, .4, 5.6, -8, .75, 2, 0xf0eadc);
      this._box(interior, 3, 1.8, 1, -8, 1.6, -.6, 0xffcf5c);
      this._addStation(interior, 0, -6.4, 'Alugar quarto — $120', '🔑', 'hotelRoom', 120);
      this._addStation(interior, 8, 2, 'Bar do hotel', '🍸', 'drink', 35);
    } else if (id === 'bar') {
      this._box(interior, 12, 1.2, 1.6, 0, .7, -9, 0x3a261c);
      this._box(interior, 12, .12, 1.7, 0, 1.35, -9, 0x6a4a32);
      for (let i = 0; i < 5; i++) this._box(interior, .5, .9, .5, -4 + i * 2, .5, -7.6, 0x2a1c14);
      for (let i = 0; i < 4; i++) {
        this._box(interior, 2.2, .15, 2.2, -8 + i * 5, .8, 2, 0x4a3226);
        this._box(interior, .2, .8, .2, -8 + i * 5, .4, 2, 0x2a1c14);
      }
      this._addStation(interior, -3, -6.4, 'Cerveja — $25', '🍺', 'drink', 25);
      this._addStation(interior, 3, -6.4, 'Petisco — $35', '🍟', 'food', 35);
      this._addStation(interior, -8, 4, 'Jogar sinuca', '🎱', 'pool');
    }
  }

  enter(id, game) {
    const interior = this.map[id];
    if (!interior) return false;
    if (this.current) this.leave(false);
    this.current = interior;
    interior.group.visible = true;
    game.mode = 'interior';
    game.player.enterInterior({ x: 0, z: 6, heading: Math.PI }, interior.bounds);
    game.player.position.y = interior.baseY + 0.1;
    game.player.group.position.y = interior.baseY + 0.1;
    game.player.yaw = 0; game.player.pitch = 0;
    game.camera.position.set(0, interior.baseY + 2.6, 11.5);
    game.ui.setInteriorTitle(interior.theme.name);
    game.ui.speech(interior.theme.name, this._enterLine(id), 3);
    game.audio.playDoor();
    if (id === 'club') game.audio.setStation(0);
    else if (id === 'bar') game.audio.setStation(1);
    return true;
  }

  _enterLine(id) {
    const lines = {
      apartment: 'Casa, doce casa. A cidade pode esperar.',
      club: 'A batida não para até o sol nascer.',
      gunshop: 'Escolha com calma. Sem pressa.',
      clothes: 'Novidades da praia chegaram hoje.',
      bank: 'Bem-vindo ao Banco Vice. Seu dinheiro em boas mãos.',
      hospital: 'Respire fundo, vamos cuidar de você.',
      market: 'Tudo fresco, direto do produtor.',
      casino: 'A sorte sorri para quem ousa.',
      garage: 'Seu carro merece respeito.',
      gym: 'Sem dor, sem ganho.',
      dealer: 'Os melhores motores da Flórida.',
      restaurant: 'Sente-se. O café está fresquinho.',
      hotel: 'Bem-vindo ao Hotel Vice. Vista para o mar.',
      bar: 'Gelada? Claro que sim.',
    };
    return lines[id] || 'Bem-vindo.';
  }

  leave(teleport = true) {
    if (!this.current) return;
    const game = this.game;
    this.current.group.visible = false;
    this.current = null;
    this.nearStation = null;
    game.ui.setInteriorTitle(null);
    if (teleport) {
      const poi = game.lastDoorPOI;
      if (poi) {
        const d = poi.door || { x: poi.position.x, z: poi.position.z, heading: 0 };
        game.player.exitInterior({ x: d.x, z: d.z, y: 0.12, heading: d.heading });
      } else {
        game.player.exitInterior({ x: 930, z: 40, y: 0.12, heading: -Math.PI / 2 });
      }
      game.mode = 'foot';
      game.audio.playDoor();
    }
  }

  update(dt, game) {
    if (!this.current) return;
    const interior = this.current;
    // clerk idle
    for (const c of interior.clerks) {
      c.phase += dt * 1.6;
      c.mesh.position.y = Math.sin(c.phase) * .015;
      c.mesh.rotation.y = Math.sin(c.phase * .3) * .12;
    }
    // neon pulse
    for (const s of interior.neon || []) s.material.opacity = .7 + Math.sin(performance.now() * .003) * .3;
    // station proximity
    const p = game.player.position;
    let best = null, bd = 2.6;
    for (const s of interior.stations) {
      const d = Math.hypot(p.x - s.x, (p.z - interior.baseY * 0) - s.z);
      const ring = s.mesh.userData.ring;
      if (ring) ring.material.opacity = .5 + Math.sin(performance.now() * .003 + s.x) * .25;
      if (d < bd) { bd = d; best = s; }
    }
    this.nearStation = best;
    game.ui.setInteractHint(best ? `${best.icon} ${best.label}` : null, best ? 'E' : null);
  }

  use(game) {
    const s = this.nearStation;
    if (!s) return;
    game.interiorAction(s, this.current);
  }

  stationById(id, action) {
    const interior = this.map[id];
    return interior?.stations.find((s) => s.action === action);
  }
}
