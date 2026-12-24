import * as THREE from 'three';

/**
 * Generates crisp 2048x1024 procedural PBR maps from the real condensed display
 * typeface (Oswald 700, with clean fallback) for the 3D metallic STEP-N-RISE STUDIO
 * opening sequence on a rich midnight-purple backdrop:
 * - albedo (brushed titanium-silver gradient with delicate lavender sheen)
 * - alpha (sharp cutout mask for stacked 3D extrusion layers)
 * - normal (Gaussian-smoothed Sobel bevel map for curved chrome highlights)
 * - roughness (directional brushed metal grain)
 * - edgeGlow (electric purple / magenta rim highlight mask)
 */

export interface MetallicWordMaps {
  albedo: THREE.CanvasTexture;
  alpha: THREE.CanvasTexture;
  normal: THREE.CanvasTexture;
  roughness: THREE.CanvasTexture;
  edgeGlow: THREE.CanvasTexture;
  dispose: () => void;
}

const TEX_W = 2048;
const TEX_H = 1024;

function drawTextWithTracking(
  ctx: CanvasRenderingContext2D,
  text: string,
  centerX: number,
  centerY: number,
  tracking: number,
  maxWidth: number = TEX_W * 0.86
) {
  const chars = text.split('');
  const widths = chars.map((ch) => ctx.measureText(ch).width);
  const rawWidth =
    widths.reduce((a, b) => a + b, 0) + tracking * Math.max(0, chars.length - 1);
  const fitScale = rawWidth > maxWidth ? maxWidth / rawWidth : 1;

  ctx.save();
  ctx.translate(centerX, centerY);
  ctx.scale(fitScale, fitScale);
  let x = -rawWidth / 2;
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';

  for (let i = 0; i < chars.length; i++) {
    ctx.fillText(chars[i], x, 0);
    x += widths[i] + tracking;
  }
  ctx.restore();
}

export async function waitForDisplayFont(): Promise<string> {
  try {
    if (document.fonts && typeof document.fonts.load === 'function') {
      await Promise.race([
        document.fonts.load('700 280px "Oswald"'),
        new Promise((resolve) => window.setTimeout(resolve, 650)),
      ]);
      if (document.fonts.check('700 280px "Oswald"')) {
        return '"Oswald", "Arial Narrow", Impact, sans-serif';
      }
    }
  } catch {
    // Graceful fallback below
  }
  return 'Impact, "Arial Narrow", "Oswald", sans-serif';
}

