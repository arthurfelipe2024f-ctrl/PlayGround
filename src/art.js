import * as THREE from 'three';
import { makeRng, clamp } from './util.js';

let maxAniso = 8;
export function setMaxAnisotropy(v) { maxAniso = Math.min(16, v || 8); }

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return c;
}

export function canvasTexture(canvas, { repeat = null, srgb = true, aniso = true } = {}) {
  const t = new THREE.CanvasTexture(canvas);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  if (repeat) t.repeat.set(repeat[0], repeat[1]);
  t.anisotropy = aniso ? maxAniso : 1;
  t.needsUpdate = true;
  return t;
}

function rr(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

function archPath(ctx, x, y, w, h, arched) {
  if (!arched) { ctx.beginPath(); ctx.rect(x, y, w, h); return; }
  const r = w / 2;
  ctx.beginPath();
  ctx.moveTo(x, y + h);
  ctx.lineTo(x, y + r);
  ctx.arc(x + r, y + r, r, Math.PI, 0, false);
  ctx.lineTo(x + w, y + h);
  ctx.closePath();
}

function fitFont(ctx, text, maxW, startSize, family, weight = '700') {
  let size = startSize;
  do {
    ctx.font = `${weight} ${size}px ${family}`;
    if (ctx.measureText(text).width <= maxW) break;
    size -= 2;
  } while (size > 8);
  return size;
}

function shade(hex, amt) {
  const c = new THREE.Color(hex);
  const hsl = {}; c.getHSL(hsl);
  return `hsl(${hsl.h * 360}, ${clamp(hsl.s * 100 + amt * 0.15, 0, 100)}%, ${clamp(hsl.l * 100 + amt, 0, 100)}%)`;
}
function withAlpha(hex, a) {
  const c = new THREE.Color(hex);
  return `rgba(${Math.round(c.r * 255)},${Math.round(c.g * 255)},${Math.round(c.b * 255)},${a})`;
}

/* ------------------------------------------------------------------ */
/*  Ground & nature textures                                           */
/* ------------------------------------------------------------------ */

export function createTerrainDetailTexture() {
  const c = makeCanvas(512, 512);
  const x = c.getContext('2d');
  const rng = makeRng(1337);
  x.fillStyle = '#f4f0e6';
  x.fillRect(0, 0, 512, 512);
  // soft blotches
  for (let i = 0; i < 260; i++) {
    const px = rng() * 512, py = rng() * 512, r = 8 + rng() * 42;
    const g = x.createRadialGradient(px, py, 0, px, py, r);
    const dark = rng() > 0.45;
    g.addColorStop(0, dark ? 'rgba(80,76,58,0.13)' : 'rgba(255,252,230,0.16)');
    g.addColorStop(1, 'rgba(120,110,80,0)');
    x.fillStyle = g;
    x.fillRect(px - r, py - r, r * 2, r * 2);
  }
  // grass wisps & pebbles
  for (let i = 0; i < 4200; i++) {
    const px = rng() * 512, py = rng() * 512;
    x.strokeStyle = rng() > 0.5 ? 'rgba(52,64,30,0.22)' : 'rgba(240,236,190,0.22)';
    x.lineWidth = 0.7 + rng() * 1.3;
    x.beginPath();
    x.moveTo(px, py);
    x.lineTo(px + (rng() - 0.5) * 5, py - 2 - rng() * 7);
    x.stroke();
  }
  for (let i = 0; i < 700; i++) {
    const px = rng() * 512, py = rng() * 512, r = 0.6 + rng() * 2.2;
    x.fillStyle = rng() > 0.5 ? 'rgba(70,62,48,0.28)' : 'rgba(255,250,235,0.35)';
    x.beginPath(); x.arc(px, py, r, 0, 7); x.fill();
  }
  return canvasTexture(c, { repeat: [44, 52] });
}

export function createGrassTuftTexture() {
  const c = makeCanvas(128, 128);
  const x = c.getContext('2d');
  const rng = makeRng(77);
  x.clearRect(0, 0, 128, 128);
  for (let i = 0; i < 34; i++) {
    const bx = 12 + rng() * 104;
    const lean = (rng() - 0.5) * 46;
    const h = 42 + rng() * 78;
    const g = x.createLinearGradient(0, 128, 0, 128 - h);
    const tone = rng();
    g.addColorStop(0, tone > 0.55 ? '#3f5724' : '#566a2c');
    g.addColorStop(0.55, tone > 0.55 ? '#6f8a3a' : '#858f3f');
    g.addColorStop(1, tone > 0.7 ? '#c6c471' : '#a5ad58');
    x.strokeStyle = g;
    x.lineWidth = 2 + rng() * 3.4;
    x.lineCap = 'round';
    x.beginPath();
    x.moveTo(bx, 128);
    x.quadraticCurveTo(bx + lean * 0.25, 128 - h * 0.55, bx + lean, 128 - h);
    x.stroke();
  }
  // a couple of seed heads
  for (let i = 0; i < 5; i++) {
    const bx = 20 + rng() * 88, by = 26 + rng() * 30;
    x.fillStyle = '#d8cf8a';
    x.beginPath(); x.ellipse(bx, by, 2.6, 6.5, (rng() - 0.5) * 0.6, 0, 7); x.fill();
  }
  // Colour-bleed the empty pixels: transparent texels otherwise fade to black in
  // mipmaps and produce dark halo fringes around every grass blade.
  try {
    const img = x.getImageData(0, 0, 128, 128);
    const d = img.data;
    for (let i = 0; i < d.length; i += 4) {
      const a = d[i + 3];
      if (a < 26) { d[i] = 92; d[i + 1] = 112; d[i + 2] = 52; d[i + 3] = 0; }
      else if (a < 210) {
        const k = 1 - a / 210;
        d[i] = Math.round(d[i] * (1 - k) + 92 * k);
        d[i + 1] = Math.round(d[i + 1] * (1 - k) + 112 * k);
        d[i + 2] = Math.round(d[i + 2] * (1 - k) + 52 * k);
      }
    }
    x.putImageData(img, 0, 0);
  } catch {}
  return canvasTexture(c, { aniso: true });
}

export function createCobbleTexture() {
  const S = 1024;
  const c = makeCanvas(S, S);
  const x = c.getContext('2d');
  const rng = makeRng(4242);
  x.fillStyle = '#57524a';
  x.fillRect(0, 0, S, S);
  const rows = 12;
  const rh = S / rows;
  for (let r = 0; r < rows; r++) {
    const y = r * rh;
    // split row into stones that sum exactly to S
    const n = 8 + Math.floor(rng() * 3);
    const widths = [];
    let sum = 0;
    for (let i = 0; i < n; i++) { const w = 0.7 + rng() * 0.6; widths.push(w); sum += w; }
    let px = (r % 2) * (S / n) * 0.5;
    const startPx = px;
    for (let i = 0; i < n; i++) {
      const w = (widths[i] / sum) * S;
      const sw = w - 5;
      const sh = rh - 5;
      for (let k = -1; k <= 1; k++) {
        const sx = px + k * S + 2.5;
        const light = 0.5 + rng() * 0.22;
        const hue = 34 + rng() * 18;
        const sat = 7 + rng() * 8;
        const sy = y + 2.5 + (rng() - 0.5) * 2;
        // base stone
        const g = x.createLinearGradient(sx, sy, sx + sw, sy + sh);
        g.addColorStop(0, `hsl(${hue} ${sat}% ${light * 100 + 9}%)`);
        g.addColorStop(0.55, `hsl(${hue} ${sat}% ${light * 100}%)`);
        g.addColorStop(1, `hsl(${hue} ${sat}% ${light * 88}%)`);
        x.fillStyle = g;
        rr(x, sx, sy, sw, sh, 9);
        x.fill();
        // bevel highlight
        x.strokeStyle = `hsla(${hue} ${sat}% 86% / 0.32)`;
        x.lineWidth = 2;
        x.beginPath(); x.moveTo(sx + 8, sy + 2.5); x.lineTo(sx + sw - 8, sy + 2.5); x.stroke();
        x.strokeStyle = 'rgba(25,22,18,0.42)';
        x.beginPath(); x.moveTo(sx + 8, sy + sh - 2); x.lineTo(sx + sw - 8, sy + sh - 2); x.stroke();
        // speckle
        for (let k2 = 0; k2 < 8; k2++) {
          x.fillStyle = rng() > 0.5 ? 'rgba(255,250,235,0.12)' : 'rgba(25,22,15,0.16)';
          x.beginPath();
          x.arc(sx + 8 + rng() * (sw - 16), sy + 6 + rng() * (sh - 12), 0.8 + rng() * 2.4, 0, 7);
          x.fill();
        }
      }
      px += w;
    }
  }
  // dirt & wear washes
  for (let i = 0; i < 46; i++) {
    const px = rng() * S, py = rng() * S, r = 30 + rng() * 110;
    const g = x.createRadialGradient(px, py, 0, px, py, r);
    g.addColorStop(0, rng() > 0.5 ? 'rgba(44,36,26,0.18)' : 'rgba(215,198,165,0.10)');
    g.addColorStop(1, 'rgba(50,40,28,0)');
    x.fillStyle = g; x.fillRect(px - r, py - r, r * 2, r * 2);
  }
  return canvasTexture(c, { repeat: [30, 30] });
}

export function createPonchoTexture() {
  const W = 512, H = 256;
  const c = makeCanvas(W, H);
  const x = c.getContext('2d');
  const rng = makeRng(909);
  // top = collar (v=1), bottom = hem (v=0). Canvas y goes down = v inverted for lathe; keep pattern symmetric.
  const g = x.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#4b3324'); g.addColorStop(0.5, '#5a3c28'); g.addColorStop(1, '#3f2a1d');
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  // woven cloth noise
  for (let i = 0; i < 5200; i++) {
    x.strokeStyle = rng() > 0.5 ? 'rgba(255,220,170,0.06)' : 'rgba(20,10,5,0.10)';
    x.lineWidth = 1;
    const yy = rng() * H;
    x.beginPath(); x.moveTo(rng() * W, yy); x.lineTo(rng() * W, yy + (rng() - 0.5) * 2); x.stroke();
  }
  const bands = [
    [26, 42, '#b99b6c'], [42, 48, '#7d2c1f'], [70, 82, '#8a3523'], [82, 88, '#d0b27e'],
    [112, 132, '#2e211a'], [132, 140, '#b38d58'], [166, 180, '#9a3d27'], [180, 188, '#cdb17d'],
    [214, 226, '#b39160'], [228, 236, '#6f2a1e'],
  ];
  for (const [y0, y1, col] of bands) { x.fillStyle = col; x.fillRect(0, y0, W, y1 - y0); }
  // diamonds (tile horizontally)
  const drawDiamonds = (y, size, color, step = 64) => {
    x.fillStyle = color;
    for (let cx = -32; cx <= W + 32; cx += step) {
      x.beginPath(); x.moveTo(cx, y - size); x.lineTo(cx + size, y); x.lineTo(cx, y + size); x.lineTo(cx - size, y); x.closePath(); x.fill();
    }
  };
  drawDiamonds(123, 18, '#b48a54', 64);
  drawDiamonds(123, 10, '#70271c', 64);
  drawDiamonds(123, 4, '#e1c893', 64);
  drawDiamonds(78, 7, '#d6bb87', 32);
  drawDiamonds(175, 8, '#d6bb87', 32);
  drawDiamonds(222, 7, '#3b261b', 32);
  // zig-zag lines in cream
  const zig = (y, amp, step, color, lw) => {
    x.strokeStyle = color; x.lineWidth = lw; x.beginPath();
    for (let i = 0; i <= W; i += step) {
      const yy = y + ((i / step) % 2 === 0 ? -amp : amp);
      if (i === 0) x.moveTo(i, yy); else x.lineTo(i, yy);
    }
    x.stroke();
  };
  zig(34, 4, 16, '#4d2b1b', 3);
  zig(152, 4, 16, '#3c2419', 4);
  zig(202, 4, 16, '#4d2b1b', 4);
  zig(244, 5, 12, '#c9ab76', 3);
  // vertical faint stripes wrap
  for (let i = 0; i < 8; i++) {
    x.fillStyle = 'rgba(20,12,8,0.12)';
    x.fillRect(i * 64 - 3, 0, 6, H);
  }
  // hem shadow
  const hg = x.createLinearGradient(0, H - 26, 0, H);
  hg.addColorStop(0, 'rgba(15,8,4,0)'); hg.addColorStop(1, 'rgba(15,8,4,0.55)');
  x.fillStyle = hg; x.fillRect(0, H - 26, W, 26);
  const t = canvasTexture(c);
  t.repeat.set(2, 1);
  return t;
}

export function createBlanketTexture() {
  const W = 256, H = 256;
  const c = makeCanvas(W, H);
  const x = c.getContext('2d');
  x.fillStyle = '#d7c7a5'; x.fillRect(0, 0, W, H);
  // border & stripes
  x.fillStyle = '#8f3224'; x.fillRect(0, 22, W, 24); x.fillRect(0, H - 46, W, 24);
  x.fillStyle = '#243c3a'; x.fillRect(0, 52, W, 10); x.fillRect(0, H - 62, W, 10);
  x.fillStyle = '#c2914c'; x.fillRect(0, 70, W, 5); x.fillRect(0, H - 75, W, 5);
  // central diamond motif
  const dia = (cx, cy, sx, sy, col) => {
    x.fillStyle = col; x.beginPath();
    x.moveTo(cx, cy - sy); x.lineTo(cx + sx, cy); x.lineTo(cx, cy + sy); x.lineTo(cx - sx, cy); x.closePath(); x.fill();
  };
  dia(128, 128, 78, 44, '#8f3224');
  dia(128, 128, 55, 30, '#d7c7a5');
  dia(128, 128, 34, 19, '#243c3a');
  dia(128, 128, 14, 8, '#c2914c');
  for (const cx of [34, 222]) { dia(cx, 128, 20, 14, '#8f3224'); dia(cx, 128, 8, 6, '#c2914c'); }
  // small fringe ticks
  x.fillStyle = '#e9dcc0';
  for (let i = 0; i < 28; i++) { x.fillRect(i * 9.4, 4, 4, 14); x.fillRect(i * 9.4, H - 18, 4, 14); }
  return canvasTexture(c);
}

export function createTentTexture() {
  const W = 256, H = 256;
  const c = makeCanvas(W, H);
  const x = c.getContext('2d');
  const rng = makeRng(51);
  x.fillStyle = '#b49a74'; x.fillRect(0, 0, W, H);
  for (let i = 0; i < 9; i++) {
    const px = (i / 9) * W;
    const g = x.createLinearGradient(px, 0, px + W / 9, 0);
    g.addColorStop(0, 'rgba(60,42,25,0.16)'); g.addColorStop(0.45, 'rgba(255,240,205,0.12)'); g.addColorStop(1, 'rgba(60,42,25,0.20)');
    x.fillStyle = g; x.fillRect(px, 0, W / 9 + 1, H);
  }
  for (let i = 0; i < 1600; i++) {
    x.fillStyle = rng() > 0.5 ? 'rgba(60,40,20,0.08)' : 'rgba(255,240,210,0.08)';
    x.fillRect(rng() * W, rng() * H, 1 + rng() * 3, 1 + rng() * 2);
  }
  const g = x.createLinearGradient(0, H - 80, 0, H);
  g.addColorStop(0, 'rgba(60,40,22,0)'); g.addColorStop(1, 'rgba(50,34,18,0.55)');
  x.fillStyle = g; x.fillRect(0, H - 80, W, 80);
  // stitched seams
  x.strokeStyle = 'rgba(72,52,30,0.4)'; x.lineWidth = 2; x.setLineDash([5, 4]);
  for (let i = 1; i < 5; i++) { x.beginPath(); x.moveTo(0, (i / 5) * H); x.lineTo(W, (i / 5) * H); x.stroke(); }
  x.setLineDash([]);
  return canvasTexture(c);
}

export function createWoodTexture(base = '#6b4a2e') {
  const W = 256, H = 256;
  const c = makeCanvas(W, H);
  const x = c.getContext('2d');
  const rng = makeRng(311);
  x.fillStyle = base; x.fillRect(0, 0, W, H);
  for (let i = 0; i < 140; i++) {
    const y = rng() * H;
    x.strokeStyle = rng() > 0.5 ? 'rgba(30,18,10,0.28)' : 'rgba(255,225,180,0.13)';
    x.lineWidth = 0.6 + rng() * 2;
    x.beginPath();
    x.moveTo(0, y);
    for (let px = 0; px <= W; px += 32) x.lineTo(px, y + Math.sin(px * 0.05 + i) * 2 + (rng() - 0.5) * 1.5);
    x.stroke();
  }
  // plank lines
  x.strokeStyle = 'rgba(25,14,8,0.6)'; x.lineWidth = 3;
  for (let px = 0; px <= W; px += 64) { x.beginPath(); x.moveTo(px, 0); x.lineTo(px, H); x.stroke(); }
  for (let px = 6; px <= W; px += 64) {
    x.strokeStyle = 'rgba(255,225,180,0.18)'; x.lineWidth = 1.5;
    x.beginPath(); x.moveTo(px, 0); x.lineTo(px, H); x.stroke();
  }
  return canvasTexture(c);
}

/* ------------------------------------------------------------------ */
/*  Signage & facades                                                  */
/* ------------------------------------------------------------------ */

export function createSignTexture(text, {
  w = 512, h = 160, bg = '#2a1d14', fg = '#efd9a6', border = '#b98f4e', borderW = 8,
  family = 'Rye, Georgia, serif', weight = '400', sub = '', bg2 = null,
} = {}) {
  const c = makeCanvas(w, h);
  const x = c.getContext('2d');
  if (bg2) {
    const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, bg); g.addColorStop(1, bg2);
    x.fillStyle = g;
  } else x.fillStyle = bg;
  x.fillRect(0, 0, w, h);
  // weathered patches
  const rng = makeRng(text.length * 97 + 13);
  for (let i = 0; i < 90; i++) {
    x.fillStyle = rng() > 0.5 ? 'rgba(255,235,200,0.035)' : 'rgba(0,0,0,0.06)';
    x.beginPath(); x.ellipse(rng() * w, rng() * h, 4 + rng() * 24, 2 + rng() * 8, rng() * 3, 0, 7); x.fill();
  }
  if (borderW > 0) {
    x.strokeStyle = border; x.lineWidth = borderW; x.strokeRect(borderW * 0.8, borderW * 0.8, w - borderW * 1.6, h - borderW * 1.6);
    x.strokeStyle = withAlpha(border, 0.45); x.lineWidth = 2; x.strokeRect(borderW * 1.7, borderW * 1.7, w - borderW * 3.4, h - borderW * 3.4);
  }
  x.textAlign = 'center'; x.textBaseline = 'middle';
  const maxW = w * 0.82;
  const mainH = sub ? h * 0.42 : h * 0.52;
  const innerH = h - borderW * 3;
  let size = fitFont(x, text, maxW, innerH * (sub ? 0.6 : 0.78), family, weight);
  x.shadowColor = 'rgba(0,0,0,0.6)'; x.shadowBlur = 4; x.shadowOffsetY = 3;
  x.fillStyle = fg;
  x.font = `${weight} ${size}px ${family}`;
  x.fillText(text, w / 2, sub ? h * 0.42 : h * 0.51, maxW);
  x.shadowColor = 'transparent';
  if (sub) {
    x.fillStyle = withAlpha(fg, 0.82);
    const s2 = fitFont(x, sub, maxW, h * 0.16, 'Oswald, Arial Narrow, sans-serif', '500');
    x.font = `500 ${s2}px Oswald, Arial Narrow, sans-serif`;
    x.fillText(sub, w / 2, h * 0.74, maxW);
  }
  return canvasTexture(c);
}

