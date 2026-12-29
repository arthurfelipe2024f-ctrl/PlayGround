import * as THREE from 'three';
import { createHumanoid, updateHumanoid, createHealthBar, triggerRecoil } from './character.js';
import { createPonchoTexture } from './art.js';
import { clamp, damp, dampAngle } from './util.js';

let ponchoMap = null;
function getPonchoMap() {
  if (!ponchoMap) ponchoMap = createPonchoTexture();
  return ponchoMap;
}

const STATS = {
  gunman: { hp: 48, dmg: [6, 9], fireMin: 1.7, fireMax: 2.6, aggro: 17, speed: 2.65, preferred: 9.5, accuracy: 0.4, name: 'Pistoleiro Corvo' },
  scout: { hp: 38, dmg: [5, 8], fireMin: 1.85, fireMax: 2.7, aggro: 20, speed: 3.35, preferred: 11.5, accuracy: 0.34, name: 'Batedor Corvo' },
  bruiser: { hp: 68, dmg: [8, 12], fireMin: 1.9, fireMax: 2.8, aggro: 15, speed: 2.2, preferred: 7.5, accuracy: 0.43, name: 'Capanga Corvo' },
  boss: { hp: 195, dmg: [11, 15], fireMin: 1.2, fireMax: 1.8, aggro: 25, speed: 2.85, preferred: 8.5, accuracy: 0.46, name: 'Capitão Silas Corvo', boss: true },
  valleyBoss: { hp: 240, dmg: [12, 16], fireMin: 1.1, fireMax: 1.65, aggro: 24, speed: 2.95, preferred: 8.2, accuracy: 0.47, name: 'Dente de Ferro', boss: true },
};

const HATS = ['cowboy', 'cowboy', 'bowler', 'gambler', 'cowboy', 'bowler'];
const COATS = ['#3a2a21', '#27302b', '#4b3626', '#2d2522', '#443328', '#23262b'];
const SHIRTS = ['#b7a27c', '#8d8b7a', '#a98c6a', '#bfb097', '#6f776b'];
const PANTS = ['#2b2825', '#3a332c', '#24262a', '#41362a'];
const BANDANAS = ['#8f241a', '#1e1d1c', '#6d1c16', '#2b3a44', '#5c1f18', '#7a2a1c'];
const SKINS = ['#bd8660', '#a97552', '#c4926a', '#9a6c4e', '#b07a55'];
const HATS_COLORS = ['#241b15', '#1b1612', '#3a2a1c', '#2a2520', '#3e2e20'];

export function makeEnemyConfig(kind, variant, chapter = 1) {
  const v = variant + (chapter === 2 ? 3 : 0);
  const cfg = {
    skin: SKINS[v % SKINS.length],
    coat: COATS[v % COATS.length],
    pants: PANTS[v % PANTS.length],
    shirt: SHIRTS[v % SHIRTS.length],
    hat: HATS[v % HATS.length],
    hatColor: HATS_COLORS[(v + 1) % HATS_COLORS.length],
    hatBand: '#4b2a18',
    bandana: BANDANAS[v % BANDANAS.length],
    satchel: v % 3 === 0 ? 1 : 0,
    gun: true,
    gunmetal: '#22252a',
    beard: v % 4 === 0 ? 1 : 0,
    hair: ['#2a1d15', '#171310', '#4a2e1d', '#5a3b26'][v % 4],
    scale: 0.95 + (v % 3) * 0.02,
  };
  if (kind === 'scout') {
    cfg.hat = v % 2 ? 'bowler' : 'cowboy';
    cfg.coat = v % 2 ? '#5d4b34' : '#3d4137';
    cfg.beard = 0;
    cfg.scale = 0.92;
  } else if (kind === 'bruiser') {
    cfg.hat = 'bowler';
    cfg.scale = 1.07;
    cfg.beard = 2;
    cfg.coat = '#2e2620';
    cfg.shirt = '#7d6a4e';
  } else if (kind === 'boss') {
    cfg.hat = 'gambler';
    cfg.hatColor = '#14110f';
    cfg.hatBand = '#6d1f18';
    cfg.coat = '#1b1816';
    cfg.vest = '#6e2019';
    cfg.shirt = '#b9a47e';
    cfg.bandana = '#11100f';
    cfg.pants = '#1e1c1b';
    cfg.skin = '#b07c58';
    cfg.beard = 1;
    cfg.hair = '#1a1310';
    cfg.scale = 1.1;
    cfg.gunmetal = '#c8a45a';
    cfg.gunmetalAccent = true;
    delete cfg.satchel;
  } else if (kind === 'valleyBoss') {
    cfg.hat = 'top';
    cfg.hatColor = '#181512';
    cfg.hatBand = '#7b241c';
    cfg.coat = '#2c211b';
    cfg.vest = '#4d2e1c';
    cfg.shirt = '#d0bd98';
    cfg.bandana = '#7f221a';
    cfg.pants = '#221f1d';
    cfg.skin = '#a06f4f';
    cfg.beard = 2;
    cfg.hair = '#b9b0a2';
    cfg.scale = 1.13;
    cfg.gunmetal = '#b89552';
    delete cfg.satchel;
  } else if (v % 3 === 0) {
    cfg.poncho = '#ffffff';
    cfg.ponchoMap = getPonchoMap();
    cfg.beard = 1;
  }
  return cfg;
}

