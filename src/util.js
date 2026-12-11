import * as THREE from 'three';

/* ---------------- math ---------------- */
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const smoothstep = (a, b, x) => {
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
export const damp = (a, b, lambda, dt) => lerp(a, b, 1 - Math.exp(-lambda * dt));
export const rand = (a = 0, b = 1) => a + Math.random() * (b - a);
export const TAU = Math.PI * 2;

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function rngRange(rng) {
  return (a = 0, b = 1) => a + rng() * (b - a);
}

/* ---------------- canvases & textures ---------------- */
export function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

export function textureFromCanvas(canvas, {
  repeatX = 1, repeatY = 1, srgb = true, anisotropy = 4, wrap = THREE.RepeatWrapping,
} = {}) {
  const t = new THREE.CanvasTexture(canvas);
  t.wrapS = t.wrapT = wrap;
  t.repeat.set(repeatX, repeatY);
  t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  t.anisotropy = anisotropy;
  t.needsUpdate = true;
  return t;
}

/* tileable-ish value noise (wraps) */
export function makeNoise2D(seed = 1) {
  const rng = mulberry32(seed);
  const N = 256;
  const grid = new Float32Array(N * N);
  for (let i = 0; i < grid.length; i++) grid[i] = rng();
  const at = (x, y) => grid[(((y % N) + N) % N) * N + (((x % N) + N) % N)];
  const smooth = (t) => t * t * (3 - 2 * t);
  function noise(x, y) {
    const xi = Math.floor(x);
    const yi = Math.floor(y);
    const xf = x - xi;
    const yf = y - yi;
    const a = at(xi, yi);
    const b = at(xi + 1, yi);
    const c = at(xi, yi + 1);
    const d = at(xi + 1, yi + 1);
    const u = smooth(xf);
    const v = smooth(yf);
    return lerp(lerp(a, b, u), lerp(c, d, u), v);
  }
  function fbm(x, y, octaves = 4, lacunarity = 2, gain = 0.5) {
    let sum = 0;
    let amp = 1;
    let norm = 0;
    for (let o = 0; o < octaves; o++) {
      sum += noise(x, y) * amp;
      norm += amp;
      amp *= gain;
      x *= lacunarity;
      y *= lacunarity;
    }
    return sum / norm;
  }
  return { noise, fbm };
}

export function heightToNormal(sourceCanvas, strength = 2.2) {
  const w = sourceCanvas.width;
  const h = sourceCanvas.height;
  const sctx = sourceCanvas.getContext('2d');
  const src = sctx.getImageData(0, 0, w, h).data;
  const out = makeCanvas(w, h);
  const octx = out.getContext('2d');
  const img = octx.createImageData(w, h);
  const d = img.data;
  const lum = (x, y) => {
    const xx = ((x % w) + w) % w;
    const yy = ((y % h) + h) % h;
    const i = (yy * w + xx) * 4;
    return (src[i] * 0.299 + src[i + 1] * 0.587 + src[i + 2] * 0.114) / 255;
  };
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const dx = (lum(x + 1, y) - lum(x - 1, y)) * strength;
      const dy = (lum(x, y + 1) - lum(x, y - 1)) * strength;
      const len = Math.hypot(dx, dy, 1);
      const i = (y * w + x) * 4;
      d[i] = ((-dx / len) * 0.5 + 0.5) * 255;
      d[i + 1] = ((dy / len) * 0.5 + 0.5) * 255;
      d[i + 2] = ((1 / len) * 0.5 + 0.5) * 255;
      d[i + 3] = 255;
    }
  }
  octx.putImageData(img, 0, 0);
  return out;
}

