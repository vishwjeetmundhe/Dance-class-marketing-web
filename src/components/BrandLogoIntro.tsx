import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js';
import { ACADEMY_CONFIG } from '../data/academyData';
import {
  createAnamorphicFlareTex,
  createEmberSparkTex,
  createMetallicLogoMaps,
  createSmokeSpriteTex,
  waitForDisplayFont,
} from '../three/metallicLogoMaps';

interface BrandLogoIntroProps {
  visible: boolean;
  onComplete: () => void;
}

const INTRO_DURATION_MS = 5000;
const EXIT_TRANSITION_MS = 650;

const _dummy = new THREE.Object3D();
const _vec3 = new THREE.Vector3();

function clamp01(v: number): number {
  return Math.min(Math.max(v, 0), 1);
}

function easeOutCubic(t: number): number {
  const k = 1 - clamp01(t);
  return 1 - k * k * k;
}

function easeInOutCubic(t: number): number {
  const x = clamp01(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

export function BrandLogoIntro({ visible, onComplete }: BrandLogoIntroProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const creditRef = useRef<HTMLParagraphElement | null>(null);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const [exiting, setExiting] = useState(false);
  const exitingRef = useRef(false);

  const triggerExit = () => {
    if (exitingRef.current) return;
    exitingRef.current = true;
    setExiting(true);
    window.setTimeout(() => {
      onCompleteRef.current();
    }, EXIT_TRANSITION_MS);
  };

  useEffect(() => {
    if (!visible) return;

    exitingRef.current = false;
    setExiting(false);
    document.body.style.overflow = 'hidden';

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReduced) {
      const reducedTimer = window.setTimeout(triggerExit, 700);
      return () => {
        document.body.style.overflow = '';
        window.clearTimeout(reducedTimer);
      };
    }

    let disposed = false;
    let frameId = 0;
    let cleanupScene: (() => void) | null = null;
    const safetyTimer = window.setTimeout(triggerExit, INTRO_DURATION_MS + 1400);

    waitForDisplayFont()
      .then((fontFamily) => {
        if (disposed) return;

        const container = mountRef.current;
        if (!container) return;

        try {
          const width = container.clientWidth || window.innerWidth;
          const height = container.clientHeight || window.innerHeight;

          const isSoftwareGl = (() => {
            try {
              const probe = document.createElement('canvas');
              const gl = probe.getContext('webgl2');
              if (!gl) return true;
              const ext = gl.getExtension('WEBGL_debug_renderer_info');
              const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
              const gpu = String(gl.getParameter(param));
              gl.getExtension('WEBGL_lose_context')?.loseContext();
              return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
            } catch {
              return true;
            }
          })();

          const renderer = new THREE.WebGLRenderer({
            antialias: !isSoftwareGl,
            powerPreference: 'high-performance',
            alpha: false,
          });
          renderer.outputColorSpace = THREE.SRGBColorSpace;
          renderer.toneMapping = THREE.ACESFilmicToneMapping;
          renderer.toneMappingExposure = 1.24;
          renderer.setPixelRatio(
            isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2)
          );
          renderer.setSize(width, height);
          renderer.setClearColor(0x130726, 1);

          renderer.domElement.style.display = 'block';
          renderer.domElement.style.width = '100%';
          renderer.domElement.style.height = '100%';
          container.appendChild(renderer.domElement);

          const scene = new THREE.Scene();
          scene.background = new THREE.Color(0x130726);
          scene.fog = new THREE.FogExp2(0x16082c, 0.045);

          const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 80);
          camera.position.set(0, 0, 12.6);

          // Procedural studio reflection environment for crisp brushed chrome
          const pmremGenerator = new THREE.PMREMGenerator(renderer);
          const envRT = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
          scene.environment = envRT.texture;
          pmremGenerator.dispose();

          // Warm / purple cinematic lighting rig
          const hemi = new THREE.HemisphereLight(0xd9beff, 0x2a0f4f, 1.35);
          scene.add(hemi);

          const keyLight = new THREE.DirectionalLight(0xffffff, 2.35);
          keyLight.position.set(4.5, 5.2, 8.5);
          scene.add(keyLight);

          const rimLeft = new THREE.PointLight(0xa76bff, 24, 24, 1.5);
          rimLeft.position.set(-5.8, 1.8, 4.2);
          scene.add(rimLeft);

          const rimRight = new THREE.PointLight(0xd34cff, 26, 24, 1.5);
          rimRight.position.set(5.8, -1.2, 4.6);
          scene.add(rimRight);

          // Moving sweep light passing across the 3D chrome bevels
          const sweepLight = new THREE.PointLight(0xffffff, 38, 16, 1.4);
          sweepLight.position.set(-7.2, 0.6, 3.6);
          scene.add(sweepLight);

          if (!isSoftwareGl) {
            RectAreaLightUniformsLib.init();
            const softbox = new THREE.RectAreaLight(0xe4c7ff, 2.4, 12, 3.2);
            softbox.position.set(0, 3.8, 5.5);
            softbox.lookAt(0, 0, 0);
            scene.add(softbox);
          }

          // Build brushed-chrome PBR maps from real Oswald 700 font
          const maxAniso = renderer.capabilities.getMaxAnisotropy();
          const logoMaps = createMetallicLogoMaps(fontFamily, maxAniso);
          const smokeTex = createSmokeSpriteTex();
          const flareTex = createAnamorphicFlareTex();
          const sparkTex = createEmberSparkTex();

          // Main 3D Metallic Logo Group (18 stacked extrusion depth slices)
          const logoGroup = new THREE.Group();
          scene.add(logoGroup);

          const PLATE_W = 10.6;
          const PLATE_H = 5.3;
          const plateGeo = new THREE.PlaneGeometry(PLATE_W, PLATE_H, 1, 1);

          const sideMat = new THREE.MeshStandardMaterial({
            color: 0x623199,
            alphaMap: logoMaps.alpha,
            alphaTest: 0.48,
            metalness: 0.92,
            roughness: 0.34,
            envMapIntensity: 1.15,
            transparent: true,
            opacity: 1,
          });

          const LAYERS = 18;
          const DEPTH = 0.42;
          for (let i = 0; i < LAYERS; i++) {
            const z = -DEPTH + (i / (LAYERS - 1)) * (DEPTH - 0.02);
            const slice = new THREE.Mesh(plateGeo, sideMat);
            slice.position.z = z;
            logoGroup.add(slice);
          }

          // Normal-mapped liquid-chrome front face
          const frontMat = new THREE.MeshPhysicalMaterial({
            map: logoMaps.albedo,
            alphaMap: logoMaps.alpha,
            alphaTest: 0.42,
            normalMap: logoMaps.normal,
            normalScale: new THREE.Vector2(1.45, 1.45),
            roughnessMap: logoMaps.roughness,
            roughness: 0.22,
            metalness: 0.96,
            clearcoat: 0.88,
            clearcoatRoughness: 0.14,
            envMapIntensity: 1.55,
            transparent: true,
            opacity: 1,
          });
          const frontMesh = new THREE.Mesh(plateGeo, frontMat);
          frontMesh.position.z = 0.015;
          logoGroup.add(frontMesh);

          // Luminous electric purple / magenta rim glow halo
          const rimMat = new THREE.MeshBasicMaterial({
            map: logoMaps.edgeGlow,
            transparent: true,
            opacity: 0.0,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
          });
          const rimMesh = new THREE.Mesh(plateGeo, rimMat);
          rimMesh.position.z = -0.02;
          logoGroup.add(rimMesh);

          // Anamorphic lens flare gliding horizontally
          const flareMat = new THREE.SpriteMaterial({
            map: flareTex,
            transparent: true,
            opacity: 0,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
          });
          const flareSprite = new THREE.Sprite(flareMat);
          flareSprite.position.set(-4.5, 0.2, 0.8);
          flareSprite.scale.set(9.5, 1.85, 1);
          scene.add(flareSprite);

          // Rich atmospheric purple smoke plumes behind the logo
          const smokeList: {
            sprite: THREE.Sprite;
            mat: THREE.SpriteMaterial;
            bx: number;
            by: number;
            speed: number;
            phase: number;
          }[] = [];
          const smokeCoords = [
            [-4.6, 1.4, -4.5, 11.5],
            [4.8, -1.0, -5.0, 12.0],
            [0.0, 0.4, -6.2, 14.5],
            [-2.2, -2.1, -3.8, 9.8],
            [2.6, 2.2, -4.8, 10.6],
          ];
          smokeCoords.forEach(([sx, sy, sz, sc], idx) => {
            const smat = new THREE.SpriteMaterial({
              map: smokeTex,
              color: idx % 2 === 0 ? 0xa76bff : 0xd34cff,
              transparent: true,
              opacity: 0.52,
              blending: THREE.AdditiveBlending,
              depthWrite: false,
            });
            const sp = new THREE.Sprite(smat);
            sp.position.set(sx, sy, sz);
            sp.scale.set(sc, sc * 0.68, 1);
            scene.add(sp);
            smokeList.push({
              sprite: sp,
              mat: smat,
              bx: sx,
              by: sy,
              speed: 0.28 + idx * 0.06,
              phase: idx * 1.4,
            });
          });

          // Subtle instanced metallic shards converging cleanly in first 1.2s
          const SHARD_COUNT = 34;
          const shardGeo = new THREE.TetrahedronGeometry(0.11, 0);
          const shardMat = new THREE.MeshStandardMaterial({
            color: 0xdcc5ff,
            metalness: 0.94,
            roughness: 0.18,
            transparent: true,
            opacity: 0.9,
          });
          const shards = new THREE.InstancedMesh(shardGeo, shardMat, SHARD_COUNT);
          shards.frustumCulled = false;
          scene.add(shards);

          const shardData = Array.from({ length: SHARD_COUNT }, (_, i) => {
            const angle = (i / SHARD_COUNT) * Math.PI * 2 + Math.random() * 0.5;
            const dist = 4.5 + Math.random() * 4.5;
            return {
              sx: Math.cos(angle) * dist,
              sy: Math.sin(angle) * dist * 0.55,
              sz: 1.5 + Math.random() * 3.5,
              tx: (Math.random() - 0.5) * 7.8,
              ty: (Math.random() - 0.5) * 2.2,
              tz: (Math.random() - 0.5) * 0.9,
              rx: Math.random() * Math.PI * 2,
              ry: Math.random() * Math.PI * 2,
              sc: 0.55 + Math.random() * 0.95,
            };
          });

          // Gentle rising purple & magenta ember particles
          const EMBER_COUNT = 78;
          const emberGeo = new THREE.BufferGeometry();
          const emberPos = new Float32Array(EMBER_COUNT * 3);
          const emberVel = Array.from({ length: EMBER_COUNT }, (_, i) => {
            emberPos[i * 3] = (Math.random() - 0.5) * 15;
            emberPos[i * 3 + 1] = (Math.random() - 0.5) * 7.4;
            emberPos[i * 3 + 2] = (Math.random() - 0.5) * 5.2 - 0.8;
            return {
              vx: (Math.random() - 0.5) * 0.35,
              vy: 0.32 + Math.random() * 0.52,
              vz: (Math.random() - 0.5) * 0.14,
            };
          });
          emberGeo.setAttribute('position', new THREE.BufferAttribute(emberPos, 3));
          const emberMat = new THREE.PointsMaterial({
            map: sparkTex,
            size: 0.22,
            transparent: true,
            opacity: 0.78,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
            color: 0xe6b8ff,
          });
          const embers = new THREE.Points(emberGeo, emberMat);
          scene.add(embers);

          if (!isSoftwareGl) {
            renderer.compile(scene, camera);
          }

          const onResize = () => {
            const w = container.clientWidth || window.innerWidth;
            const h = container.clientHeight || window.innerHeight;
            camera.aspect = w / h;
            const isNarrow = w < 640;
            camera.position.z = isNarrow ? 18.2 : w < 960 ? 15.2 : 12.6;
            camera.updateProjectionMatrix();
            renderer.setSize(w, h);
          };
          onResize();
          window.addEventListener('resize', onResize);

          function afterDraw(cb: () => void) {
            const gl = renderer.getContext() as WebGL2RenderingContext;
            if (!gl || typeof gl.fenceSync !== 'function') {
              frameId = window.setTimeout(cb, 80);
              return;
            }
            const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
            gl.flush();
            const poll = () => {
              if (disposed) {
                if (sync) gl.deleteSync(sync);
                return;
              }
              const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
              if (state === gl.UNSIGNALED) {
                frameId = window.setTimeout(poll, 5);
              } else {
                if (sync) gl.deleteSync(sync);
                frameId = window.setTimeout(cb, 80);
              }
            };
            frameId = window.setTimeout(poll, 5);
          }

          const totalSec = INTRO_DURATION_MS / 1000;
          const startTime = performance.now();
          let lastTime = startTime;

          function tick() {
            if (disposed) return;

            const now = performance.now();
            const dt = Math.min((now - lastTime) / 1000, 0.05);
            lastTime = now;
            const elapsed = (now - startTime) / 1000;
            const progress = clamp01(elapsed / totalSec);

            if (progressBarRef.current) {
              progressBarRef.current.style.transform = `scaleX(${progress})`;
            }

            // Smooth single reveal: approach + gentle settle
            const enter = easeOutCubic(clamp01(elapsed / 1.35));
            const settleTilt = (1 - enter) * 0.24;
            const gentleHover = Math.sin(elapsed * 0.9) * 0.032;
            const pushIn = easeInOutCubic(clamp01((elapsed - 1.2) / 3.8)) * 0.9;

            logoGroup.position.z = -1.6 + enter * 1.6 + pushIn * 0.45;
            logoGroup.rotation.x = settleTilt + Math.sin(elapsed * 0.65) * 0.025;
            logoGroup.rotation.y = (1 - enter) * -0.32 + gentleHover;

            frontMat.opacity = clamp01(elapsed / 0.65);
            sideMat.opacity = clamp01(elapsed / 0.65);

            // Single luminous purple rim glow fade-in
            const rimBuild = easeOutCubic(clamp01((elapsed - 0.55) / 1.2));
            const rimBreath = 0.72 + Math.sin(elapsed * 2.8) * 0.18;
            rimMat.opacity = rimBuild * rimBreath * 0.85;

            // Single left-to-right metallic specular light sweep
            const sweepT = easeInOutCubic(clamp01((elapsed - 0.9) / 2.2));
            sweepLight.position.x = -7.8 + sweepT * 15.6;
            sweepLight.intensity = 42 * Math.sin(sweepT * Math.PI);

            // Soft anamorphic flare gliding with the light sweep
            const flareVis = Math.sin(
              clamp01((elapsed - 1.15) / 2.45) * Math.PI
            );
            flareSprite.position.x = -5.2 + sweepT * 10.4;
            flareMat.opacity = flareVis * 0.68;

            // Shards assemble and drift past gracefully
            const shardPhase = clamp01(elapsed / 1.9);
            const shardFade = 1 - easeInOutCubic(clamp01((elapsed - 1.7) / 1.2));
            shardMat.opacity = shardFade * 0.85;
            shards.visible = shardFade > 0.01;
            if (shards.visible) {
              for (let i = 0; i < SHARD_COUNT; i++) {
                const sd = shardData[i];
                const k = easeOutCubic(shardPhase);
                _dummy.position.set(
                  sd.sx + (sd.tx - sd.sx) * k,
                  sd.sy + (sd.ty - sd.sy) * k,
                  sd.sz + (sd.tz - sd.sz) * k
                );
                _dummy.rotation.set(sd.rx + elapsed * 1.4, sd.ry + elapsed * 1.1, 0);
                _dummy.scale.setScalar(sd.sc * (1 - k * 0.35));
                _dummy.updateMatrix();
                shards.setMatrixAt(i, _dummy.matrix);
              }
              shards.instanceMatrix.needsUpdate = true;
            }

            // Drifting ambient purple smoke clouds
            for (const s of smokeList) {
              s.sprite.position.x =
                s.bx + Math.sin(elapsed * s.speed + s.phase) * 0.75;
              s.sprite.position.y =
                s.by + Math.cos(elapsed * s.speed * 0.8 + s.phase) * 0.35;
            }

            // Gentle rising embers
            const posAttr = emberGeo.attributes.position as THREE.BufferAttribute;
            for (let i = 0; i < EMBER_COUNT; i++) {
              _vec3.fromBufferAttribute(posAttr, i);
              const v = emberVel[i];
              _vec3.x += v.vx * dt;
              _vec3.y += v.vy * dt;
              _vec3.z += v.vz * dt;
              if (_vec3.y > 3.8) _vec3.y = -3.6;
              if (_vec3.x > 8) _vec3.x = -8;
              if (_vec3.x < -8) _vec3.x = 8;
              posAttr.setXYZ(i, _vec3.x, _vec3.y, _vec3.z);
            }
            posAttr.needsUpdate = true;

            // Subtle trainer credit appears smoothly in final hold
            if (creditRef.current) {
              const a = easeOutCubic(clamp01((elapsed - 2.65) / 0.85));
              creditRef.current.style.opacity = String(a);
              creditRef.current.style.transform = `translate3d(0, ${
                (1 - a) * 8
              }px, 0)`;
            }

            renderer.render(scene, camera);

            if (elapsed >= totalSec) {
              triggerExit();
              return;
            }

            if (isSoftwareGl) afterDraw(tick);
            else frameId = window.requestAnimationFrame(tick);
          }

          tick();

          cleanupScene = () => {
            window.removeEventListener('resize', onResize);
            window.cancelAnimationFrame(frameId);
            window.clearTimeout(frameId);
            plateGeo.dispose();
            shardGeo.dispose();
            emberGeo.dispose();
            frontMat.dispose();
            sideMat.dispose();
            rimMat.dispose();
            shardMat.dispose();
            emberMat.dispose();
            flareMat.dispose();
            smokeList.forEach((s) => s.mat.dispose());
            logoMaps.dispose();
            smokeTex.dispose();
            flareTex.dispose();
            sparkTex.dispose();
            envRT.dispose();
            renderer.dispose();
            if (renderer.domElement.parentNode === container) {
              container.removeChild(renderer.domElement);
            }
          };
        } catch {
          triggerExit();
        }
      })
      .catch(() => {
        if (!disposed) triggerExit();
      });

    return () => {
      disposed = true;
      document.body.style.overflow = '';
      window.clearTimeout(safetyTimer);
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      cleanupScene?.();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="STEP-N-RISE STUDIO opening logo"
      className={`fixed inset-0 z-[100] overflow-hidden bg-[#130726] transition-opacity duration-600 ease-out ${
        exiting ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      {/* Dedicated empty WebGL canvas mount container */}
      <div ref={mountRef} className="absolute inset-0 h-full w-full" />
      {/* Subtle instructor credit appearing in final hold */}
      <p
        ref={creditRef}
        className="pointer-events-none absolute inset-x-0 bottom-[16%] z-10 text-center text-[11px] font-semibold uppercase tracking-[0.34em] text-[#E6D4FF]/85"
        style={{ opacity: 0 }}
      >
        {ACADEMY_CONFIG.instructorName}
      </p>

      {/* Solid translucent Skip button (no backdrop-filter over WebGL) */}
      <button
        type="button"
        onClick={triggerExit}
        className="absolute right-6 top-6 z-20 cursor-pointer rounded-md border border-[#A76BFF]/55 bg-[#24103D]/90 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F0E3FF] transition-colors hover:border-[#D34CFF] hover:text-white sm:right-8"
      >
        Skip
      </button>

      {/* Crisp 5-second progress hairline */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[2px] bg-white/10">
        <div
          ref={progressBarRef}
          className="h-full w-full origin-left bg-gradient-to-r from-[#522080] via-[#A76BFF] to-[#D34CFF]"
          style={{ transform: 'scaleX(0)' }}
        />
      </div>
    </div>
  );
}