export function resolveMovement(x, z, r, bounds, colliders) {
  let px = x, pz = z;
  for (let iter = 0; iter < 2; iter++) {
    for (const c of colliders) {
      if (c.type === 'circle') {
        const dx = px - c.x, dz = pz - c.z;
        const d = Math.hypot(dx, dz);
        const min = c.r + r;
        if (d < min) {
          const k = d > 1e-5 ? (min - d) / d : 1;
          px += (d > 1e-5 ? dx : 1) * k;
          pz += (d > 1e-5 ? dz : 0) * k;
        }
      } else if (c.type === 'box') {
        const cx = clamp(px, c.minX, c.maxX);
        const cz = clamp(pz, c.minZ, c.maxZ);
        let dx = px - cx, dz = pz - cz;
        let d = Math.hypot(dx, dz);
        if (d < r) {
          if (d > 1e-5) {
            const k = (r - d) / d;
            px += dx * k; pz += dz * k;
          } else {
            // centre inside the box: push out along the nearest edge
            const dl = px - c.minX, dr = c.maxX - px, dn = pz - c.minZ, df = c.maxZ - pz;
            const m = Math.min(dl, dr, dn, df);
            if (m === dl) px = c.minX - r; else if (m === dr) px = c.maxX + r;
            else if (m === dn) pz = c.minZ - r; else pz = c.maxZ + r;
          }
        }
      }
    }
    if (bounds) {
      px = clamp(px, bounds.minX + r, bounds.maxX - r);
      pz = clamp(pz, bounds.minZ + r, bounds.maxZ - r);
    }
  }
  return { x: px, z: pz };
}

export function spawnEnemy(scene, def, index, chapter, groundY) {
  const stats = { ...STATS[def.kind || 'gunman'], ...(def.stats || {}) };
  if (def.hp) stats.hp = def.hp;
  const kind = def.kind || 'gunman';
  const cfg = makeEnemyConfig(kind, index, chapter);
  const ch = createHumanoid(cfg);
  ch.root.position.set(def.x, groundY(def.x, def.z), def.z);
  ch.root.rotation.y = def.heading ?? 0;
  scene.add(ch.root);
  const bar = createHealthBar();
  bar.sprite.scale.set(stats.boss ? 1.65 : 1.2, stats.boss ? 0.44 : 0.32, 1);
  scene.add(bar.sprite);
  const e = {
    id: `${kind}-${chapter}-${index}`,
    def, kind, stats, boss: !!stats.boss, name: def.name || stats.name,
    ch, bar,
    x: def.x, z: def.z, y: groundY(def.x, def.z),
    heading: def.heading ?? 0,
    hp: stats.hp, maxHp: stats.hp,
    alive: true, awake: false, awakeT: 0,
    fireT: 0.8 + index * 0.23, aiming: false, hitFlash: 0,
    seed: index * 1.618 + 0.37, speedNow: 0, deadT: 0,
  };
  bar.sprite.visible = false;
  return e;
}

export function wakeEnemy(e, delay = 0) {
  if (!e.alive || e.awake) return false;
  e.awake = true;
  e.awakeT = 0;
  e.fireT = 0.85 + delay + Math.random() * 0.7;
  return true;
}

export function damageEnemy(e, dmg, isCrit = false) {
  if (!e.alive) return { killed: false, dealt: 0 };
  e.hp = Math.max(0, e.hp - dmg);
  e.hitFlash = 1;
  if (!e.awake) wakeEnemy(e, -0.3);
  triggerRecoil(e.ch);
  if (e.hp <= 0) {
    e.alive = false;
    e.deadT = 0;
    e.aiming = false;
    e.bar.sprite.visible = false;
    return { killed: true, dealt: dmg };
  }
  return { killed: false, dealt: dmg };
}

/**
 * Per-frame enemy brain. `api` provides:
 *  playerPos, playerAlive, bounds, colliders, enemies, groundY,
 *  onEnemyShoot(enemy, dist), onEnemyWake(enemy)
 */