function drawGlass(ctx, x, y, w, h, arched, glassA = '#3b566d', glassB = '#101a24') {
  ctx.save();
  archPath(ctx, x, y, w, h, arched);
  ctx.clip();
  const g = ctx.createLinearGradient(x, y, x + w, y + h);
  g.addColorStop(0, glassA); g.addColorStop(0.45, glassB); g.addColorStop(1, '#070d13');
  ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
  // sky reflection streak
  ctx.fillStyle = 'rgba(190,220,240,0.16)';
  ctx.beginPath(); ctx.moveTo(x + w * 0.1, y); ctx.lineTo(x + w * 0.55, y); ctx.lineTo(x + w * 0.15, y + h); ctx.lineTo(x - w * 0.2, y + h); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(190,220,240,0.07)';
  ctx.beginPath(); ctx.moveTo(x + w * 0.68, y); ctx.lineTo(x + w * 0.82, y); ctx.lineTo(x + w * 0.45, y + h); ctx.lineTo(x + w * 0.32, y + h); ctx.closePath(); ctx.fill();
  // warm interior glow at bottom
  const wg = ctx.createLinearGradient(0, y + h * 0.55, 0, y + h);
  wg.addColorStop(0, 'rgba(235,170,85,0)'); wg.addColorStop(1, 'rgba(235,170,85,0.20)');
  ctx.fillStyle = wg; ctx.fillRect(x, y, w, h);
  ctx.restore();
}