/* ---------------- ground textures ---------------- */
export function asphaltTextures(seed = 7, size = 512) {
  const rng = mulberry32(seed);
  const noise = makeNoise2D(seed + 11);
  const color = makeCanvas(size, size);
  const c = color.getContext('2d');
  const img = c.createImageData(size, size);
  const hCanvas = makeCanvas(size, size);
  const hctx = hCanvas.getContext('2d');
  const hImg = hctx.createImageData(size, size);
  const d = img.data;
  const hd = hImg.data;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = (x / size) * 9;
      const v = (y / size) * 9;
      const n = noise.fbm(u, v, 5, 2.03, 0.53);
      const grit = noise.fbm(u * 14, v * 14, 2, 2.1, 0.6);
      let base = 46 + n * 30 + grit * 16;
      let r = base * 1.02;
      let g = base * 0.99;
      let b = base * 0.94;
      // aggregate specks
      const speck = noise.noise(u * 95, v * 95);
      if (speck > 0.83) {
        const light = 150 + (speck - 0.83) * 500;
        r = g = b = Math.min(200, light);
      }
      // tar cracks
      const crack = Math.abs(noise.fbm(u * 1.2 + 4, v * 1.2, 4, 2, 0.5) - 0.5);
      if (crack < 0.008) {
        r *= 0.35; g *= 0.35; b *= 0.35;
      }
      // broad stains
      const stain = noise.fbm(u * 0.42 + 10, v * 0.42 + 3, 3, 2, 0.55);
      if (stain < 0.36) { r *= 0.7; g *= 0.7; b *= 0.68; }
      const i = (y * size + x) * 4;
      d[i] = r; d[i + 1] = g; d[i + 2] = b; d[i + 3] = 255;
      const hv = n * 0.6 + grit * 0.4;
      const hh = hv * 255;
      hd[i] = hd[i + 1] = hd[i + 2] = hh; hd[i + 3] = 255;
    }
  }
  c.putImageData(img, 0, 0);
  hctx.putImageData(hImg, 0, 0);
  const normal = heightToNormal(hCanvas, 1.4);
  return {
    map: textureFromCanvas(color, { repeatX: 22, repeatY: 22, anisotropy: 8 }),
    normalMap: textureFromCanvas(normal, { repeatX: 22, repeatY: 22, srgb: false, anisotropy: 8 }),
    roughnessMap: textureFromCanvas(hCanvas, { repeatX: 15, repeatY: 15, srgb: false, anisotropy: 4 }),
    canvas: color,
  };
}

export function concreteTexture(seed = 31, size = 512) {
  const rng = mulberry32(seed);
  const noise = makeNoise2D(seed + 3);
  const color = makeCanvas(size, size);
  const c = color.getContext('2d');
  const img = c.createImageData(size, size);
  const d = img.data;
  const hCanvas = makeCanvas(size, size);
  const hctx = hCanvas.getContext('2d');
  const hImg = hctx.createImageData(size, size);
  const hd = hImg.data;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = (x / size) * 7;
      const v = (y / size) * 7;
      const n = noise.fbm(u, v, 5, 2, 0.55);
      const spots = noise.fbm(u * 9, v * 9, 2, 2.2, 0.6);
      let base = 108 + n * 34 + spots * 10;
      let r = base, g = base * 0.985, b = base * 0.93;
      const crack = Math.abs(noise.fbm(u * 1.6 + 9, v * 1.6, 4, 2, 0.52) - 0.5);
      if (crack < 0.006) { r *= 0.47; g *= 0.47; b *= 0.45; }
      const oil = noise.fbm(u * 0.5 + 31, v * 0.5 + 7, 3, 2, 0.55);
      if (oil < 0.31) { r *= 0.55; g *= 0.54; b *= 0.52; }
      const i = (y * size + x) * 4;
      d[i] = r; d[i + 1] = g; d[i + 2] = b; d[i + 3] = 255;
      hd[i] = hd[i + 1] = hd[i + 2] = n * 255; hd[i + 3] = 255;
    }
  }
  c.putImageData(img, 0, 0);
  hctx.putImageData(hImg, 0, 0);
  return {
    map: textureFromCanvas(color, { repeatX: 4, repeatY: 4, anisotropy: 8 }),
    normalMap: textureFromCanvas(heightToNormal(hCanvas, 1.1), { repeatX: 4, repeatY: 4, srgb: false, anisotropy: 8 }),
    canvas: color,
  };
}

