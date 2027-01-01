import * as THREE from 'three';

/** Fast deterministic 2D hash returning [0, 1) */
function hash2(ix: number, iy: number, seed: number): number {
  let n = Math.imul(ix, 374761393) + Math.imul(iy, 668265263) + Math.imul(seed, 1442695041);
  n = (n ^ (n >>> 13)) | 0;
  n = Math.imul(n, 1274126177);
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
}

/** Smoothly interpolated periodic value noise for seamless wood tiling */
function periodicNoise2D(
  x: number,
  y: number,
  periodX: number,
  periodY: number,
  seed: number,
): number {
  const x0 = Math.floor(x);
  const y0 = Math.floor(y);
  const fx = x - x0;
  const fy = y - y0;
  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);

  const ix0 = ((x0 % periodX) + periodX) % periodX;
  const iy0 = ((y0 % periodY) + periodY) % periodY;
  const ix1 = (ix0 + 1) % periodX;
  const iy1 = (iy0 + 1) % periodY;

  const v00 = hash2(ix0, iy0, seed);
  const v10 = hash2(ix1, iy0, seed);
  const v01 = hash2(ix0, iy1, seed);
  const v11 = hash2(ix1, iy1, seed);

  const a = v00 + (v10 - v00) * ux;
  const b = v01 + (v11 - v01) * ux;
  return a + (b - a) * uy;
}

/** Multi-octave tileable fractal Brownian motion */
function periodicFbm(
  u: number,
  v: number,
  basePeriodX: number,
  basePeriodY: number,
  octaves: number,
  seed: number,
): number {
  let value = 0;
  let amp = 0.5;
  let norm = 0;
  let px = basePeriodX;
  let py = basePeriodY;

  for (let i = 0; i < octaves; i++) {
    value += amp * periodicNoise2D(u * px, v * py, px, py, seed + i * 31);
    norm += amp;
    amp *= 0.5;
    px *= 2;
    py *= 2;
  }
  return value / norm;
}

export interface MahoganyTextureOptions {
  size?: number;
  seed?: number;
  /** RGB tint for the lit heartwood */
  lightHex?: string;
  /** RGB tint for the midtone mahogany grain */
  midHex?: string;
  /** RGB tint for the dark interlocking fibers & pores */
  darkHex?: string;
}

/**
 * Generates a seamless procedural mahogany wood grain CanvasTexture.
 * Oriented along the U (X) axis to match the guitar body length.
 */
export function createMahoganyGrainTexture(
  options: MahoganyTextureOptions = {},
): THREE.CanvasTexture {
  const size = options.size ?? 512;
  const seed = options.seed ?? 42;
  const light = new THREE.Color(options.lightHex ?? '#9a4f2b');
  const mid = new THREE.Color(options.midHex ?? '#6b2c16');
  const dark = new THREE.Color(options.darkHex ?? '#2f1108');

  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const img = ctx.createImageData(size, size);
  const data = img.data;

  const tmp = new THREE.Color();

  for (let y = 0; y < size; y++) {
    const v = y / size;
    for (let x = 0; x < size; x++) {
      const u = x / size;

      // Domain warp for organic cathedral flow along the body length
      const warpA = periodicFbm(u, v, 3, 6, 4, seed);
      const warpB = periodicFbm(u + 0.37, v + 0.19, 4, 10, 3, seed + 17);

      // Primary growth rings stretched horizontally (along X)
      const ringCoord = (v * 14 + warpA * 2.1 + warpB * 0.55) * Math.PI * 2;
      const ring = 0.5 + 0.5 * Math.sin(ringCoord);
      const sharpRing = Math.pow(ring, 0.72);

      // Fine longitudinal wood fibers
      const fiber = periodicFbm(u, v, 2, 48, 3, seed + 71);

      // Signature interlocked ribbon sheen of real mahogany
      const ribbon = 0.5 + 0.5 * Math.sin((v * 5 + warpA * 0.65) * Math.PI * 2);

      // Fine dark open pores characteristic of Honduras/African mahogany
      const poreNoise = periodicNoise2D(u * 28, v * 120, 28, 120, seed + 113);
      const poreMask = poreNoise > 0.86 ? (poreNoise - 0.86) / 0.14 : 0;

      // Blend factor across dark -> mid -> light
      let tone = sharpRing * 0.52 + fiber * 0.3 + ribbon * 0.18;
      tone = Math.max(0, Math.min(1, tone - poreMask * 0.45));

      if (tone < 0.48) {
        tmp.lerpColors(dark, mid, tone / 0.48);
      } else {
        tmp.lerpColors(mid, light, (tone - 0.48) / 0.52);
      }

      const idx = (y * size + x) * 4;
      data[idx] = Math.round(tmp.r * 255);
      data[idx + 1] = Math.round(tmp.g * 255);
      data[idx + 2] = Math.round(tmp.b * 255);
      data[idx + 3] = 255;
    }
  }

  ctx.putImageData(img, 0, 0);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  // ExtrudeGeometry UVs are in local XY world units (~2.6 x 2.2)
  texture.repeat.set(0.55, 0.55);
  texture.offset.set(0.15, 0.5);
  texture.anisotropy = 8;
  texture.needsUpdate = true;
  return texture;
}