export function updateEnemy(e, dt, elapsed, api) {
  const ch = e.ch;
  if (!e.alive) {
    e.deadT += dt;
    updateHumanoid(ch, dt, { speed: 0, time: elapsed, dead: true });
    ch.root.position.set(e.x, e.y, e.z);
    ch.root.rotation.y = e.heading;
    return;
  }
  const p = api.playerPos;
  const dx = p.x - e.x, dz = p.z - e.z;
  const dist = Math.hypot(dx, dz);
  const ground = api.groundY(e.x, e.z);

  if (!e.awake) {
    if (api.playerAlive && dist < e.stats.aggro) {
      if (wakeEnemy(e, -0.35)) api.onEnemyWake?.(e);
    } else {
      // relaxed guard: slowly look around
      e.heading = dampAngle(e.heading, (e.def.heading ?? 0) + Math.sin(elapsed * 0.35 + e.seed) * 0.55, 1.5, dt);
      ch.root.position.set(e.x, ground, e.z);
      ch.root.rotation.y = e.heading;
      e.bar.sprite.visible = false;
      updateHumanoid(ch, dt, { speed: 0, time: elapsed, dead: false });
      return;
    }
  }

  e.awakeT += dt;
  const toPlayer = dist > 1e-4 ? Math.atan2(dx, dz) : e.heading;
  const targetHeading = toPlayer;
  e.heading = dampAngle(e.heading, targetHeading, 6.5, dt);

  // movement
  let mx = 0, mz = 0;
  const ux = dist > 1e-4 ? dx / dist : 0;
  const uz = dist > 1e-4 ? dz / dist : 0;
  const pref = e.stats.preferred;
  if (dist > pref + 1.6) {
    mx += ux; mz += uz;
  } else if (dist < pref - 2.6) {
    mx -= ux; mz -= uz;
  }
  // lateral drift while in the preferred band so enemies don't stand frozen
  const strafe = Math.sin(elapsed * 0.9 + e.seed * 3.1) * (dist < 22 ? 0.55 : 0);
  mx += -uz * strafe; mz += ux * strafe;
  const mlen = Math.hypot(mx, mz);
  let speed = 0;
  if (mlen > 0.01) {
    const step = Math.min(1.9, e.stats.speed) * dt;
    let nx = e.x + (mx / mlen) * step;
    let nz = e.z + (mz / mlen) * step;
    const res = resolveMovement(nx, nz, 0.55, api.bounds, api.colliders);
    nx = res.x; nz = res.z;
    // keep enemies from stacking
    for (const o of api.enemies) {
      if (o === e || !o.alive) continue;
      const ox = nx - o.x, oz = nz - o.z;
      const od = Math.hypot(ox, oz);
      if (od < 1.1 && od > 1e-4) {
        nx += (ox / od) * (1.1 - od);
        nz += (oz / od) * (1.1 - od);
      }
    }
    const res2 = resolveMovement(nx, nz, 0.55, api.bounds, api.colliders);
    speed = Math.hypot(res2.x - e.x, res2.z - e.z) / Math.max(dt, 1e-4);
    e.x = res2.x; e.z = res2.z;
  }
  e.y = damp(e.y, ground, 14, dt);
  e.speedNow = damp(e.speedNow, Math.min(1, speed / 3.0), 8, dt);

  // shooting
  e.aiming = false;
  if (api.playerAlive && dist < 30) {
    e.fireT -= dt;
    if (e.fireT < 0.6) e.aiming = true;
    if (e.fireT <= 0) {
      e.aiming = true;
      e.fireT = e.stats.fireMin + Math.random() * (e.stats.fireMax - e.stats.fireMin);
      api.onEnemyShoot(e, dist);
    }
  } else {
    e.fireT = Math.max(e.fireT, 0.7);
  }

  ch.root.position.set(e.x, e.y, e.z);
  ch.root.rotation.y = e.heading;
  updateHumanoid(ch, dt, { speed: e.speedNow * 0.82, aiming: e.aiming, time: elapsed, dead: false });

  // health bar floats above the head
  const showBar = e.awake && dist < 34;
  e.bar.sprite.visible = showBar;
  if (showBar) {
    const h = e.boss ? 2.55 : 2.18;
    e.bar.sprite.position.set(e.x, e.y + h, e.z);
    e.bar.update(e.hp / e.maxHp, e.name, e.boss);
  }
}

/* ---------------- Encounter rosters ---------------- */

export const VALLEY_CAMP_ENEMIES = [
  { x: -6.9, z: -37.9, heading: 2.0, kind: 'gunman', name: 'Pistoleiro Corvo' },
  { x: -11.2, z: -43.1, heading: 1.3, kind: 'gunman', name: 'Vigia do Acampamento' },
  { x: -6.2, z: -42.6, heading: 2.4, kind: 'scout', name: 'Batedor Corvo' },
  { x: -10.3, z: -46.4, heading: 0.4, kind: 'valleyBoss', name: 'Dente de Ferro' },
];

export const VALLEY_AMBUSH_ENEMIES = [
  { x: -18.4, z: -51.2, heading: 2.9, kind: 'scout', name: 'Batedor Corvo' },
  { x: -24.3, z: -61.4, heading: 2.7, kind: 'gunman', name: 'Pistoleiro Corvo' },
  { x: -31.4, z: -68.6, heading: 2.5, kind: 'bruiser', name: 'Capanga Corvo' },
];
