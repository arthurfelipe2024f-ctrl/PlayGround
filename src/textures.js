import * as THREE from '../vendor/three.module.min.js';
import { canvas, clamp, fbm2, mulberry32, valueNoise2, lerp } from './util.js';

function tex(c, { srgb = true, repeat = true, aniso = 8 } = {}) {
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  if (repeat) {
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
  }
  t.anisotropy = aniso;
  t.needsUpdate = true;
  return t;
}

function noiseCanvas(size, fn) {
  const c = canvas(size, size);
  const ctx = c.getContext('2d');
  const img = ctx.createImageData(size, size);
  const d = img.data;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const i = (y * size + x) * 4;
      const col = fn(x / size, y / size, x, y);
      d[i] = col[0];
      d[i + 1] = col[1];
      d[i + 2] = col[2];
      d[i + 3] = col.length > 3 ? col[3] : 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return c;
}

function heightToNormal(heightCanvas, strength = 2.2) {
  const size = heightCanvas.width;
  const src = heightCanvas.getContext('2d').getImageData(0, 0, size, size).data;
  const out = new Uint8Array(size * size * 4);
  const h = (x, y) => src[(((y + size) % size) * size + ((x + size) % size)) * 4] / 255;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const dx = (h(x + 1, y) - h(x - 1, y)) * strength;
      const dy = (h(x, y + 1) - h(x, y - 1)) * strength;
      const len = Math.hypot(dx, dy, 1);
      const i = (y * size + x) * 4;
      out[i] = ((-dx / len) * 0.5 + 0.5) * 255;
      out[i + 1] = ((dy / len) * 0.5 + 0.5) * 255;
      out[i + 2] = (1 / len) * 0.5 * 255 + 127;
      out[i + 3] = 255;
    }
  }
  const t = new THREE.DataTexture(out, size, size, THREE.RGBAFormat);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.needsUpdate = true;
  return t;
}

export function makeAsphalt() {
  const size = 256;
  const c = noiseCanvas(size, (u, v, x, y) => {
    let n = fbm2(x * 0.06, y * 0.06, 4, 11) * 0.6 + fbm2(x * 0.2, y * 0.2, 3, 22) * 0.25;
    let g = 84 + n * 40;
    // speckled aggregate
    const sp = valueNoise2(x * 0.9, y * 0.9, 91);
    if (sp > 0.82) g += 16;
    if (sp < 0.09) g -= 10;
    // fine cracks
    const cr = Math.abs(fbm2(x * 0.045 + 4, y * 0.045 - 3, 4, 33) - 0.5);
    if (cr < 0.007) g -= 14;
    return [g * 1.01, g, g * 0.98];
  });
  const height = noiseCanvas(size, (u, v, x, y) => {
    const n = fbm2(x * 0.12, y * 0.12, 4, 5) * 0.6 + valueNoise2(x * 0.8, y * 0.8, 8) * 0.4;
    const g = 70 + n * 150;
    return [g, g, g];
  });
  return { map: tex(c), normalMap: heightToNormal(height, 1.4) };
}

export function makeConcrete() {
  const c = noiseCanvas(256, (u, v, x, y) => {
    const n = fbm2(x * 0.05, y * 0.05, 5, 71);
    const f = fbm2(x * 0.35, y * 0.35, 3, 12);
    let g = 104 + n * 38 + f * 12;
    const stain = fbm2(x * 0.018 + 9, y * 0.018, 3, 4);
    if (stain < 0.36) g *= 0.82;
    return [g * 1.01, g * 0.995, g * 0.95];
  });
  return tex(c);
}

export function makeSidewalk() {
  const c = noiseCanvas(256, (u, v, x, y) => {
    const n = fbm2(x * 0.06, y * 0.06, 4, 15);
    const f = valueNoise2(x * 0.5, y * 0.5, 17);
    let g = 96 + n * 32 + f * 8;
    // paving joints every 64 px
    if (x % 64 < 2 || y % 64 < 2) g *= 0.7;
    return [g * 1.02, g, g * 0.95];
  });
  return tex(c);
}

export function makeGrass() {
  const c = noiseCanvas(256, (u, v, x, y) => {
    const big = fbm2(x * 0.02, y * 0.02, 4, 2);
    const blade = valueNoise2(x * 0.45, y * 0.12, 31);
    const blade2 = valueNoise2(x * 0.14, y * 0.55, 41);
    const g = 62 + big * 42 + blade * 26 + blade2 * 14;
    return [g * 0.56, g, g * 0.4];
  });
  const height = noiseCanvas(256, (u, v, x, y) => {
    const n = valueNoise2(x * 0.4, y * 0.1, 8) * 0.6 + fbm2(x * 0.1, y * 0.1, 3, 3) * 0.4;
    return [n * 255, n * 255, n * 255];
  });
  return { map: tex(c), normalMap: heightToNormal(height, 1.8) };
}