function drawArchedWindow(ctx, x, y, w, h, opts) {
  const { trim, trimDark, glassA, glassB, balcony = false, key = true, arch = true } = opts;
  // outer stone frame
  ctx.save();
  ctx.fillStyle = shade(trim, -12);
  archPath(ctx, x - 7, y - 7, w + 14, h + 14, arch);
  ctx.fill();
  ctx.fillStyle = trim;
  archPath(ctx, x - 3, y - 3, w + 6, h + 6, arch);
  ctx.fill();
  ctx.restore();
  drawGlass(ctx, x, y, w, h, arch, glassA, glassB);
  // mullions
  ctx.save();
  ctx.strokeStyle = shade(trim, -18); ctx.lineWidth = Math.max(2, w * 0.055);
  ctx.beginPath(); ctx.moveTo(x + w / 2, y + (arch ? w / 2 : 0)); ctx.lineTo(x + w / 2, y + h); ctx.stroke();
  for (const t of [0.45, 0.75]) {
    const yy = y + h * t;
    ctx.beginPath(); ctx.moveTo(x, yy); ctx.lineTo(x + w, yy); ctx.stroke();
  }
  // inner outline
  ctx.strokeStyle = 'rgba(15,18,20,0.6)'; ctx.lineWidth = 2;
  archPath(ctx, x, y, w, h, arch); ctx.stroke();
  ctx.restore();
  // sill
  ctx.fillStyle = trim;
  ctx.fillRect(x - 12, y + h + 3, w + 24, 6);
  ctx.fillStyle = 'rgba(25,20,14,0.38)';
  ctx.fillRect(x - 9, y + h + 9, w + 18, 5);
  // grime under sill
  const gr = ctx.createLinearGradient(0, y + h + 13, 0, y + h + 42);
  gr.addColorStop(0, 'rgba(45,38,28,0.24)'); gr.addColorStop(1, 'rgba(45,38,28,0)');
  ctx.fillStyle = gr; ctx.fillRect(x - 4, y + h + 13, w + 8, 30);
  // keystone
  if (key && arch) {
    ctx.fillStyle = trim;
    ctx.beginPath();
    ctx.moveTo(x + w / 2 - 6, y - 9); ctx.lineTo(x + w / 2 + 6, y - 9);
    ctx.lineTo(x + w / 2 + 9, y + 13); ctx.lineTo(x + w / 2 - 9, y + 13); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(30,22,14,0.3)'; ctx.fillRect(x + w / 2 + 4, y - 6, 3, 18);
  }
  // small wrought-iron balcony rail
  if (balcony) {
    const by = y + h - 4;
    ctx.strokeStyle = '#1c1712'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(x - 16, by - 28); ctx.lineTo(x + w + 16, by - 28); ctx.stroke();
    ctx.lineWidth = 2;
    for (let i = 0; i <= 8; i++) {
      const px = x - 14 + (i / 8) * (w + 28);
      ctx.beginPath(); ctx.moveTo(px, by - 28); ctx.quadraticCurveTo(px + 4.5, by - 14, px, by); ctx.stroke();
    }
    ctx.beginPath(); ctx.moveTo(x - 16, by - 14); ctx.lineTo(x + w + 16, by - 14); ctx.stroke();
  }
}

