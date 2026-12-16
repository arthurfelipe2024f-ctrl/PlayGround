import * as THREE from 'three';
import { makeCanvas, mulberry32, rngRange } from '../core/utils.js';

function tex(c, { repeat = true, aniso = 8 } = {}) {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = repeat ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
  t.anisotropy = aniso;
  return t;
}

function noise(ctx, w, h, amount, alpha = 0.06, seed = 1) {
  const rng = mulberry32(seed);
  const img = ctx.getImageData(0, 0, w, h);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const n = (rng() - 0.5) * amount;
    d[i] = Math.max(0, Math.min(255, d[i] + n));
    d[i + 1] = Math.max(0, Math.min(255, d[i + 1] + n));
    d[i + 2] = Math.max(0, Math.min(255, d[i + 2] + n));
  }
  ctx.putImageData(img, 0, 0);
  ctx.globalAlpha = alpha;
  for (let i = 0; i < 140; i++) {
    ctx.fillStyle = rng() > 0.5 ? '#fff' : '#000';
    ctx.fillRect(rng() * w, rng() * h, 1 + rng() * 3, 1 + rng() * 2);
  }
  ctx.globalAlpha = 1;
}

/* ------------------------------------------------------------------ */
/*  ROADS                                                              */
/* ------------------------------------------------------------------ */
export function makeRoadTexture() {
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#26282c'; ctx.fillRect(0, 0, 256, 256);
  noise(ctx, 256, 256, 26, 0.05, 7);
  // subtle tire wear
  ctx.globalAlpha = 0.08; ctx.fillStyle = '#111';
  ctx.fillRect(44, 0, 26, 256); ctx.fillRect(186, 0, 26, 256);
  ctx.globalAlpha = 1;
  // edge lines
  ctx.fillStyle = 'rgba(235,232,220,.72)';
  ctx.fillRect(9, 0, 4, 256); ctx.fillRect(243, 0, 4, 256);
  // lane dividers dashed
  ctx.fillStyle = 'rgba(240,238,228,.75)';
  for (let y = 0; y < 256; y += 64) { ctx.fillRect(76, y + 8, 3, 40); ctx.fillRect(177, y + 8, 3, 40); }
  // center double yellow
  ctx.fillStyle = 'rgba(240,190,60,.85)';
  ctx.fillRect(124, 0, 3, 256); ctx.fillRect(130, 0, 3, 256);
  return tex(c);
}

export function makeCrosswalkTexture() {
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 256, 256);
  ctx.fillStyle = 'rgba(238,235,225,.72)';
  for (let i = 0; i < 8; i++) ctx.fillRect(10 + i * 32, 0, 16, 256);
  const t = tex(c);
  return t;
}

export function makeSidewalkTexture() {
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#9a978e'; ctx.fillRect(0, 0, 256, 256);
  noise(ctx, 256, 256, 20, 0.04, 3);
  ctx.strokeStyle = 'rgba(60,58,52,.28)'; ctx.lineWidth = 2;
  for (let i = 0; i <= 4; i++) {
    ctx.beginPath(); ctx.moveTo(i * 64, 0); ctx.lineTo(i * 64, 256); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, i * 64); ctx.lineTo(256, i * 64); ctx.stroke();
  }
  return tex(c);
}

export function makePlazaTexture() {
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#b9b2a4'; ctx.fillRect(0, 0, 256, 256);
  noise(ctx, 256, 256, 16, 0.03, 11);
  ctx.strokeStyle = 'rgba(80,76,66,.3)'; ctx.lineWidth = 3;
  ctx.strokeRect(0, 0, 128, 128); ctx.strokeRect(128, 128, 128, 128);
  ctx.strokeRect(128, 0, 128, 128); ctx.strokeRect(0, 128, 128, 128);
  return tex(c);
}