export function createMetallicLogoMaps(
  fontFamily: string,
  maxAnisotropy: number
): MetallicWordMaps {
  // 1. Sharp Alpha Mask: STEP-N-RISE + divider + STUDIO
  const alphaCanvas = document.createElement('canvas');
  alphaCanvas.width = TEX_W;
  alphaCanvas.height = TEX_H;
  const actx = alphaCanvas.getContext('2d')!;
  actx.fillStyle = '#000000';
  actx.fillRect(0, 0, TEX_W, TEX_H);

  actx.fillStyle = '#FFFFFF';
  actx.font = `700 300px ${fontFamily}`;
  drawTextWithTracking(actx, 'STEP-N-RISE', TEX_W / 2, 415, 22, TEX_W * 0.88);

  // Clean horizontal metallic divider bar
  const divW = 780;
  const divH = 7;
  actx.fillRect((TEX_W - divW) / 2, 608, divW, divH);

  // Wide-tracked STUDIO subtitle
  actx.font = `600 94px ${fontFamily}`;
  drawTextWithTracking(actx, 'STUDIO', TEX_W / 2, 712, 62, TEX_W * 0.72);

  // 2. Smooth Bevel Heightfield -> Sobel Normal Map
  const blurCanvas = document.createElement('canvas');
  blurCanvas.width = TEX_W;
  blurCanvas.height = TEX_H;
  const bctx = blurCanvas.getContext('2d')!;
  bctx.fillStyle = '#000000';
  bctx.fillRect(0, 0, TEX_W, TEX_H);
  bctx.filter = 'blur(9px)';
  bctx.drawImage(alphaCanvas, 0, 0);
  bctx.filter = 'blur(3px)';
  bctx.globalAlpha = 0.65;
  bctx.drawImage(alphaCanvas, 0, 0);
  bctx.globalAlpha = 1;
  bctx.filter = 'none';

  const hData = bctx.getImageData(0, 0, TEX_W, TEX_H).data;
  const normCanvas = document.createElement('canvas');
  normCanvas.width = TEX_W;
  normCanvas.height = TEX_H;
  const nctx = normCanvas.getContext('2d')!;
  const nImg = nctx.createImageData(TEX_W, TEX_H);
  const nd = nImg.data;
  const strength = 3.1;

  for (let y = 1; y < TEX_H - 1; y++) {
    const row = y * TEX_W;
    for (let x = 1; x < TEX_W - 1; x++) {
      const idx = (row + x) * 4;
      const tl = hData[((y - 1) * TEX_W + (x - 1)) * 4] / 255;
      const t = hData[((y - 1) * TEX_W + x) * 4] / 255;
      const tr = hData[((y - 1) * TEX_W + (x + 1)) * 4] / 255;
      const l = hData[(row + (x - 1)) * 4] / 255;
      const r = hData[(row + (x + 1)) * 4] / 255;
      const bl = hData[((y + 1) * TEX_W + (x - 1)) * 4] / 255;
      const b = hData[((y + 1) * TEX_W + x) * 4] / 255;
      const br = hData[((y + 1) * TEX_W + (x + 1)) * 4] / 255;

      const dx = (tr + 2 * r + br - (tl + 2 * l + bl)) * strength;
      const dy = (bl + 2 * b + br - (tl + 2 * t + tr)) * strength;
      const dz = 1.0;
      const len = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1;

      nd[idx] = Math.round(((-dx / len) * 0.5 + 0.5) * 255);
      nd[idx + 1] = Math.round(((dy / len) * 0.5 + 0.5) * 255);
      nd[idx + 2] = Math.round(((dz / len) * 0.5 + 0.5) * 255);
      nd[idx + 3] = 255;
    }
  }
  nctx.putImageData(nImg, 0, 0);

  // 3. Brushed Chrome Albedo with subtle cool-lavender studio tint
  const albedoCanvas = document.createElement('canvas');
  albedoCanvas.width = TEX_W;
  albedoCanvas.height = TEX_H;
  const cctx = albedoCanvas.getContext('2d')!;
  const grad = cctx.createLinearGradient(0, 220, 0, 780);
  grad.addColorStop(0.0, '#FFFFFF');
  grad.addColorStop(0.28, '#E6DEFF');
  grad.addColorStop(0.52, '#C8BCE0');
  grad.addColorStop(0.7, '#F6F2FF');
  grad.addColorStop(1.0, '#B098D8');
  cctx.fillStyle = grad;
  cctx.fillRect(0, 0, TEX_W, TEX_H);

  // Subtle brushed metal horizontal lines
  for (let i = 0; i < 420; i++) {
    const yy = Math.random() * TEX_H;
    const a = 0.02 + Math.random() * 0.05;
    cctx.fillStyle = Math.random() > 0.5 ? `rgba(255,255,255,${a})` : `rgba(82,32,128,${a})`;
    cctx.fillRect(0, yy, TEX_W, 1 + Math.random() * 1.5);
  }

  // 4. Directional Roughness Map
  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = TEX_W;
  roughCanvas.height = TEX_H;
  const rctx = roughCanvas.getContext('2d')!;
  rctx.fillStyle = '#383838'; // ~0.22 brushed satin chrome
  rctx.fillRect(0, 0, TEX_W, TEX_H);
  for (let i = 0; i < 520; i++) {
    const yy = Math.random() * TEX_H;
    const v = 34 + Math.floor(Math.random() * 58);
    rctx.fillStyle = `rgb(${v},${v},${v})`;
    rctx.fillRect(0, yy, TEX_W, 1 + Math.random() * 2);
  }

  // 5. Electric Purple / Magenta Edge Glow Mask
  const edgeCanvas = document.createElement('canvas');
  edgeCanvas.width = TEX_W;
  edgeCanvas.height = TEX_H;
  const ectx = edgeCanvas.getContext('2d')!;
  ectx.fillStyle = '#000000';
  ectx.fillRect(0, 0, TEX_W, TEX_H);

  ectx.save();
  ectx.filter = 'blur(8px)';
  ectx.drawImage(alphaCanvas, 0, 0);
  ectx.filter = 'none';
  ectx.globalCompositeOperation = 'source-in';
  const eGrad = ectx.createLinearGradient(200, 260, 1848, 760);
  eGrad.addColorStop(0.0, '#A76BFF');
  eGrad.addColorStop(0.45, '#FFFFFF');
  eGrad.addColorStop(0.75, '#D34CFF');
  eGrad.addColorStop(1.0, '#963BFF');
  ectx.fillStyle = eGrad;
  ectx.fillRect(0, 0, TEX_W, TEX_H);
  ectx.restore();

  // Knock out solid interior so only rim halo glows
  ectx.save();
  ectx.globalCompositeOperation = 'destination-out';
  ectx.drawImage(alphaCanvas, 0, 0);
  ectx.restore();

  const configure = (c: HTMLCanvasElement, srgb: boolean) => {
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
    tex.anisotropy = Math.min(8, maxAnisotropy || 4);
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.needsUpdate = true;
    return tex;
  };

  const albedo = configure(albedoCanvas, true);
  const alpha = configure(alphaCanvas, false);
  const normal = configure(normCanvas, false);
  const roughness = configure(roughCanvas, false);
  const edgeGlow = configure(edgeCanvas, true);

  return {
    albedo,
    alpha,
    normal,
    roughness,
    edgeGlow,
    dispose: () => {
      albedo.dispose();
      alpha.dispose();
      normal.dispose();
      roughness.dispose();
      edgeGlow.dispose();
    },
  };
}