export function rustTexture(seed = 5, size = 256) {
  const noise = makeNoise2D(seed);
  const canvas = makeCanvas(size, size);
  const ctx = canvas.getContext('2d');
  const img = ctx.createImageData(size, size);
  const d = img.data;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = (x / size) * 5;
      const v = (y / size) * 5;
      const n = noise.fbm(u, v, 4, 2.1, 0.55);
      const streak = noise.fbm(u * 6, v * 0.5, 3, 2, 0.6);
      const rust = clamp((n - 0.42) * 3 + streak * 0.35);
      const r = lerp(86, 148, rust);
      const g = lerp(74, 74, rust);
      const b = lerp(63, 38, rust);
      const i = (y * size + x) * 4;
      d[i] = r; d[i + 1] = g; d[i + 2] = b; d[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return textureFromCanvas(canvas, { repeatX: 1, repeatY: 1 });
}

/* ---------------- sky ---------------- */
export function skyTexture(sunU = 0.68, sunV = 0.615) {
  const W = 2048;
  const H = 1024;
  const canvas = makeCanvas(W, H);
  const ctx = canvas.getContext('2d');
  const noise = makeNoise2D(99);

  // vertical gradient (top of image = zenith because texture flipY)
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0.0, '#2d4661');
  g.addColorStop(0.24, '#4d6a89');
  g.addColorStop(0.40, '#8f9cab');
  g.addColorStop(0.475, '#d9b58e');
  g.addColorStop(0.5, '#f2c79a');
  g.addColorStop(0.53, '#8c7660');
  g.addColorStop(0.72, '#4a4036');
  g.addColorStop(1.0, '#2a2520');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // sun glow at equirect uv
  const sx = sunU * W;
  const sy = (1 - sunV) * H;
  const glow = ctx.createRadialGradient(sx, sy, 0, sx, sy, 430);
  glow.addColorStop(0, 'rgba(255,246,224,1)');
  glow.addColorStop(0.035, 'rgba(255,236,197,0.95)');
  glow.addColorStop(0.12, 'rgba(255,206,146,0.5)');
  glow.addColorStop(0.38, 'rgba(255,178,116,0.15)');
  glow.addColorStop(1, 'rgba(255,170,110,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  // warm haze band
  const haze = ctx.createLinearGradient(0, H * 0.44, 0, H * 0.56);
  haze.addColorStop(0, 'rgba(255,190,130,0)');
  haze.addColorStop(0.5, 'rgba(255,196,140,0.22)');
  haze.addColorStop(1, 'rgba(255,190,130,0)');
  ctx.fillStyle = haze;
  ctx.fillRect(0, H * 0.44, W, H * 0.12);

  // clouds via fbm, only upper sky
  const img = ctx.getImageData(0, 0, W, H);
  const d = img.data;
  for (let y = 0; y < H * 0.48; y++) {
    const horizonFade = smoothstep(0.48, 0.30, y / H);
    for (let x = 0; x < W; x++) {
      // wrap in u to keep seam
      const ang = (x / W) * Math.PI * 2;
      const nu = 2.6 + Math.cos(ang) * 1.5;
      const nv = 1.2 + Math.sin(ang) * 1.5 + (y / H) * 9;
      const n = noise.fbm(nu + x / W * 22, nv, 5, 2.1, 0.55);
      const cloud = smoothstep(0.53, 0.75, n) * horizonFade;
      if (cloud > 0.002) {
        const i = (y * W + x) * 4;
        const sunDist = Math.hypot(x - sx, y - sy) / W;
        const warm = clamp(1 - sunDist * 2.4) * 0.85;
        const cr = lerp(200, 255, warm);
        const cg = lerp(185, 214, warm);
        const cb = lerp(185, 180, warm);
        const a = cloud * 0.82;
        d[i] = d[i] * (1 - a) + cr * a;
        d[i + 1] = d[i + 1] * (1 - a) + cg * a;
        d[i + 2] = d[i + 2] * (1 - a) + cb * a;
      }
    }
  }
  ctx.putImageData(img, 0, 0);

  // subtle birds
  ctx.strokeStyle = 'rgba(25,25,26,0.42)';
  ctx.lineWidth = 1.4;
  const rng = mulberry32(4);
  for (let i = 0; i < 9; i++) {
    const bx = rng() * W * 0.6 + W * 0.2;
    const by = H * (0.2 + rng() * 0.16);
    const s = 5 + rng() * 7;
    ctx.beginPath();
    ctx.moveTo(bx - s, by);
    ctx.quadraticCurveTo(bx - s * 0.4, by - s * 0.45, bx, by);
    ctx.quadraticCurveTo(bx + s * 0.4, by - s * 0.45, bx + s, by);
    ctx.stroke();
  }

  return textureFromCanvas(canvas, { wrap: THREE.ClampToEdgeWrapping, srgb: true });
}

/* ---------------- sprites ---------------- */
export function radialSprite(size, stops, seed = 1) {
  const c = makeCanvas(size, size);
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  for (const [p, col] of stops) g.addColorStop(p, col);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  return textureFromCanvas(c, { wrap: THREE.ClampToEdgeWrapping });
}

export function smokeSprite(seed = 1) {
  const S = 128;
  const c = makeCanvas(S, S);
  const ctx = c.getContext('2d');
  const noise = makeNoise2D(seed);
  const img = ctx.createImageData(S, S);
  const d = img.data;
  for (let y = 0; y < S; y++) {
    for (let x = 0; x < S; x++) {
      const nx = (x / S - 0.5) * 2;
      const ny = (y / S - 0.5) * 2;
      const r = Math.hypot(nx, ny);
      const fall = smoothstep(1.0, 0.12, r);
      const n = noise.fbm(x / S * 4.5, y / S * 4.5, 5, 2.1, 0.55);
      const a = clamp(fall * (0.35 + n * 0.85)) * (r < 1 ? 1 : 0);
      const i = (y * S + x) * 4;
      d[i] = 255; d[i + 1] = 250; d[i + 2] = 242;
      d[i + 3] = a * 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return textureFromCanvas(c, { wrap: THREE.ClampToEdgeWrapping });
}

export function sparkSprite() {
  const S = 64;
  const c = makeCanvas(S, S);
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
  g.addColorStop(0, 'rgba(255,255,240,1)');
  g.addColorStop(0.18, 'rgba(255,220,150,0.95)');
  g.addColorStop(0.5, 'rgba(255,150,50,0.35)');
  g.addColorStop(1, 'rgba(255,120,20,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, S, S);
  return textureFromCanvas(c, { wrap: THREE.ClampToEdgeWrapping });
}

export function chainLinkTexture() {
  const S = 256;
  const c = makeCanvas(S, S);
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, S, S);
  ctx.strokeStyle = 'rgba(150,155,150,0.9)';
  ctx.lineWidth = 3.2;
  const step = 32;
  for (let i = -S; i < S * 2; i += step) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i + S, S);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(i, S);
    ctx.lineTo(i + S, 0);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(90,95,90,0.5)';
  ctx.lineWidth = 1;
  for (let i = -S; i < S * 2; i += step) {
    ctx.beginPath();
    ctx.moveTo(i + 2, 0);
    ctx.lineTo(i + S + 2, S);
    ctx.stroke();
  }
  return textureFromCanvas(c, { repeatX: 1, repeatY: 1, srgb: true });
}

/* ---------------- misc ---------------- */
export function disposeObject(obj) {
  obj.traverse((o) => {
    if (o.geometry) o.geometry.dispose();
    if (o.material) {
      const mats = Array.isArray(o.material) ? o.material : [o.material];
      for (const m of mats) {
        for (const k in m) {
          const v = m[k];
          if (v && v.isTexture && v.userData?.owned) v.dispose();
        }
        m.dispose();
      }
    }
  });
}

export function randomPointInBox(rng, min, max) {
  return new THREE.Vector3(
    lerp(min.x, max.x, rng()),
    lerp(min.y, max.y, rng()),
    lerp(min.z, max.z, rng()),
  );
}

export function makePlateTexture(text = 'SCZ 1987', seed = 2) {
  const W = 512;
  const H = 256;
  const c = makeCanvas(W, H);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#d9d6cb';
  ctx.fillRect(0, 0, W, H);
  // grime
  const rng = mulberry32(seed);
  for (let i = 0; i < 900; i++) {
    ctx.fillStyle = `rgba(${60 + rng() * 40},${52 + rng() * 35},${40 + rng() * 30},${rng() * 0.12})`;
    ctx.fillRect(rng() * W, rng() * H, rng() * 30 + 2, rng() * 10 + 1);
  }
  ctx.strokeStyle = '#2a2a28';
  ctx.lineWidth = 8;
  ctx.strokeRect(12, 12, W - 24, H - 24);
  confetti(ctx, W, H, '#1f5c9e');
  ctx.fillStyle = '#1e1e1c';
  ctx.font = 'bold 150px "Arial Narrow", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, W / 2, H / 2 + 4);
  ctx.fillStyle = '#8b8377';
  ctx.font = 'bold 26px Arial';
  ctx.fillText('BRASIL', W / 2, 40);
  return textureFromCanvas(c, { wrap: THREE.ClampToEdgeWrapping });
}
function confetti(ctx, W, H, color) {
  ctx.save();
  ctx.fillStyle = color;
  ctx.fillRect(30, H - 54, 46, 26);
  ctx.restore();
}