export function makeGrassTexture() {
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#3f5c34'; ctx.fillRect(0, 0, 256, 256);
  const rng = mulberry32(21);
  for (let i = 0; i < 2600; i++) {
    const x = rng() * 256, y = rng() * 256;
    ctx.strokeStyle = rng() > 0.5 ? 'rgba(96,132,66,.55)' : 'rgba(48,72,38,.55)';
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + (rng() - .5) * 3, y - 2 - rng() * 4); ctx.stroke();
  }
  return tex(c);
}

export function makeSandTexture() {
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#d8c49a'; ctx.fillRect(0, 0, 256, 256);
  const rng = mulberry32(9);
  for (let i = 0; i < 2200; i++) {
    ctx.fillStyle = rng() > .5 ? 'rgba(255,246,220,.5)' : 'rgba(170,148,108,.35)';
    ctx.fillRect(rng() * 256, rng() * 256, 1, 1);
  }
  ctx.globalAlpha = .12;
  for (let i = 0; i < 24; i++) {
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.5;
    ctx.beginPath();
    const y = rng() * 256;
    ctx.moveTo(0, y);
    for (let x = 0; x <= 256; x += 32) ctx.lineTo(x, y + Math.sin(x * .05 + i) * 5);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  return tex(c);
}

export function makeRoofTexture() {
  const c = makeCanvas(128, 128);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#5c5c58'; ctx.fillRect(0, 0, 128, 128);
  const rng = mulberry32(13);
  for (let i = 0; i < 1600; i++) {
    ctx.fillStyle = rng() > .5 ? 'rgba(255,255,255,.08)' : 'rgba(0,0,0,.14)';
    ctx.fillRect(rng() * 128, rng() * 128, 1.5, 1.5);
  }
  return tex(c);
}

/* ------------------------------------------------------------------ */
/*  FACADES                                                            */
/* ------------------------------------------------------------------ */
const FACADES = [
  { key: 'glass', wall: '#1e3548', wall2: '#2a4a60', win: '#8fd3e8', lit: '#ffe1a0', glass: true },
  { key: 'deco', wall: '#e6d2b5', wall2: '#d8bf9c', win: '#243447', lit: '#ffd489' },
  { key: 'coral', wall: '#c9745f', wall2: '#b76450', win: '#1e2b38', lit: '#ffcf87' },
  { key: 'concrete', wall: '#8e9196', wall2: '#7c7f84', win: '#232c34', lit: '#ffdf9e' },
  { key: 'favela', wall: '#b65f3f', wall2: '#8e7a52', win: '#2a2320', lit: '#ffd07a' },
  { key: 'industrial', wall: '#6d7274', wall2: '#5a5f61', win: '#1c2226', lit: '#d8f0ff' },
  { key: 'white', wall: '#e9e4d8', wall2: '#d9d2c2', win: '#2a3844', lit: '#ffdda2' },
  { key: 'pink', wall: '#d98fa0', wall2: '#c47b8c', win: '#222f3a', lit: '#ffe0a8' },
];

export function makeFacades() {
  return FACADES.map((f, idx) => {
    const size = 256;
    const c = makeCanvas(size, size);
    const ctx = c.getContext('2d');
    const e = makeCanvas(size, size);
    const ectx = e.getContext('2d');
    ectx.fillStyle = '#000'; ectx.fillRect(0, 0, size, size);
    const rng = mulberry32(100 + idx * 17);
    ctx.fillStyle = f.wall; ctx.fillRect(0, 0, size, size);
    // subtle vertical gradient / grime
    const g = ctx.createLinearGradient(0, 0, 0, size);
    g.addColorStop(0, 'rgba(255,255,255,.10)'); g.addColorStop(.6, 'rgba(0,0,0,.03)'); g.addColorStop(1, 'rgba(0,0,0,.16)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, size, size);
    noise(ctx, size, size, 16, 0.035, 30 + idx);

    const cols = f.glass ? 4 : 3;
    const rows = 2;
    const cw = size / cols, ch = size / rows;
    for (let r = 0; r < rows; r++) {
      for (let col = 0; col < cols; col++) {
        const padX = f.glass ? 3 : 14;
        const padY = f.glass ? 4 : 16;
        const x = col * cw + padX, y = r * ch + padY;
        const w = cw - padX * 2, h = ch - padY * 1.7;
        const lit = rng() < (f.glass ? 0.34 : 0.26);
        // window glass
        const wg = ctx.createLinearGradient(x, y, x + w, y + h);
        if (f.glass) {
          wg.addColorStop(0, lit ? '#ffe6b0' : '#7fb9cf');
          wg.addColorStop(.5, lit ? '#ffcf7a' : '#38657c');
          wg.addColorStop(1, lit ? '#c98d3d' : '#1c3848');
        } else {
          wg.addColorStop(0, lit ? '#ffdfa4' : '#4a5c6b');
          wg.addColorStop(.55, lit ? '#e8b464' : '#1d2a35');
          wg.addColorStop(1, lit ? '#8a6028' : '#111a22');
        }
        ctx.fillStyle = wg; ctx.fillRect(x, y, w, h);
        // reflection streak
        ctx.globalAlpha = .18; ctx.fillStyle = '#fff';
        ctx.beginPath(); ctx.moveTo(x, y + h); ctx.lineTo(x + w * .45, y); ctx.lineTo(x + w * .7, y); ctx.lineTo(x + w * .25, y + h); ctx.fill();
        ctx.globalAlpha = 1;
        // frame
        ctx.strokeStyle = f.glass ? 'rgba(10,20,28,.65)' : 'rgba(55,45,40,.5)';
        ctx.lineWidth = f.glass ? 2 : 3; ctx.strokeRect(x, y, w, h);
        if (f.glass) { ctx.beginPath(); ctx.moveTo(x + w / 2, y); ctx.lineTo(x + w / 2, y + h); ctx.stroke(); }
        else { ctx.beginPath(); ctx.moveTo(x, y + h / 2); ctx.lineTo(x + w, y + h / 2); ctx.stroke(); }
        // awning / balcony shadow
        if (!f.glass && rng() < .5) {
          ctx.fillStyle = 'rgba(0,0,0,.16)'; ctx.fillRect(x - 4, y + h, w + 8, 6);
        }
        if (lit) {
          ectx.fillStyle = f.lit; ectx.globalAlpha = .9; ectx.fillRect(x, y, w, h);
          const eg = ectx.createRadialGradient(x + w / 2, y + h / 2, 1, x + w / 2, y + h / 2, w * .8);
          eg.addColorStop(0, 'rgba(255,220,160,.55)'); eg.addColorStop(1, 'rgba(0,0,0,0)');
          ectx.globalAlpha = 1; ectx.fillStyle = eg; ectx.fillRect(x - w * .2, y - h * .2, w * 1.4, h * 1.4);
        }
      }
      // floor slab
      ctx.fillStyle = f.glass ? 'rgba(12,22,30,.5)' : 'rgba(0,0,0,.18)';
      ctx.fillRect(0, r * ch + ch - 5, size, 5);
    }
    // top trim
    ctx.fillStyle = 'rgba(255,255,255,.10)'; ctx.fillRect(0, 0, size, 4);
    const map = tex(c);
    const emissive = tex(e);
    return { key: f.key, map, emissive, lit: f.lit };
  });
}

export const FACADE_TILE_W = 9;
export const FACADE_TILE_H = 7.2;

/* ------------------------------------------------------------------ */
/*  NEON / SIGNS                                                       */
/* ------------------------------------------------------------------ */
export function makeNeonTexture(text, color = '#ff3d81', sub = '') {
  const c = makeCanvas(512, 160);
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 512, 160);
  // tube border
  ctx.strokeStyle = color; ctx.lineWidth = 5;
  ctx.shadowColor = color; ctx.shadowBlur = 18;
  ctx.strokeRect(14, 14, 484, 132);
  ctx.shadowBlur = 26;
  ctx.fillStyle = color;
  ctx.font = '900 62px system-ui, sans-serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(text, 256, sub ? 66 : 80);
  if (sub) {
    ctx.font = '700 22px system-ui, sans-serif'; ctx.fillStyle = '#ffffff';
    ctx.shadowColor = '#fff'; ctx.shadowBlur = 12;
    ctx.fillText(sub, 256, 118);
  }
  // extra glow passes
  ctx.shadowBlur = 40; ctx.globalAlpha = .55; ctx.fillText(text, 256, sub ? 66 : 80);
  const t = tex(c, { repeat: false });
  t.premultiplyAlpha = false;
  return t;
}

export function makeBillboardTexture(title, sub, c1, c2) {
  const c = makeCanvas(512, 320);
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 512, 320);
  g.addColorStop(0, c1); g.addColorStop(1, c2);
  ctx.fillStyle = g; ctx.fillRect(0, 0, 512, 320);
  // sun circle
  ctx.globalAlpha = .3; ctx.fillStyle = '#fff';
  ctx.beginPath(); ctx.arc(410, 90, 80, 0, Math.PI * 2); ctx.fill();
  ctx.globalAlpha = 1;
  ctx.fillStyle = '#fff'; ctx.font = '900 56px system-ui,sans-serif'; ctx.textAlign = 'left';
  ctx.fillText(title, 34, 150);
  ctx.font = '600 22px system-ui,sans-serif'; ctx.fillStyle = 'rgba(255,255,255,.85)';
  ctx.fillText(sub, 36, 190);
  ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.fillRect(0, 268, 512, 52);
  ctx.fillStyle = '#fff'; ctx.font = '800 18px system-ui,sans-serif';
  ctx.fillText('VICE SHORES · FLÓRIDA', 36, 301);
  return tex(c, { repeat: false });
}