export function makeRock() {
  const c = noiseCanvas(256, (u, v, x, y) => {
    const n = fbm2(x * 0.045, y * 0.045, 5, 55);
    const r = fbm2(x * 0.14, y * 0.14, 3, 65);
    const strata = Math.sin((y / 256) * 24 + n * 8) * 0.5 + 0.5;
    let g = 84 + n * 60 + r * 22 + strata * 16;
    return [g * 1.06, g * 1.0, g * 0.9];
  });
  const height = noiseCanvas(256, (u, v, x, y) => {
    const n = fbm2(x * 0.06, y * 0.06, 5, 44);
    return [n * 255, n * 255, n * 255];
  });
  return { map: tex(c), normalMap: heightToNormal(height, 3.4) };
}

export function makeSnow() {
  const c = noiseCanvas(256, (u, v, x, y) => {
    const n = fbm2(x * 0.04, y * 0.04, 4, 5);
    const s = valueNoise2(x * 0.7, y * 0.7, 9);
    const g = 214 + n * 32 + s * 8;
    return [g * 0.97, g * 0.99, g * 1.04];
  });
  return tex(c);
}

export function makeSand() {
  const c = noiseCanvas(256, (u, v, x, y) => {
    const n = fbm2(x * 0.03, y * 0.03, 4, 6);
    const grain = valueNoise2(x * 0.9, y * 0.9, 7);
    const g = 158 + n * 34 + grain * 18;
    return [g * 1.13, g * 1.03, g * 0.8];
  });
  return tex(c);
}

export function makeDirt() {
  const c = noiseCanvas(256, (u, v, x, y) => {
    const n = fbm2(x * 0.05, y * 0.05, 4, 23);
    const g = 96 + n * 46;
    return [g * 1.12, g * 0.95, g * 0.72];
  });
  return tex(c);
}

export function makeWaterNormal() {
  const size = 256;
  const h = noiseCanvas(size, (u, v, x, y) => {
    const n1 = Math.sin(x * 0.16 + fbm2(x * 0.03, y * 0.03, 3, 1) * 9) * 0.5 + 0.5;
    const n2 = Math.sin(y * 0.21 - fbm2(x * 0.02, y * 0.04, 3, 2) * 7) * 0.5 + 0.5;
    const n3 = fbm2(x * 0.08, y * 0.08, 3, 3);
    const g = (n1 * 0.4 + n2 * 0.3 + n3 * 0.3) * 255;
    return [g, g, g];
  });
  return heightToNormal(h, 2.6);
}

export function makeSoftBlob() {
  const c = canvas(128, 128);
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(64, 64, 4, 64, 64, 62);
  g.addColorStop(0, 'rgba(0,0,0,0.72)');
  g.addColorStop(0.55, 'rgba(0,0,0,0.34)');
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  return tex(c, { repeat: false });
}

export function makeGlow() {
  const c = canvas(128, 128);
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.22, 'rgba(255,240,210,0.85)');
  g.addColorStop(0.55, 'rgba(255,190,110,0.22)');
  g.addColorStop(1, 'rgba(255,160,60,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  return tex(c, { repeat: false });
}