export interface FretboardNormalOptions {
  width?: number;
  height?: number;
  seed?: number;
  /** Normalized [0..1] X positions of each fret along the fretboard */
  normalizedFretPositions: number[];
  /** Number of strings to bias wear grooves along string paths */
  stringCount: number;
}

/**
 * Generates a linear tangent-space normal map for the fretboard combining
 * fine rosewood/ebony wood grain, open pores, and subtle localized fret wear
 * depressions between frets (zero extra geometry).
 */
export function createFretboardNormalMap(options: FretboardNormalOptions): THREE.CanvasTexture {
  const width = options.width ?? 1024;
  const height = options.height ?? 256;
  const seed = options.seed ?? 211;
  const frets = options.normalizedFretPositions;
  const stringCount = Math.max(4, options.stringCount);

  const heightField = new Float32Array(width * height);

  // Build normalized fret zone centers [uPrev, uCurr]
  const zones: Array<{ start: number; end: number; wearWeight: number }> = [];
  for (let i = 0; i < frets.length; i++) {
    const start = i === 0 ? 0 : frets[i - 1];
    const end = frets[i];
    if (end - start < 0.008) continue;
    // Stronger wear in lower cowboy-chord frets (1-7) and around octave (12)
    const idxFromNut = frets.length - 1 - i;
    const lowerWeight = idxFromNut < 8 ? 1.0 - idxFromNut * 0.06 : 0.35;
    const octaveBoost = idxFromNut >= 10 && idxFromNut <= 14 ? 0.32 : 0;
    zones.push({ start, end, wearWeight: Math.min(1, lowerWeight + octaveBoost) });
  }

  for (let y = 0; y < height; y++) {
    const v = y / (height - 1);
    // Distance to nearest string lane for subtle finger-wear scallops
    let stringProx = 0;
    for (let s = 0; s < stringCount; s++) {
      const sv = 0.14 + (s / (stringCount - 1)) * 0.72;
      const d = (v - sv) / 0.075;
      stringProx = Math.max(stringProx, Math.exp(-d * d));
    }

    for (let x = 0; x < width; x++) {
      const u = x / (width - 1);

      // 1. Longitudinal wood grain & tight rosewood streaks
      const warp = periodicFbm(u, v, 4, 8, 3, seed);
      const grain = periodicFbm(u, v, 3, 28, 4, seed + 19);
      const rings = 0.5 + 0.5 * Math.sin((v * 18 + warp * 1.4) * Math.PI * 2);

      // 2. Characteristic dark open rosewood/ebony pores
      const poreNoise = periodicNoise2D(u * 42, v * 96, 42, 96, seed + 53);
      const pore = poreNoise > 0.8 ? ((poreNoise - 0.8) / 0.2) * 0.42 : 0;

      // 3. Localized fret-wear depressions right behind each fret wire
      let wear = 0;
      for (let z = 0; z < zones.length; z++) {
        const zone = zones[z];
        if (u >= zone.start && u <= zone.end) {
          const t = (u - zone.start) / (zone.end - zone.start);
          // Slight peak around 65% of the fret bay (where fingers press)
          const uDist = (t - 0.65) / 0.28;
          const uBell = Math.exp(-uDist * uDist);
          wear = uBell * stringProx * zone.wearWeight * 0.55;
          break;
        }
      }

      // 4. Micro horizontal finger-slide scuff lines along string lanes
      const scuff = (periodicNoise2D(u * 8, v * 140, 8, 140, seed + 97) - 0.5) * 0.14 * stringProx;

      heightField[y * width + x] = grain * 0.34 + rings * 0.22 - pore - wear + scuff;
    }
  }

  // Convert heightfield to tangent-space normal map via central differences
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d')!;
  const img = ctx.createImageData(width, height);
  const data = img.data;
  const strength = 4.2;

  for (let y = 0; y < height; y++) {
    const ym = Math.max(0, y - 1);
    const yp = Math.min(height - 1, y + 1);
    for (let x = 0; x < width; x++) {
      const xm = Math.max(0, x - 1);
      const xp = Math.min(width - 1, x + 1);

      const hL = heightField[y * width + xm];
      const hR = heightField[y * width + xp];
      const hD = heightField[ym * width + x];
      const hU = heightField[yp * width + x];

      const dx = (hL - hR) * strength;
      const dy = (hD - hU) * strength;
      const dz = 1.0;
      const invLen = 1 / Math.sqrt(dx * dx + dy * dy + dz * dz);

      const idx = (y * width + x) * 4;
      data[idx] = Math.round((dx * invLen * 0.5 + 0.5) * 255);
      data[idx + 1] = Math.round((dy * invLen * 0.5 + 0.5) * 255);
      data[idx + 2] = Math.round((dz * invLen * 0.5 + 0.5) * 255);
      data[idx + 3] = 255;
    }
  }

  ctx.putImageData(img, 0, 0);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.NoColorSpace;
  texture.wrapS = THREE.ClampToEdgeWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.anisotropy = 8;
  texture.needsUpdate = true;
  return texture;
}