export function makeShopSign(text, bg, fg, sub = '') {
  const c = makeCanvas(512, 128);
  const ctx = c.getContext('2d');
  ctx.fillStyle = bg; ctx.fillRect(0, 0, 512, 128);
  ctx.strokeStyle = fg; ctx.lineWidth = 5; ctx.strokeRect(8, 8, 496, 112);
  ctx.fillStyle = fg; ctx.font = '900 54px system-ui,sans-serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(text, 256, sub ? 56 : 66);
  if (sub) { ctx.font = '700 18px system-ui,sans-serif'; ctx.fillStyle = 'rgba(255,255,255,.75)'; ctx.fillText(sub, 256, 98); }
  return tex(c, { repeat: false });
}

/* ------------------------------------------------------------------ */
/*  NATURE / FX                                                        */
/* ------------------------------------------------------------------ */
export function makeFrondTexture() {
  const c = makeCanvas(128, 256);
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 128, 256);
  ctx.strokeStyle = '#2e5a26'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(64, 250); ctx.quadraticCurveTo(60, 130, 64, 8); ctx.stroke();
  for (let i = 0; i < 26; i++) {
    const t = i / 26;
    const y = 245 - t * 235;
    const len = 62 * Math.sin(Math.PI * (0.15 + t * .85));
    ctx.strokeStyle = i % 2 ? '#3f7a32' : '#2f6328';
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(64, y); ctx.quadraticCurveTo(64 - len * .5, y - 12, 64 - len, y - 26 - t * 12); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(64, y); ctx.quadraticCurveTo(64 + len * .5, y - 12, 64 + len, y - 26 - t * 12); ctx.stroke();
  }
  return tex(c, { repeat: false });
}