export function createFacadeTexture(opts = {}) {
  const {
    base = '#c8b594', trim = '#efe2c8', accent = '#8e2d24', sign = '', sub = '',
    shops = [], floors = 3, bays = 5, awning = true, width = 0, height = 0, shopWarmth = 0.9, arch = true, signEvery = 1,
  } = opts;
  const W = width || Math.round(clamp(bays * 112, 384, 768));
  const groundH = Math.round((height || 768) * 0.23);
  const H = height || Math.round(170 + floors * 118 + groundH);
  const c = makeCanvas(W, H);
  const x = c.getContext('2d');
  const rng = makeRng((sign || base).length * 771 + bays * 13 + floors * 7);
  // stone base
  const bg = x.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, shade(base, 5)); bg.addColorStop(0.6, base); bg.addColorStop(1, shade(base, -7));
  x.fillStyle = bg; x.fillRect(0, 0, W, H);
  // ashlar block joints
  x.strokeStyle = withAlpha(shade(base, -28), 0.32); x.lineWidth = 1.5;
  const bh = 30;
  for (let row = 0, y0 = 0; y0 < H; row++, y0 += bh) {
    x.beginPath(); x.moveTo(0, y0); x.lineTo(W, y0); x.stroke();
    const off = (row % 2) * 34;
    for (let px = off; px < W; px += 68) { x.beginPath(); x.moveTo(px, y0); x.lineTo(px, y0 + bh); x.stroke(); }
  }
  // stone mottling & weather stains
  for (let i = 0; i < 520; i++) {
    x.fillStyle = rng() > 0.5 ? 'rgba(255,246,224,0.06)' : 'rgba(62,48,32,0.07)';
    const px = rng() * W, py = rng() * H, r = 4 + rng() * 24;
    x.beginPath(); x.ellipse(px, py, r, r * (0.4 + rng()), rng() * 3, 0, 7); x.fill();
  }
  for (let i = 0; i < 26; i++) {
    const px = rng() * W, len = 40 + rng() * 160;
    const g = x.createLinearGradient(0, 0, 0, len);
    g.addColorStop(0, 'rgba(52,42,30,0.20)'); g.addColorStop(1, 'rgba(52,42,30,0)');
    x.fillStyle = g; x.fillRect(px, 26, 5 + rng() * 14, len);
  }

  const topH = 34;
  const signH = sign ? Math.round(clamp(H * 0.075, 40, 58)) : 24;
  const upperTop = topH + 8;
  const upperBottom = H - groundH - signH - 8;
  const floorH = (upperBottom - upperTop) / floors;
  const bayW = W / bays;
  const pilW = Math.max(6, bayW * 0.075);

  // pilasters
  for (let b = 0; b <= bays; b++) {
    const px = b * bayW - pilW / 2;
    const g = x.createLinearGradient(px, 0, px + pilW, 0);
    g.addColorStop(0, shade(trim, -18)); g.addColorStop(0.35, shade(trim, 6)); g.addColorStop(1, shade(trim, -22));
    x.fillStyle = g; x.fillRect(px, upperTop - 6, pilW, upperBottom - upperTop + 14);
    // capital
    x.fillStyle = trim; x.fillRect(px - 3, upperTop - 8, pilW + 6, 9);
    x.fillStyle = 'rgba(30,22,14,0.25)'; x.fillRect(px, upperTop + 1, pilW, 4);
  }

  // upper windows
  for (let f = 0; f < floors; f++) {
    const y0 = upperTop + f * floorH;
    const wh = floorH * 0.66;
    const wW = Math.min(bayW * 0.5, wh * 0.56);
    const wy = y0 + (floorH - wh) * 0.5 + 4;
    for (let b = 0; b < bays; b++) {
      const wx = b * bayW + (bayW - wW) / 2;
      drawArchedWindow(x, wx, wy, wW, wh, {
        trim, trimDark: shade(trim, -24), glassA: f === 0 ? '#42627a' : '#37516a', glassB: '#0e1720',
        balcony: f === floors - 1, arch,
      });
    }
    // string course between floors
    if (f > 0) {
      x.fillStyle = shade(trim, -5); x.fillRect(0, y0 - 4, W, 7);
      x.fillStyle = 'rgba(28,20,12,0.32)'; x.fillRect(0, y0 + 3, W, 5);
    }
  }

  // top cornice with dentils
  const cg = x.createLinearGradient(0, 0, 0, topH);
  cg.addColorStop(0, shade(trim, 8)); cg.addColorStop(0.55, shade(trim, -6)); cg.addColorStop(1, shade(trim, -28));
  x.fillStyle = cg; x.fillRect(0, 0, W, topH);
  x.fillStyle = 'rgba(25,18,12,0.35)'; x.fillRect(0, topH - 7, W, 7);
  for (let px = 10; px < W; px += 26) {
    x.fillStyle = shade(trim, -20); x.fillRect(px, topH - 16, 13, 9);
    x.fillStyle = 'rgba(255,245,220,0.25)'; x.fillRect(px, topH - 16, 13, 2);
  }
  if (sign) x.fillStyle = 'rgba(28,20,12,0.3)';

  // sign band
  const sy = H - groundH - signH;
  if (sign) {
    x.fillStyle = shade(trim, -16); x.fillRect(0, sy - 6, W, signH + 10);
    x.fillStyle = 'rgba(20,14,10,0.35)'; x.fillRect(0, sy + signH + 2, W, 6);
    const stripW = (W * 0.94) / signEvery;
    for (let k = 0; k < signEvery; k++) {
      const sx = W * 0.03 + k * stripW + 6;
      const sw = stripW - 12;
      const sg = x.createLinearGradient(0, sy, 0, sy + signH);
      sg.addColorStop(0, shade(accent, 12)); sg.addColorStop(0.55, accent); sg.addColorStop(1, shade(accent, -18));
      x.fillStyle = sg; x.fillRect(sx, sy, sw, signH);
      x.strokeStyle = '#d9b676'; x.lineWidth = 3; x.strokeRect(sx + 4, sy + 4, sw - 8, signH - 8);
      x.strokeStyle = 'rgba(255,235,190,0.35)'; x.lineWidth = 1; x.strokeRect(sx + 8, sy + 8, sw - 16, signH - 16);
      // little diamonds at each side
      x.fillStyle = '#e4c487';
      for (const dx of [sx + 24, sx + sw - 24]) {
        x.beginPath(); x.moveTo(dx, sy + signH / 2 - 7); x.lineTo(dx + 7, sy + signH / 2); x.lineTo(dx, sy + signH / 2 + 7); x.lineTo(dx - 7, sy + signH / 2); x.closePath(); x.fill();
      }
      const label = signEvery > 1 ? sign : (sub || sign);
      const size = fitFont(x, label, sw - 92, signH * 0.62, 'Oswald, Arial Narrow, sans-serif', '700');
      x.textAlign = 'center'; x.textBaseline = 'middle';
      x.fillStyle = 'rgba(30,10,5,0.5)'; x.font = `700 ${size}px Oswald, Arial Narrow, sans-serif`;
      x.fillText(label, sx + sw / 2 + 2, sy + signH / 2 + 3, sw - 92);
      x.fillStyle = '#f7e5bd';
      x.fillText(label, sx + sw / 2, sy + signH / 2 + 1, sw - 92);
    }
  } else {
    // simple cornice band
    x.fillStyle = shade(trim, 4); x.fillRect(0, sy, W, 14);
    x.fillStyle = 'rgba(25,18,12,0.35)'; x.fillRect(0, sy + 12, W, 7);
  }

  // ground floor
  const gy = H - groundH;
  const gg = x.createLinearGradient(0, gy, 0, H);
  gg.addColorStop(0, shade(base, -12)); gg.addColorStop(1, shade(base, -24));
  x.fillStyle = gg; x.fillRect(0, gy, W, groundH);
  // rusticated joints
  x.strokeStyle = 'rgba(25,18,12,0.35)'; x.lineWidth = 2.5;
  for (let yy = gy + 12; yy < H; yy += 26) { x.beginPath(); x.moveTo(0, yy); x.lineTo(W, yy); x.stroke(); }
  const warm = shopWarmth;
  for (let b = 0; b < bays; b++) {
    const bx = b * bayW;
    const ow = bayW * 0.66;
    const ox = bx + (bayW - ow) / 2;
    const top = gy + 26;
    const oh = groundH - 46;
    // frame
    x.fillStyle = shade(trim, -12); archPath(x, ox - 7, top - 7, ow + 14, oh + 14, true); x.fill();
    x.fillStyle = trim; archPath(x, ox - 3, top - 3, ow + 6, oh + 6, true); x.fill();
    // glass / warm interior
    x.save();
    archPath(x, ox, top, ow, oh, true); x.clip();
    const wg = x.createLinearGradient(0, top, 0, top + oh);
    wg.addColorStop(0, '#2a3038'); wg.addColorStop(0.5, `rgba(110,72,36,${0.7 * warm})`); wg.addColorStop(1, '#1b130d');
    x.fillStyle = wg; x.fillRect(ox, top, ow, oh);
    const glow = x.createRadialGradient(ox + ow * 0.5, top + oh * 0.68, 2, ox + ow * 0.5, top + oh * 0.68, ow * 0.6);
    glow.addColorStop(0, `rgba(255,206,120,${0.7 * warm})`); glow.addColorStop(1, 'rgba(255,180,80,0)');
    x.fillStyle = glow; x.fillRect(ox, top, ow, oh);
    // interior silhouettes: shelves / lamps / figures
    x.fillStyle = 'rgba(20,12,8,0.55)';
    x.fillRect(ox + ow * 0.12, top + oh * 0.55, ow * 0.2, oh * 0.45);
    x.fillRect(ox + ow * 0.62, top + oh * 0.48, ow * 0.16, oh * 0.52);
    x.fillStyle = `rgba(255,224,160,${0.65 * warm})`;
    x.beginPath(); x.arc(ox + ow * 0.45, top + oh * 0.34, 5, 0, 7); x.fill();
    x.beginPath(); x.arc(ox + ow * 0.84, top + oh * 0.42, 4, 0, 7); x.fill();
    // mullions
    x.strokeStyle = '#1c1511'; x.lineWidth = 4;
    x.beginPath(); x.moveTo(ox + ow / 2, top + ow / 2); x.lineTo(ox + ow / 2, top + oh); x.stroke();
    x.beginPath(); x.moveTo(ox, top + oh * 0.55); x.lineTo(ox + ow, top + oh * 0.55); x.stroke();
    x.restore();
    x.strokeStyle = shade(trim, -25); x.lineWidth = 3; archPath(x, ox, top, ow, oh, true); x.stroke();
    // door for middle bay
    if (b === Math.floor(bays / 2)) {
      x.fillStyle = '#3a2416'; x.fillRect(ox + ow * 0.34, top + oh * 0.5, ow * 0.32, oh * 0.5);
      x.fillStyle = '#c9a25e'; x.fillRect(ox + ow * 0.5 - 2, top + oh * 0.76, 4, 8);
    }
    // awning
    if (awning) {
      const ay = top - 12, ah = 16;
      const stripes = 9;
      for (let i = 0; i < stripes; i++) {
        x.fillStyle = i % 2 === 0 ? accent : shade('#eadfc8', 0);
        x.fillRect(ox - 12 + (i / stripes) * (ow + 24), ay, (ow + 24) / stripes + 1, ah);
      }
      x.fillStyle = 'rgba(15,10,6,0.38)'; x.fillRect(ox - 12, ay + ah, ow + 24, 8);
      // scalloped edge
      for (let i = 0; i < stripes; i++) {
        x.fillStyle = i % 2 === 0 ? accent : '#eadfc8';
        x.beginPath();
        x.arc(ox - 12 + ((i + 0.5) / stripes) * (ow + 24), ay + ah, (ow + 24) / stripes / 2, 0, Math.PI);
        x.fill();
      }
    }
    // shop name board
    if (shops[b % shops.length]) {
      const label = shops[b % shops.length].toUpperCase();
      x.fillStyle = '#1d1712'; x.fillRect(bx + bayW * 0.12, gy + 2, bayW * 0.76, 17);
      x.strokeStyle = '#b79257'; x.lineWidth = 1.5; x.strokeRect(bx + bayW * 0.12, gy + 2, bayW * 0.76, 17);
      const fs = fitFont(x, label, bayW * 0.68, 12, 'Oswald, Arial Narrow, sans-serif', '600');
      x.font = `600 ${fs}px Oswald, Arial Narrow, sans-serif`;
      x.fillStyle = '#edd8ab'; x.textAlign = 'center'; x.textBaseline = 'middle';
      x.fillText(label, bx + bayW / 2, gy + 11.5);
    }
  }
  // base shadow line
  x.fillStyle = 'rgba(18,14,10,0.55)'; x.fillRect(0, H - 7, W, 7);
  return canvasTexture(c);
}