export function createSmokeSpriteTex(): THREE.CanvasTexture {
  const size = 256;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d')!;
  const g = ctx.createRadialGradient(
    size / 2,
    size / 2,
    size * 0.05,
    size / 2,
    size / 2,
    size * 0.5
  );
  g.addColorStop(0.0, 'rgba(182, 118, 255, 0.34)');
  g.addColorStop(0.45, 'rgba(116, 46, 198, 0.16)');
  g.addColorStop(1.0, 'rgba(20, 8, 42, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createAnamorphicFlareTex(): THREE.CanvasTexture {
  const w = 512;
  const h = 128;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d')!;
  ctx.clearRect(0, 0, w, h);

  const gH = ctx.createLinearGradient(0, 0, w, 0);
  gH.addColorStop(0.0, 'rgba(167,107,255,0)');
  gH.addColorStop(0.32, 'rgba(167,107,255,0.28)');
  gH.addColorStop(0.47, 'rgba(255,255,255,0.88)');
  gH.addColorStop(0.5, 'rgba(255,255,255,1)');
  gH.addColorStop(0.53, 'rgba(255,220,255,0.88)');
  gH.addColorStop(0.68, 'rgba(211,76,255,0.26)');
  gH.addColorStop(1.0, 'rgba(211,76,255,0)');

  ctx.save();
  ctx.translate(w / 2, h / 2);
  ctx.scale(1, 0.22);
  ctx.fillStyle = gH;
  ctx.beginPath();
  ctx.arc(0, 0, w / 2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  const gCore = ctx.createRadialGradient(w / 2, h / 2, 2, w / 2, h / 2, 52);
  gCore.addColorStop(0, 'rgba(255,255,255,0.95)');
  gCore.addColorStop(0.35, 'rgba(220,170,255,0.45)');
  gCore.addColorStop(1, 'rgba(167,107,255,0)');
  ctx.fillStyle = gCore;
  ctx.fillRect(0, 0, w, h);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createEmberSparkTex(): THREE.CanvasTexture {
  const size = 64;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d')!;
  const g = ctx.createRadialGradient(
    size / 2,
    size / 2,
    1,
    size / 2,
    size / 2,
    size * 0.48
  );
  g.addColorStop(0.0, 'rgba(255,255,255,1)');
  g.addColorStop(0.28, 'rgba(218,162,255,0.88)');
  g.addColorStop(0.65, 'rgba(211,76,255,0.28)');
  g.addColorStop(1.0, 'rgba(150,59,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