export function makeCloudTexture() {
  const c = makeCanvas(1024, 512);
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 1024, 512);
  const rng = mulberry32(77);
  for (let i = 0; i < 90; i++) {
    const x = rng() * 1024, y = 120 + rng() * 260, r = 30 + rng() * 110;
    const g = ctx.createRadialGradient(x, y, 1, x, y, r);
    g.addColorStop(0, `rgba(255,255,255,${.20 + rng() * .18})`);
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  }
  return tex(c, { repeat: false });
}

export function makeGlowTexture(color = '255,255,255') {
  const c = makeCanvas(128, 128);
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(64, 64, 1, 64, 64, 64);
  g.addColorStop(0, `rgba(${color},1)`);
  g.addColorStop(.25, `rgba(${color},.55)`);
  g.addColorStop(1, `rgba(${color},0)`);
  ctx.fillStyle = g; ctx.fillRect(0, 0, 128, 128);
  return tex(c, { repeat: false });
}

export function makeSmokeTexture() {
  const c = makeCanvas(128, 128);
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(64, 64, 4, 64, 64, 62);
  g.addColorStop(0, 'rgba(190,190,190,.55)');
  g.addColorStop(.6, 'rgba(130,130,130,.22)');
  g.addColorStop(1, 'rgba(90,90,90,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 128, 128);
  return tex(c, { repeat: false });
}

export function makeLightPoolTexture() {
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(128, 128, 8, 128, 128, 126);
  g.addColorStop(0, 'rgba(255,206,140,.55)');
  g.addColorStop(.45, 'rgba(255,190,120,.22)');
  g.addColorStop(1, 'rgba(255,180,110,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 256, 256);
  return tex(c, { repeat: false });
}

export function makeStarTexture() {
  const c = makeCanvas(64, 64);
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(32, 32, 1, 32, 32, 30);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(.4, 'rgba(255,255,255,.35)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 64, 64);
  return tex(c, { repeat: false });
}

export function makeMuzzleTexture() {
  const c = makeCanvas(128, 128);
  const ctx = c.getContext('2d');
  ctx.translate(64, 64);
  const g = ctx.createRadialGradient(0, 0, 1, 0, 0, 62);
  g.addColorStop(0, 'rgba(255,250,220,1)');
  g.addColorStop(.3, 'rgba(255,190,80,.9)');
  g.addColorStop(1, 'rgba(255,120,20,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const r = i % 2 ? 24 : 60;
    ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
  }
  ctx.closePath(); ctx.fill();
  return tex(c, { repeat: false });
}

export function makeInteriorTextures() {
  const floor = makeCanvas(256, 256);
  const fc = floor.getContext('2d');
  fc.fillStyle = '#6e5641'; fc.fillRect(0, 0, 256, 256);
  noise(fc, 256, 256, 18, .04, 44);
  fc.strokeStyle = 'rgba(30,20,14,.4)'; fc.lineWidth = 2;
  for (let y = 0; y < 256; y += 32) { fc.beginPath(); fc.moveTo(0, y); fc.lineTo(256, y); fc.stroke(); }
  for (let i = 0; i < 10; i++) { fc.beginPath(); fc.moveTo(i * 32 + (i % 2) * 16, 0); fc.lineTo(i * 32 + (i % 2) * 16, 256); fc.stroke(); }
  const wall = makeCanvas(256, 256);
  const wc = wall.getContext('2d');
  wc.fillStyle = '#d9d2c6'; wc.fillRect(0, 0, 256, 256);
  noise(wc, 256, 256, 10, .02, 46);
  wc.fillStyle = 'rgba(0,0,0,.12)'; wc.fillRect(0, 210, 256, 46);
  return { floor: tex(floor), wall: tex(wall) };
}

export function makeSeaNormalTexture() {
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#8080ff'; ctx.fillRect(0, 0, 256, 256);
  const rng = mulberry32(31);
  for (let i = 0; i < 500; i++) {
    const x = rng() * 256, y = rng() * 256, r = 8 + rng() * 30;
    const g = ctx.createRadialGradient(x, y, 1, x, y, r);
    g.addColorStop(0, `rgba(${120 + rng() * 60},${120 + rng() * 60},255,.4)`);
    g.addColorStop(1, 'rgba(128,128,255,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  }
  return tex(c);
}