/* ------------------------------------------------------------------ */
/*  Trolley, billboards and UI-ish sprites                             */
/* ------------------------------------------------------------------ */

export function createTrolleySideTexture(variant = 0) {
  const W = 1024, H = 160;
  const c = makeCanvas(W, H);
  const x = c.getContext('2d');
  const rng = makeRng(811 + variant);
  const g = x.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#2f524a'); g.addColorStop(0.55, '#1f3b36'); g.addColorStop(1, '#142824');
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  // painted panel lines
  x.strokeStyle = '#c9a55c'; x.lineWidth = 6; x.strokeRect(9, 9, W - 18, H - 18);
  x.strokeStyle = 'rgba(240,215,160,0.35)'; x.lineWidth = 2; x.strokeRect(19, 19, W - 38, H - 38);
  // weathered enamel
  for (let i = 0; i < 120; i++) {
    x.fillStyle = rng() > 0.5 ? 'rgba(255,240,210,0.04)' : 'rgba(0,0,0,0.07)';
    x.beginPath(); x.ellipse(rng() * W, rng() * H, 5 + rng() * 30, 2 + rng() * 8, rng() * 3, 0, 7); x.fill();
  }
  if (variant === 0) {
    x.textAlign = 'center'; x.textBaseline = 'middle';
    x.fillStyle = 'rgba(0,0,0,0.45)'; x.font = '700 78px Oswald, Arial Narrow, sans-serif';
    x.fillText('CORNWALL', W / 2 + 3, H * 0.42 + 4, W * 0.72);
    x.fillStyle = '#f1e2bd'; x.fillText('CORNWALL', W / 2, H * 0.42, W * 0.72);
    x.fillStyle = '#d7b26d'; x.font = '500 25px Oswald, Arial Narrow, sans-serif';
    x.fillText('SAINT VALE  ·  LINHA 7', W / 2, H * 0.73, W * 0.75);
    x.fillStyle = '#9c3628';
    for (const dx of [64, W - 64]) { x.beginPath(); x.arc(dx, H / 2, 26, 0, 7); x.fill(); x.fillStyle = '#ead7a9'; x.beginPath(); x.arc(dx, H / 2, 16, 0, 7); x.fill(); x.fillStyle = '#9c3628'; x.beginPath(); x.arc(dx, H / 2, 8, 0, 7); x.fill(); x.fillStyle = '#9c3628'; }
  } else {
    x.textAlign = 'center'; x.textBaseline = 'middle';
    x.fillStyle = '#f1e2bd'; x.font = '700 64px Oswald, Arial Narrow, sans-serif';
    x.fillText('SAINT VALE', W / 2, H * 0.42, W * 0.75);
    x.fillStyle = '#d7b26d'; x.font = '500 25px Oswald, Arial Narrow, sans-serif';
    x.fillText('LINHA URBANA  ·  Nº 7', W / 2, H * 0.73, W * 0.75);
    // star ornaments
    x.fillStyle = '#9c3628';
    for (const dx of [64, W - 64]) {
      x.save(); x.translate(dx, H / 2);
      x.beginPath();
      for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5; const r = i % 2 ? 10 : 25; x.lineTo(Math.cos(a) * r, Math.sin(a) * r); }
      x.closePath(); x.fill(); x.restore();
    }
  }
  return canvasTexture(c);
}