export type RoughnessProfile = 'glossy-body' | 'satin-neck' | 'chrome-hardware';

/**
 * Generates a linear grayscale roughness map (THREE.NoColorSpace):
 * - glossy-body: mirror-smooth lacquer (0.10–0.24) with subtly rougher open wood pores
 * - satin-neck: soft matte satin finish (0.64–0.84) with fine lengthwise hand-rubbed streaks
 * - chrome-hardware: shiny buffed metal (0.06–0.18) with delicate micro-brushing
 */
export function createRoughnessMap(
  profile: RoughnessProfile,
  size = 512,
  seed = 307,
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const img = ctx.createImageData(size, size);
  const data = img.data;

  for (let y = 0; y < size; y++) {
    const v = y / size;
    for (let x = 0; x < size; x++) {
      const u = x / size;
      let r = 0.5;

      if (profile === 'glossy-body') {
        const polish = periodicFbm(u, v, 3, 3, 3, seed);
        const poreNoise = periodicNoise2D(u * 28, v * 120, 28, 120, seed + 41);
        const pore = poreNoise > 0.86 ? ((poreNoise - 0.86) / 0.14) * 0.24 : 0;
        r = 0.12 + polish * 0.1 + pore;
      } else if (profile === 'satin-neck') {
        const broad = periodicFbm(u, v, 3, 6, 3, seed + 17);
        const streak = periodicFbm(u, v, 2, 40, 3, seed + 59);
        r = 0.62 + broad * 0.12 + streak * 0.12;
      } else {
        // chrome-hardware: crisp reflections with ultra-fine brushed lines
        const brush = periodicFbm(u, v, 2, 64, 2, seed + 83);
        const blotch = periodicNoise2D(u * 6, v * 6, 6, 6, seed + 131);
        r = 0.06 + brush * 0.09 + blotch * 0.04;
      }

      const byte = Math.round(Math.max(0, Math.min(1, r)) * 255);
      const idx = (y * size + x) * 4;
      data[idx] = byte;
      data[idx + 1] = byte;
      data[idx + 2] = byte;
      data[idx + 3] = 255;
    }
  }

  ctx.putImageData(img, 0, 0);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.NoColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  if (profile === 'glossy-body') {
    texture.repeat.set(0.55, 0.55);
    texture.offset.set(0.15, 0.5);
  }
  texture.anisotropy = 8;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Generates a soft ambient-occlusion contact shadow texture with alpha falloff.
 * Used around pickups, bridge, knobs, and routed body cavities.
 */
export function createContactAoTexture(
  shape: 'rect' | 'round' = 'rect',
  size = 128,
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, size, size);

  if (shape === 'round') {
    const g = ctx.createRadialGradient(
      size * 0.5,
      size * 0.5,
      size * 0.14,
      size * 0.5,
      size * 0.5,
      size * 0.5,
    );
    g.addColorStop(0, 'rgba(0, 0, 0, 0.85)');
    g.addColorStop(0.55, 'rgba(0, 0, 0, 0.45)');
    g.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
  } else {
    // Draw layered soft rounded rectangles for smooth rectangular crevice AO
    const layers = 14;
    for (let i = 0; i < layers; i++) {
      const t = i / (layers - 1);
      const inset = size * (0.04 + t * 0.18);
      const radius = size * (0.14 * (1 - t * 0.45));
      const alpha = 0.055 + t * 0.08;
      ctx.fillStyle = `rgba(0, 0, 0, ${alpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.roundRect(inset, inset, size - inset * 2, size - inset * 2, radius);
      ctx.fill();
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}