function facadeCanvas(variant, seed) {
  const W = 512, H = 512;
  const rnd = mulberry32(seed);
  const base = canvas(W, H);
  const b = base.getContext('2d');
  const emis = canvas(W, H);
  const e = emis.getContext('2d');
  e.fillStyle = '#000';
  e.fillRect(0, 0, W, H);

  const cols = variant === 0 ? 8 : variant === 1 ? 6 : 10;
  const rows = variant === 0 ? 14 : variant === 1 ? 10 : 16;
  const mx = 14, my = 12;
  const cw = (W - mx * 2) / cols;
  const ch = (H - my * 2) / rows;

  // concrete / stone panels
  const grad = b.createLinearGradient(0, 0, W, H);
  const tone = 92 + rnd() * 54;
  grad.addColorStop(0, `rgb(${tone + 16},${tone + 14},${tone + 10})`);
  grad.addColorStop(1, `rgb(${tone - 12},${tone - 10},${tone - 12})`);
  b.fillStyle = grad;
  b.fillRect(0, 0, W, H);
  for (let i = 0; i < 2600; i++) {
    const g = tone + (rnd() - 0.5) * 36;
    b.fillStyle = `rgba(${g},${g},${g * 0.96},0.25)`;
    b.fillRect(rnd() * W, rnd() * H, 2, 2);
  }

  for (let cx = 0; cx < cols; cx++) {
    for (let cy = 0; cy < rows; cy++) {
      const x = mx + cx * cw + 3;
      const y = my + cy * ch + 3;
      const w = cw - 6;
      const h = ch - 6;
      const wg = b.createLinearGradient(x, y, x + w * 0.4, y + h);
      const dark = 30 + rnd() * 16;
      wg.addColorStop(0, `rgb(${dark + 22},${dark + 30},${dark + 38})`);
      wg.addColorStop(0.5, `rgb(${dark + 6},${dark + 10},${dark + 16})`);
      wg.addColorStop(1, `rgb(${dark},${dark + 4},${dark + 8})`);
      b.fillStyle = wg;
      b.fillRect(x, y, w, h);
      // reflection streak
      b.fillStyle = 'rgba(160,190,210,0.10)';
      b.beginPath();
      b.moveTo(x, y + h);
      b.lineTo(x + w * 0.55, y);
      b.lineTo(x + w * 0.8, y);
      b.lineTo(x + w * 0.22, y + h);
      b.closePath();
      b.fill();
      // lit windows
      if (rnd() < 0.34) {
        const warm = rnd();
        const col = warm < 0.72 ? [255, 205, 130] : [175, 215, 255];
        const eg = e.createLinearGradient(x, y, x, y + h);
        eg.addColorStop(0, `rgba(${col[0]},${col[1]},${col[2]},${0.55 + rnd() * 0.45})`);
        eg.addColorStop(1, `rgba(${col[0] * 0.6},${col[1] * 0.6},${col[2] * 0.65},0.25)`);
        e.fillStyle = eg;
        e.fillRect(x + 2, y + 2, w - 4, h - 4);
        // silhouettes / blinds
        if (rnd() < 0.4) {
          e.fillStyle = 'rgba(0,0,0,0.45)';
          e.fillRect(x + 2, y + 2, w - 4, h * (0.2 + rnd() * 0.45));
        }
        b.fillStyle = `rgba(${col[0]},${col[1]},${col[2]},${0.12 + rnd() * 0.18})`;
        b.fillRect(x, y, w, h);
      }
    }
  }
  // mullions
  b.strokeStyle = 'rgba(12,14,16,0.85)';
  b.lineWidth = 3;
  for (let cx = 0; cx <= cols; cx++) {
    b.beginPath();
    b.moveTo(mx + cx * cw, 0);
    b.lineTo(mx + cx * cw, H);
    b.stroke();
  }
  for (let cy = 0; cy <= rows; cy++) {
    b.beginPath();
    b.moveTo(0, my + cy * ch);
    b.lineTo(W, my + cy * ch);
    b.stroke();
  }
  return { base, emis };
}

export function makeFacades() {
  const variants = [];
  for (let i = 0; i < 4; i++) {
    const { base, emis } = facadeCanvas(i, 100 + i * 37);
    const map = tex(base, { repeat: true });
    const emissiveMap = tex(emis, { repeat: true });
    variants.push({ map, emissiveMap });
  }
  return variants;
}

export function makeRoof() {
  const c = noiseCanvas(256, (u, v, x, y) => {
    const n = fbm2(x * 0.08, y * 0.08, 4, 88);
    let g = 58 + n * 32;
    if (x % 32 < 2) g *= 0.72;
    return [g, g * 0.98, g * 0.95];
  });
  return tex(c);
}

export function makeHouseWall() {
  const c = canvas(512, 512);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#cbb99c';
  ctx.fillRect(0, 0, 512, 512);
  const rnd = mulberry32(77);
  // stucco noise
  for (let i = 0; i < 9000; i++) {
    const g = 170 + (rnd() - 0.5) * 50;
    ctx.fillStyle = `rgba(${g},${g - 12},${g - 30},0.18)`;
    ctx.fillRect(rnd() * 512, rnd() * 512, 2, 2);
  }
  // windows grid 4x3
  for (let wx = 0; wx < 4; wx++) {
    for (let wy = 0; wy < 3; wy++) {
      const x = 40 + wx * 120;
      const y = 40 + wy * 160;
      ctx.fillStyle = '#f2efe6';
      ctx.fillRect(x - 6, y - 6, 84, 116);
      const g = ctx.createLinearGradient(x, y, x + 72, y + 104);
      g.addColorStop(0, '#34424e');
      g.addColorStop(0.6, '#1a2228');
      g.addColorStop(1, '#0e1317');
      ctx.fillStyle = g;
      ctx.fillRect(x, y, 72, 104);
      ctx.fillStyle = 'rgba(200,220,235,0.12)';
      ctx.beginPath();
      ctx.moveTo(x, y + 104);
      ctx.lineTo(x + 46, y);
      ctx.lineTo(x + 64, y);
      ctx.lineTo(x + 18, y + 104);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#e8e4d8';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(x + 36, y);
      ctx.lineTo(x + 36, y + 104);
      ctx.moveTo(x, y + 52);
      ctx.lineTo(x + 72, y + 52);
      ctx.stroke();
    }
  }
  return tex(c, { repeat: true });
}