export function createDestinationTexture(text = 'SAINT VALE') {
  const W = 384, H = 96;
  const c = makeCanvas(W, H);
  const x = c.getContext('2d');
  x.fillStyle = '#14100c'; x.fillRect(0, 0, W, H);
  x.strokeStyle = '#b8934f'; x.lineWidth = 5; x.strokeRect(5, 5, W - 10, H - 10);
  x.fillStyle = '#f5e8c9'; x.textAlign = 'center'; x.textBaseline = 'middle';
  const fs = fitFont(x, text, W * 0.86, 54, 'Oswald, Arial Narrow, sans-serif', '600');
  x.font = `600 ${fs}px Oswald, Arial Narrow, sans-serif`;
  x.fillText(text, W / 2, H / 2 + 2, W * 0.86);
  return canvasTexture(c);
}

export function createGlowTexture(inner = 'rgba(255,235,180,1)', outer = 'rgba(255,180,60,0)') {
  const c = makeCanvas(128, 128);
  const x = c.getContext('2d');
  const g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, inner); g.addColorStop(0.35, inner.replace(/[\d.]+\)$/, '0.55)')); g.addColorStop(1, outer);
  x.fillStyle = g; x.fillRect(0, 0, 128, 128);
  return canvasTexture(c);
}

export function createBeamTexture() {
  const W = 64, H = 256;
  const c = makeCanvas(W, H);
  const x = c.getContext('2d');
  const g = x.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, 'rgba(255,214,120,0.0)');
  g.addColorStop(0.55, 'rgba(255,214,120,0.22)');
  g.addColorStop(0.88, 'rgba(255,225,150,0.65)');
  g.addColorStop(1, 'rgba(255,235,170,0.0)');
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  const side = x.createLinearGradient(0, 0, W, 0);
  side.addColorStop(0, 'rgba(0,0,0,1)'); side.addColorStop(0.5, 'rgba(0,0,0,0)'); side.addColorStop(1, 'rgba(0,0,0,1)');
  x.globalCompositeOperation = 'destination-out'; x.fillStyle = side; x.fillRect(0, 0, W, H);
  return canvasTexture(c);
}

