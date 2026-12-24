import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

/**
 * Full-screen live 3D WebGL cinematic mountain & volumetric mist world.
 * Features:
 * - Procedural GLSL sky dome with flowing storm clouds, moonlight horizon, and scroll-reactive midnight/purple grading
 * - 4 layered 3D craggy dark basalt mountain formations with rim lighting and atmospheric fog
 * - Animated diagonal volumetric light rays sweeping gently behind the peaks
 * - Subtle reflective obsidian water/mist horizon catching cool-white & soft violet shimmer
 * - Floating dark mineral shards and depth-layered dust motes with smooth mouse & scroll parallax
 * - ZERO cars, vehicles, or automotive elements
 */

// Deterministic pseudo-random helper for craggy rock ridges
function hash2(x: number, y: number): number {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

function noise2(x: number, y: number): number {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);
  const a = hash2(ix, iy);
  const b = hash2(ix + 1, iy);
  const c = hash2(ix, iy + 1);
  const d = hash2(ix + 1, iy + 1);
  return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
}

function ridgeFbm(x: number, y: number, octaves = 5): number {
  let value = 0;
  let amp = 0.52;
  let freq = 1;
  for (let i = 0; i < octaves; i++) {
    const n = 1 - Math.abs(noise2(x * freq, y * freq) * 2 - 1);
    value += n * n * amp;
    freq *= 2.04;
    amp *= 0.48;
  }
  return value;
}

function buildMountainRangeGeometry(
  width: number,
  depth: number,
  segX: number,
  segZ: number,
  heightScale: number,
  seedX: number,
  seedZ: number,
  valleyWidth = 0.36
): THREE.BufferGeometry {
  const geo = new THREE.PlaneGeometry(width, depth, segX, segZ);
  geo.rotateX(-Math.PI / 2);

  const pos = geo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    const nx = x / (width * 0.5);
    const nz = z / (depth * 0.5);

    // Sculpt a dramatic central canyon opening so foreground/mid peaks frame the center
    const centerFactor = Math.min(1, Math.abs(nx) / valleyWidth);
    const valleyMask = 0.14 + 0.86 * (centerFactor * centerFactor * (3 - 2 * centerFactor));

    // Taper front and back edges smoothly into mist
    const edgeZ = Math.max(0, 1 - Math.pow(Math.abs(nz), 2.4));

    const r1 = ridgeFbm(x * 0.08 + seedX, z * 0.11 + seedZ, 5);
    const r2 = noise2(x * 0.24 + seedZ, z * 0.24 + seedX) * 0.22;

    const y = (r1 + r2) * heightScale * valleyMask * edgeZ;
    pos.setY(i, y);
  }
  geo.computeVertexNormals();
  return geo;
}