export function makeBillboard(text, c1, c2, seed = 3) {
  const c = canvas(512, 256);
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 512, 256);
  g.addColorStop(0, c1);
  g.addColorStop(1, c2);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 256);
  const rnd = mulberry32(seed);
  ctx.globalAlpha = 0.2;
  for (let i = 0; i < 30; i++) {
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = rnd() * 3;
    ctx.beginPath();
    ctx.arc(rnd() * 512, rnd() * 256, 40 + rnd() * 160, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  ctx.fillStyle = '#fff';
  ctx.font = 'bold 74px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.shadowColor = 'rgba(0,0,0,0.45)';
  ctx.shadowBlur = 18;
  ctx.fillText(text, 256, 112);
  ctx.font = '600 24px system-ui, sans-serif';
  ctx.globalAlpha = 0.85;
  ctx.fillText('AURORA  •  NOVA GERAÇÃO', 256, 178);
  ctx.globalAlpha = 1;
  ctx.shadowBlur = 0;
  // frame
  ctx.strokeStyle = 'rgba(0,0,0,0.5)';
  ctx.lineWidth = 14;
  ctx.strokeRect(0, 0, 512, 256);
  return tex(c, { repeat: false });
}

export function makePlate(text) {
  const c = canvas(256, 96);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#dfe3e6';
  ctx.fillRect(0, 0, 256, 96);
  ctx.strokeStyle = '#1a2a4a';
  ctx.lineWidth = 8;
  ctx.strokeRect(4, 4, 248, 88);
  ctx.fillStyle = '#14224a';
  ctx.font = 'bold 52px monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 128, 52);
  ctx.fillStyle = '#2a5fa8';
  ctx.fillRect(0, 0, 256, 16);
  ctx.fillStyle = '#fff';
  ctx.font = 'bold 11px system-ui';
  ctx.fillText('AURORA', 128, 9);
  return tex(c, { repeat: false });
}

export function makeRim() {
  const c = canvas(256, 256);
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 256, 256);
  ctx.translate(128, 128);
  // outer lip
  ctx.fillStyle = '#c9ced4';
  ctx.beginPath();
  ctx.arc(0, 0, 124, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#6d747c';
  ctx.beginPath();
  ctx.arc(0, 0, 112, 0, Math.PI * 2);
  ctx.fill();
  // five spokes
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    ctx.save();
    ctx.rotate(a);
    const g = ctx.createLinearGradient(0, -90, 0, 0);
    g.addColorStop(0, '#eef1f4');
    g.addColorStop(0.6, '#aeb6bf');
    g.addColorStop(1, '#7d858e');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(-16, -100);
    ctx.lineTo(16, -100);
    ctx.lineTo(26, -22);
    ctx.lineTo(-26, -22);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  // hub
  const hg = ctx.createRadialGradient(-8, -8, 4, 0, 0, 40);
  hg.addColorStop(0, '#f4f6f8');
  hg.addColorStop(1, '#7a828b');
  ctx.fillStyle = hg;
  ctx.beginPath();
  ctx.arc(0, 0, 36, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#20262c';
  ctx.beginPath();
  ctx.arc(0, 0, 13, 0, Math.PI * 2);
  ctx.fill();
  // lug nuts
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 + 0.3;
    ctx.fillStyle = '#d8dde2';
    ctx.beginPath();
    ctx.arc(Math.cos(a) * 24, Math.sin(a) * 24, 5, 0, Math.PI * 2);
    ctx.fill();
  }
  return tex(c, { repeat: false });
}

export function makeTire() {
  const c = canvas(128, 128);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#15171a';
  ctx.fillRect(0, 0, 128, 128);
  for (let y = 0; y < 128; y += 8) {
    ctx.fillStyle = y % 16 === 0 ? '#22262a' : '#0c0e10';
    ctx.fillRect(0, y, 128, 4);
  }
  return tex(c);
}

export function makeSkyStars() {
  // tiny tileable starfield used by the sky shader is procedural; keep helper for sprites.
  return null;
}

export function makeLensDirt() {
  const c = canvas(256, 256);
  const ctx = c.getContext('2d');
  const rnd = mulberry32(9);
  ctx.clearRect(0, 0, 256, 256);
  for (let i = 0; i < 40; i++) {
    const x = rnd() * 256, y = rnd() * 256, r = 2 + rnd() * 20;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, 'rgba(255,255,255,0.12)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  return tex(c, { repeat: false });
}