export function createSoftParticleTexture(r = 255, g = 255, b = 255, a = 1) {
  const c = makeCanvas(64, 64);
  const x = c.getContext('2d');
  const gr = x.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, `rgba(${r},${g},${b},${a})`);
  gr.addColorStop(0.4, `rgba(${r},${g},${b},${a * 0.6})`);
  gr.addColorStop(1, `rgba(${r},${g},${b},0)`);
  x.fillStyle = gr; x.fillRect(0, 0, 64, 64);
  return canvasTexture(c);
}

export function createSmokeTexture() {
  const S = 128;
  const c = makeCanvas(S, S);
  const x = c.getContext('2d');
  const rng = makeRng(607);
  for (let i = 0; i < 16; i++) {
    const px = 34 + rng() * 60, py = 34 + rng() * 60, r = 16 + rng() * 30;
    const g = x.createRadialGradient(px, py, 0, px, py, r);
    g.addColorStop(0, 'rgba(255,255,255,0.22)'); g.addColorStop(0.6, 'rgba(240,240,240,0.10)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g; x.fillRect(px - r, py - r, r * 2, r * 2);
  }
  return canvasTexture(c);
}

export function createFlameTexture() {
  const W = 64, H = 96;
  const c = makeCanvas(W, H);
  const x = c.getContext('2d');
  const g = x.createRadialGradient(32, 66, 2, 32, 58, 44);
  g.addColorStop(0, 'rgba(255,250,210,1)');
  g.addColorStop(0.3, 'rgba(255,200,80,0.95)');
  g.addColorStop(0.65, 'rgba(240,95,25,0.7)');
  g.addColorStop(1, 'rgba(120,30,5,0)');
  x.fillStyle = g;
  x.beginPath();
  x.moveTo(32, 4); x.bezierCurveTo(50, 34, 60, 56, 52, 78); x.bezierCurveTo(46, 94, 18, 94, 12, 78);
  x.bezierCurveTo(4, 58, 20, 38, 32, 4); x.closePath(); x.fill();
  return canvasTexture(c);
}

export function createBarkTexture() {
  const W = 128, H = 256;
  const c = makeCanvas(W, H);
  const x = c.getContext('2d');
  const rng = makeRng(17);
  x.fillStyle = '#584031'; x.fillRect(0, 0, W, H);
  for (let i = 0; i < 90; i++) {
    const px = rng() * W;
    x.strokeStyle = rng() > 0.45 ? 'rgba(25,15,8,0.5)' : 'rgba(190,150,105,0.22)';
    x.lineWidth = 1 + rng() * 3;
    x.beginPath(); x.moveTo(px, 0);
    for (let yy = 0; yy <= H; yy += 24) x.lineTo(px + (rng() - 0.5) * 9, yy);
    x.stroke();
  }
  return canvasTexture(c, { repeat: [2, 2] });
}

export function createNoiseDataURL() {
  const c = makeCanvas(128, 128);
  const x = c.getContext('2d');
  const img = x.createImageData(128, 128);
  const rng = makeRng(2025);
  for (let i = 0; i < img.data.length; i += 4) {
    const v = 120 + rng() * 135;
    img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
    img.data[i + 3] = 255;
  }
  x.putImageData(img, 0, 0);
  return c.toDataURL('image/png');
}

// longitude/latitude-ish equirect backdrop is not needed: sky is a shader.