const SKY_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const SKY_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uScroll;
  uniform vec2 uPointer;
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
    for (int i = 0; i < 5; i++) {
      v += a * noise(p);
      p = rot * p * 2.04;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = vUv;
    vec2 drift = vec2(uTime * 0.018 + uPointer.x * 0.025, uScroll * 0.06 - uPointer.y * 0.015);

    // Dual-layer flowing storm clouds & volumetric mist
    vec2 q = vec2(
      fbm(uv * vec2(3.6, 2.2) + drift),
      fbm(uv * vec2(3.2, 2.0) - drift * 0.6 + vec2(4.2, 1.8))
    );
    float cloudA = fbm(uv * vec2(4.2, 2.4) + q * 1.45 + vec2(uTime * 0.024, 0.0));
    float cloudB = fbm(uv * vec2(6.5, 3.8) - vec2(uTime * 0.014, uTime * 0.004) + q * 0.8);
    float clouds = smoothstep(0.28, 0.88, cloudA * 0.68 + cloudB * 0.36);

    // Base palette: deep black / charcoal / midnight blue evolving subtly toward royal violet
    vec3 abyss = vec3(0.02, 0.024, 0.042);
    vec3 midnightBlue = vec3(0.065, 0.095, 0.165);
    vec3 studioPurple = vec3(0.16, 0.075, 0.28);
    vec3 silverMist = vec3(0.56, 0.62, 0.74);
    vec3 softViolet = vec3(0.46, 0.28, 0.72);

    float scrollTone = 0.28 + 0.58 * sin(uScroll * 3.14159);
    vec3 skyBase = mix(abyss, mix(midnightBlue, studioPurple, scrollTone * 0.65), smoothstep(0.05, 0.78, 1.0 - uv.y));

    // Distant horizon moonlight band behind mountain ridges
    float horizonGlow = exp(-pow((uv.y - 0.36) * 3.4, 2.0));
    vec2 lightCenter = vec2(0.52 + sin(uTime * 0.12) * 0.06 + uPointer.x * 0.04, 0.38);
    float moonScatter = exp(-length((uv - lightCenter) * vec2(1.1, 2.1)) * 2.2);

    vec3 col = skyBase;
    col += mix(midnightBlue * 1.4, softViolet * 0.55, scrollTone * 0.75) * clouds * (0.45 + 0.55 * (1.0 - uv.y));
    col += mix(silverMist, softViolet, 0.38 + scrollTone * 0.22) * horizonGlow * (0.28 + clouds * 0.42);
    col += vec3(0.72, 0.76, 0.88) * moonScatter * 0.22 * (0.55 + clouds * 0.55);

    // Subtle deep purple rim haze low in the sky
    col += vec3(0.28, 0.11, 0.48) * smoothstep(0.48, 0.0, uv.y) * (0.24 + scrollTone * 0.18);

    // Darken zenith subtly for clean navbar contrast
    col *= mix(1.0, 0.36, smoothstep(0.55, 1.0, uv.y));

    gl_FragColor = vec4(col, 1.0);
  }
`;

const WATER_VERT = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vWorldPos;
  void main() {
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const WATER_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uScroll;
  uniform vec2 uPointer;
  varying vec2 vUv;
  varying vec3 vWorldPos;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  void main() {
    vec2 p = vWorldPos.xz * vec2(0.18, 0.42);
    float w1 = noise(p + vec2(uTime * 0.16, -uTime * 0.08));
    float w2 = noise(p * 2.2 - vec2(uTime * 0.11, uTime * 0.14));
    float ripple = (w1 * 0.6 + w2 * 0.4);

    // Center moonlight reflection streak shimmering across obsidian water
    float centerStreak = exp(-pow((vWorldPos.x - uPointer.x * 2.4) * 0.085, 2.0));
    float depthFade = smoothstep(-5.0, -34.0, vWorldPos.z);

    vec3 darkWater = vec3(0.018, 0.024, 0.045);
    vec3 coolSheen = vec3(0.45, 0.52, 0.68);
    vec3 purpleSheen = vec3(0.44, 0.24, 0.68);

    float scrollViolet = 0.25 + 0.55 * sin(uScroll * 3.14159);
    vec3 reflColor = mix(coolSheen, purpleSheen, scrollViolet * 0.55);

    vec3 col = darkWater + reflColor * centerStreak * smoothstep(0.32, 0.86, ripple) * (0.22 + depthFade * 0.34);
    col += vec3(0.12, 0.07, 0.22) * depthFade * 0.28;

    float alpha = smoothstep(0.0, 0.18, vUv.y) * smoothstep(1.0, 0.72, vUv.y) * 0.88;
    gl_FragColor = vec4(col, alpha);
  }
`;

const RAY_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const RAY_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uIntensity;
  uniform vec3 uColor;
  varying vec2 vUv;
  void main() {
    float beam = sin(vUv.x * 3.14159);
    beam = pow(max(beam, 0.0), 2.4);
    float vertFade = smoothstep(0.0, 0.32, vUv.y) * smoothstep(1.0, 0.12, vUv.y);
    float pulse = 0.76 + 0.24 * sin(uTime * 0.45 + vUv.y * 2.0);
    float alpha = beam * vertFade * pulse * uIntensity;
    gl_FragColor = vec4(uColor, alpha);
  }
`;

const FOG_LAYER_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const FOG_LAYER_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uSpeed;
  uniform vec3 uColor;
  uniform float uOpacity;
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  void main() {
    vec2 uv = vUv;
    float n1 = noise(vec2(uv.x * 3.6 + uTime * uSpeed, uv.y * 2.2));
    float n2 = noise(vec2(uv.x * 6.8 - uTime * uSpeed * 0.65, uv.y * 3.4 + 2.1));
    float wisp = smoothstep(0.28, 0.88, n1 * 0.62 + n2 * 0.38);
    float edgeMask = smoothstep(0.0, 0.36, uv.y) * smoothstep(1.0, 0.18, uv.y);
    gl_FragColor = vec4(uColor, wisp * edgeMask * uOpacity);
  }
`;

function createSoftParticleTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext('2d');
  if (ctx) {
    const g = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
    g.addColorStop(0, 'rgba(255, 255, 255, 1)');
    g.addColorStop(0.35, 'rgba(210, 195, 255, 0.55)');
    g.addColorStop(1, 'rgba(20, 18, 35, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 64, 64);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

export function CinematicWorldBackdrop() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      const testCanvas = document.createElement('canvas');
      const gl =
        testCanvas.getContext('webgl2') || testCanvas.getContext('webgl');
      if (!gl) {
        setFallback(true);
        return;
      }

      const isSoftwareGl = (() => {
        try {
          const ext = gl.getExtension('WEBGL_debug_renderer_info');
          if (!ext) return false;
          const gpu = String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL));
          return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
        } catch {
          return false;
        }
      })();

      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: false,
        powerPreference: 'high-performance',
      });
      renderer.setPixelRatio(
        isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 1.75)
      );
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.15;
      renderer.setClearColor(0x05060b, 1);

      renderer.domElement.style.display = 'block';
      renderer.domElement.style.width = '100%';
      renderer.domElement.style.height = '100%';
      container.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const baseFogColor = new THREE.Color(0x090b14);
      scene.fog = new THREE.FogExp2(baseFogColor.getHex(), 0.028);

      const camera = new THREE.PerspectiveCamera(
        48,
        window.innerWidth / Math.max(window.innerHeight, 1),
        0.2,
        140
      );
      camera.position.set(0, 4.2, 18.5);
      camera.lookAt(0, 2.5, -18);

      // Lighting rig: cool moonlight key + midnight fill + restrained purple studio rim
      const hemi = new THREE.HemisphereLight(0x8da0cc, 0x0d0917, 1.1);
      scene.add(hemi);

      const moonLight = new THREE.DirectionalLight(0xcdd9f5, 2.1);
      moonLight.position.set(12, 18, -22);
      scene.add(moonLight);

      const purpleRimLeft = new THREE.DirectionalLight(0x8b4fd9, 1.2);
      purpleRimLeft.position.set(-22, 8, -6);
      scene.add(purpleRimLeft);

      const fillFront = new THREE.PointLight(0x28365e, 18, 48, 1.4);
      fillFront.position.set(0, 9, 12);
      scene.add(fillFront);

      // 1. Volumetric Storm Clouds Sky Dome
      const skyGeo = new THREE.PlaneGeometry(140, 74);
      const skyMat = new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
          uScroll: { value: 0 },
          uPointer: { value: new THREE.Vector2(0, 0) },
        },
        vertexShader: SKY_VERT,
        fragmentShader: SKY_FRAG,
        depthWrite: false,
      });
      const skyMesh = new THREE.Mesh(skyGeo, skyMat);
      skyMesh.position.set(0, 14, -52);
      scene.add(skyMesh);

      // 2. Layered Dark Basalt Rocky Mountain Formations
      const rockDisposables: THREE.BufferGeometry[] = [];
      const rockMatFar = new THREE.MeshStandardMaterial({
        color: 0x0c0f18,
        roughness: 0.92,
        metalness: 0.12,
        flatShading: true,
      });
      const rockMatMid = new THREE.MeshStandardMaterial({
        color: 0x090b12,
        roughness: 0.88,
        metalness: 0.18,
        flatShading: true,
      });
      const rockMatNear = new THREE.MeshStandardMaterial({
        color: 0x06070c,
        roughness: 0.94,
        metalness: 0.15,
        flatShading: true,
      });

      const farGeo = buildMountainRangeGeometry(98, 22, 72, 16, 17.5, 3.1, 7.4, 0.22);
      rockDisposables.push(farGeo);
      const farMountains = new THREE.Mesh(farGeo, rockMatFar);
      farMountains.position.set(0, -1.8, -36);
      scene.add(farMountains);

      const midGeo = buildMountainRangeGeometry(76, 18, 64, 14, 12.2, 14.2, 2.8, 0.48);
      rockDisposables.push(midGeo);
      const midMountains = new THREE.Mesh(midGeo, rockMatMid);
      midMountains.position.set(0, -2.0, -21);
      scene.add(midMountains);

      const nearLeftGeo = buildMountainRangeGeometry(28, 16, 30, 14, 8.8, 22.1, 9.5, 0.08);
      rockDisposables.push(nearLeftGeo);
      const nearLeftCliff = new THREE.Mesh(nearLeftGeo, rockMatNear);
      nearLeftCliff.position.set(-16.5, -2.4, -4.5);
      nearLeftCliff.rotation.y = 0.28;
      scene.add(nearLeftCliff);

      const nearRightGeo = buildMountainRangeGeometry(26, 16, 30, 14, 7.6, 31.4, 4.2, 0.08);
      rockDisposables.push(nearRightGeo);
      const nearRightCliff = new THREE.Mesh(nearRightGeo, rockMatNear);
      nearRightCliff.position.set(17.5, -2.6, -2.5);
      nearRightCliff.rotation.y = -0.32;
      scene.add(nearRightCliff);

      // 3. Reflective Obsidian Horizon / Water Plane
      const waterGeo = new THREE.PlaneGeometry(110, 48, 1, 1);
      waterGeo.rotateX(-Math.PI / 2);
      const waterMat = new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
          uScroll: { value: 0 },
          uPointer: { value: new THREE.Vector2(0, 0) },
        },
        vertexShader: WATER_VERT,
        fragmentShader: WATER_FRAG,
        transparent: true,
        depthWrite: false,
      });
      const waterMesh = new THREE.Mesh(waterGeo, waterMat);
      waterMesh.position.set(0, -1.5, -17);
      scene.add(waterMesh);

      // 4. Layered Flowing Volumetric Mist Ribbons
      const fogGeo = new THREE.PlaneGeometry(82, 11);
      const fogBackMat = new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
          uSpeed: { value: 0.08 },
          uColor: { value: new THREE.Color(0x3a4a6e) },
          uOpacity: { value: 0.28 },
        },
        vertexShader: FOG_LAYER_VERT,
        fragmentShader: FOG_LAYER_FRAG,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      const fogBack = new THREE.Mesh(fogGeo, fogBackMat);
      fogBack.position.set(0, 2.2, -26);
      scene.add(fogBack);

      const fogFrontMat = new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
          uSpeed: { value: -0.065 },
          uColor: { value: new THREE.Color(0x4c2b7a) },
          uOpacity: { value: 0.22 },
        },
        vertexShader: FOG_LAYER_VERT,
        fragmentShader: FOG_LAYER_FRAG,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      const fogFront = new THREE.Mesh(fogGeo, fogFrontMat);
      fogFront.position.set(0, 0.8, -12);
      scene.add(fogFront);

      // 5. Dramatic Diagonal Volumetric Light Rays
      const rayGeo = new THREE.PlaneGeometry(14, 34);
      const rayMatA = new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
          uIntensity: { value: 0.085 },
          uColor: { value: new THREE.Color(0xb9c7eb) },
        },
        vertexShader: RAY_VERT,
        fragmentShader: RAY_FRAG,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      const rayA = new THREE.Mesh(rayGeo, rayMatA);
      rayA.position.set(6.5, 9.5, -24);
      rayA.rotation.z = 0.42;
      scene.add(rayA);

      const rayMatB = new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 1.8 },
          uIntensity: { value: 0.075 },
          uColor: { value: new THREE.Color(0x8e5ce6) },
        },
        vertexShader: RAY_VERT,
        fragmentShader: RAY_FRAG,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      const rayB = new THREE.Mesh(rayGeo, rayMatB);
      rayB.position.set(-7.5, 8.8, -22);
      rayB.rotation.z = -0.34;
      scene.add(rayB);

      // 6. Floating Dark Mineral Shards (subtle depth framing, no cars)
      const shardGeo = new THREE.DodecahedronGeometry(0.42, 0);
      const shardMat = new THREE.MeshStandardMaterial({
        color: 0x161926,
        roughness: 0.86,
        metalness: 0.25,
        flatShading: true,
      });
      const SHARD_COUNT = isSoftwareGl ? 8 : 14;
      const shards = new THREE.InstancedMesh(shardGeo, shardMat, SHARD_COUNT);
      const dummy = new THREE.Object3D();
      const shardMeta = Array.from({ length: SHARD_COUNT }, (_, i) => {
        const side = i % 2 === 0 ? -1 : 1;
        return {
          bx: side * (5.8 + Math.random() * 11.5),
          by: -0.5 + Math.random() * 11.5,
          bz: -8 + Math.random() * 19,
          scale: 0.35 + Math.random() * 0.95,
          rx: Math.random() * Math.PI,
          ry: Math.random() * Math.PI,
          spd: 0.14 + Math.random() * 0.25,
          phase: Math.random() * Math.PI * 2,
        };
      });
      scene.add(shards);

      // 7. Depth-layered Silver & Lavender Atmospheric Dust Motes
      const MOTE_COUNT = isSoftwareGl ? 90 : 180;
      const moteGeo = new THREE.BufferGeometry();
      const motePos = new Float32Array(MOTE_COUNT * 3);
      const moteSpeeds = new Float32Array(MOTE_COUNT);
      for (let i = 0; i < MOTE_COUNT; i++) {
        motePos[i * 3] = (Math.random() - 0.5) * 44;
        motePos[i * 3 + 1] = Math.random() * 19 - 2;
        motePos[i * 3 + 2] = -28 + Math.random() * 40;
        moteSpeeds[i] = 0.22 + Math.random() * 0.55;
      }
      moteGeo.setAttribute('position', new THREE.BufferAttribute(motePos, 3));
      const moteTex = createSoftParticleTexture();
      const moteMat = new THREE.PointsMaterial({
        map: moteTex,
        color: 0xd4ccff,
        size: 0.24,
        transparent: true,
        opacity: 0.58,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const motes = new THREE.Points(moteGeo, moteMat);
      scene.add(motes);

      // Input tracking for smooth parallax
      const pointer = { tx: 0, ty: 0, x: 0, y: 0 };
      let scrollTarget = 0;
      let scrollSmooth = 0;

      const onPointerMove = (e: PointerEvent) => {
        pointer.tx = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
        pointer.ty = (e.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
      };
      const onScroll = () => {
        const max = Math.max(
          document.documentElement.scrollHeight - window.innerHeight,
          1
        );
        scrollTarget = Math.max(0, Math.min(1, window.scrollY / max));
      };
      const onResize = () => {
        if (!renderer) return;
        const w = window.innerWidth;
        const h = Math.max(window.innerHeight, 1);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };

      onScroll();
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onResize);

      let rafId = 0;
      let lastNow = performance.now();
      const startNow = lastNow;

      const colorStart = new THREE.Color(0x070912);
      const colorMid = new THREE.Color(0x130a24);
      const colorEnd = new THREE.Color(0x090814);
      const tmpFog = new THREE.Color();

      const render = (now: number) => {
        if (!renderer) return;
        const dt = Math.min((now - lastNow) / 1000, 0.05);
        lastNow = now;
        const t = (now - startNow) / 1000;

        pointer.x += (pointer.tx - pointer.x) * Math.min(1, dt * 3.2);
        pointer.y += (pointer.ty - pointer.y) * Math.min(1, dt * 3.2);
        scrollSmooth += (scrollTarget - scrollSmooth) * Math.min(1, dt * 4.5);

        // Update shader uniforms
        skyMat.uniforms.uTime.value = t;
        skyMat.uniforms.uScroll.value = scrollSmooth;
        skyMat.uniforms.uPointer.value.set(pointer.x, pointer.y);

        waterMat.uniforms.uTime.value = t;
        waterMat.uniforms.uScroll.value = scrollSmooth;
        waterMat.uniforms.uPointer.value.set(pointer.x, pointer.y);

        fogBackMat.uniforms.uTime.value = t;
        fogFrontMat.uniforms.uTime.value = t;
        rayMatA.uniforms.uTime.value = t;
        rayMatB.uniforms.uTime.value = t;

        // Subtle evolving atmospheric fog hue across scroll
        if (scrollSmooth < 0.5) {
          tmpFog.copy(colorStart).lerp(colorMid, scrollSmooth * 2);
        } else {
          tmpFog.copy(colorMid).lerp(colorEnd, (scrollSmooth - 0.5) * 2);
        }
        (scene.fog as THREE.FogExp2).color.copy(tmpFog);
        purpleRimLeft.intensity = 0.95 + Math.sin(scrollSmooth * Math.PI) * 0.95;

        // Cinematic slow camera flight through the canyon tied to scroll + pointer
        const camX = pointer.x * 1.65 + Math.sin(t * 0.14) * 0.55;
        const camY = 4.35 - scrollSmooth * 1.9 + pointer.y * -0.55;
        const camZ = 18.5 - scrollSmooth * 6.8;
        camera.position.set(camX, camY, camZ);
        camera.lookAt(
          pointer.x * 0.65,
          2.6 - scrollSmooth * 1.2 + pointer.y * -0.35,
          -20
        );

        // Parallax shifts on foreground monoliths
        nearLeftCliff.position.y = -2.4 + scrollSmooth * 1.45;
        nearRightCliff.position.y = -2.6 + scrollSmooth * 1.15;

        // Subtle breathing sweep on volumetric light rays
        rayA.rotation.z = 0.42 + Math.sin(t * 0.22) * 0.05;
        rayB.rotation.z = -0.34 + Math.cos(t * 0.18) * 0.05;

        // Animate floating mineral shards
        for (let i = 0; i < SHARD_COUNT; i++) {
          const s = shardMeta[i];
          dummy.position.set(
            s.bx + Math.sin(t * s.spd + s.phase) * 0.45,
            s.by + Math.cos(t * s.spd * 0.8 + s.phase) * 0.55 + scrollSmooth * 2.4,
            s.bz
          );
          dummy.rotation.set(s.rx + t * s.spd * 0.4, s.ry + t * s.spd * 0.3, 0);
          dummy.scale.setScalar(s.scale);
          dummy.updateMatrix();
          shards.setMatrixAt(i, dummy.matrix);
        }
        shards.instanceMatrix.needsUpdate = true;

        // Animate atmospheric dust motes drifting upward
        if (!prefersReduced) {
          const posAttr = moteGeo.attributes.position as THREE.BufferAttribute;
          for (let i = 0; i < MOTE_COUNT; i++) {
            let y = posAttr.getY(i) + moteSpeeds[i] * dt;
            if (y > 17) y = -2;
            posAttr.setY(i, y);
          }
          posAttr.needsUpdate = true;
        }

        renderer.render(scene, camera);

        if (!prefersReduced) {
          rafId = window.requestAnimationFrame(render);
        }
      };

      rafId = window.requestAnimationFrame(render);

      return () => {
        window.cancelAnimationFrame(rafId);
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onResize);

        skyGeo.dispose();
        skyMat.dispose();
        waterGeo.dispose();
        waterMat.dispose();
        fogGeo.dispose();
        fogBackMat.dispose();
        fogFrontMat.dispose();
        rayGeo.dispose();
        rayMatA.dispose();
        rayMatB.dispose();
        shardGeo.dispose();
        shardMat.dispose();
        moteGeo.dispose();
        moteMat.dispose();
        moteTex.dispose();
        rockDisposables.forEach((g) => g.dispose());
        rockMatFar.dispose();
        rockMatMid.dispose();
        rockMatNear.dispose();
        renderer?.dispose();
        if (renderer && renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      };
    } catch {
      setFallback(true);
      if (renderer) {
        renderer.dispose();
      }
      return undefined;
    }
  }, []);

  if (fallback) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#060811]"
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 80% 55% at 50% 25%, rgba(65, 42, 115, 0.36) 0%, rgba(16, 22, 42, 0.6) 48%, #060811 100%)',
          }}
        />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#05060b]"
    >
      <div ref={mountRef} className="h-full w-full" />
      {/* Subtle cinematic vignette ensuring effortless text contrast over live world */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 86% 78% at 50% 42%, rgba(6, 7, 14, 0.08) 22%, rgba(5, 6, 12, 0.64) 100%)',
        }}
      />
    </div>
  );
}
