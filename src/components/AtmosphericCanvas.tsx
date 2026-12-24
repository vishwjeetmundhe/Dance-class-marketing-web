import { useEffect, useRef } from 'react';

interface MistBlob {
  x: number;
  y: number;
  radius: number;
  vx: number;
  vy: number;
  phase: number;
  warm: boolean;
}

interface DustMote {
  x: number;
  y: number;
  r: number;
  vy: number;
  vx: number;
  alpha: number;
  depth: number;
  phase: number;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function AtmosphericCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    // Smooth mouse & scroll state for parallax & kinetic hue shift
    const pointer = { tx: 0, ty: 0, x: 0, y: 0 };
    const onPointerMove = (e: PointerEvent) => {
      pointer.tx = (e.clientX / Math.max(width, 1) - 0.5) * 2;
      pointer.ty = (e.clientY / Math.max(height, 1) - 0.5) * 2;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    let scrollProgress = 0;
    const updateScroll = () => {
      const max = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      scrollProgress = Math.max(0, Math.min(1, window.scrollY / max));
    };
    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });

    // Volumetric mist clouds
    const blobs: MistBlob[] = [
      { x: 0.22, y: 0.28, radius: 0.52, vx: 0.008, vy: 0.003, phase: 0.2, warm: true },
      { x: 0.78, y: 0.22, radius: 0.56, vx: -0.007, vy: 0.004, phase: 1.9, warm: false },
      { x: 0.52, y: 0.68, radius: 0.62, vx: 0.006, vy: -0.003, phase: 3.1, warm: true },
      { x: 0.14, y: 0.82, radius: 0.48, vx: 0.009, vy: -0.002, phase: 4.5, warm: false },
      { x: 0.86, y: 0.74, radius: 0.5, vx: -0.008, vy: -0.003, phase: 5.4, warm: true },
    ];

    // Subtle floating dust / light motes drifting upward
    const motes: DustMote[] = Array.from({ length: 58 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.6 + Math.random() * 1.45,
      vy: 0.007 + Math.random() * 0.016,
      vx: (Math.random() - 0.5) * 0.004,
      alpha: 0.12 + Math.random() * 0.34,
      depth: 0.4 + Math.random() * 0.8,
      phase: Math.random() * Math.PI * 2,
    }));

    let rafId = 0;
    let last = performance.now();
    const start = last;

    const renderFrame = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const t = (now - start) / 1000;

      // Damped pointer parallax
      pointer.x += (pointer.tx - pointer.x) * Math.min(1, dt * 3.5);
      pointer.y += (pointer.ty - pointer.y) * Math.min(1, dt * 3.5);

      // Kinetic hue shift: warm champagne (Hero/Studios) -> cool slate silver (Programs/Plans)
      const coolness = Math.sin(scrollProgress * Math.PI); // 0 -> 1 -> 0
      const warmR = Math.round(lerp(214, 156, coolness));
      const warmG = Math.round(lerp(194, 168, coolness));
      const warmB = Math.round(lerp(159, 186, coolness));

      const mistR = Math.round(lerp(36, 26, coolness));
      const mistG = Math.round(lerp(34, 32, coolness));
      const mistB = Math.round(lerp(42, 46, coolness));

      // Clear to deep obsidian base
      ctx.fillStyle = '#0A0B0D';
      ctx.fillRect(0, 0, width, height);

      // 1. Drifting Volumetric Mist Clouds
      for (const b of blobs) {
        const bx =
          ((b.x + Math.sin(t * b.vx * 18 + b.phase) * 0.09) % 1) * width +
          pointer.x * 22 * (b.warm ? 1 : -0.6);
        const by =
          b.y * height +
          Math.cos(t * b.vy * 20 + b.phase) * (height * 0.06) -
          scrollProgress * 65 +
          pointer.y * 14;
        const rad = Math.max(width, height) * b.radius;

        const g = ctx.createRadialGradient(bx, by, rad * 0.04, bx, by, rad);
        if (b.warm) {
          g.addColorStop(0, `rgba(${warmR}, ${warmG}, ${warmB}, 0.075)`);
          g.addColorStop(0.45, `rgba(${mistR + 12}, ${mistG + 8}, ${mistB + 4}, 0.14)`);
          g.addColorStop(1, 'rgba(10, 11, 13, 0)');
        } else {
          g.addColorStop(0, `rgba(${mistR + 18}, ${mistG + 22}, ${mistB + 30}, 0.16)`);
          g.addColorStop(0.55, 'rgba(17, 19, 23, 0.08)');
          g.addColorStop(1, 'rgba(10, 11, 13, 0)');
        }
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, width, height);
      }

      // 2. Dramatic Diagonal Breathing Spotlight Beams
      const beamBreath = 0.72 + Math.sin(t * 0.55) * 0.2 + scrollProgress * 0.28;
      const drawBeam = (
        topX: number,
        botX: number,
        topW: number,
        botW: number,
        opacity: number
      ) => {
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(topX - topW / 2, -20);
        ctx.lineTo(topX + topW / 2, -20);
        ctx.lineTo(botX + botW / 2, height * 1.05);
        ctx.lineTo(botX - botW / 2, height * 1.05);
        ctx.closePath();

        const bg = ctx.createLinearGradient(topX, 0, botX, height * 0.92);
        bg.addColorStop(
          0,
          `rgba(${warmR}, ${warmG}, ${warmB}, ${(opacity * 1.25).toFixed(4)})`
        );
        bg.addColorStop(
          0.42,
          `rgba(${warmR}, ${warmG}, ${warmB}, ${(opacity * 0.42).toFixed(4)})`
        );
        bg.addColorStop(1, `rgba(${warmR}, ${warmG}, ${warmB}, 0)`);
        ctx.fillStyle = bg;
        ctx.fill();
        ctx.restore();
      };

      drawBeam(
        width * 0.86 + pointer.x * 18,
        width * 0.54 + pointer.x * 32,
        width * 0.14,
        width * 0.46,
        0.09 * beamBreath
      );
      drawBeam(
        width * 0.16 - pointer.x * 14,
        width * 0.36 - pointer.x * 22,
        width * 0.1,
        width * 0.38,
        0.045 * (0.8 + Math.cos(t * 0.42) * 0.2)
      );

      // 3. Subtle Floating Dust / Light Motes with Mouse & Scroll Parallax
      for (const m of motes) {
        if (!prefersReduced) {
          m.y -= m.vy * dt;
          m.x += (m.vx + Math.sin(t * 0.7 + m.phase) * 0.0025) * dt;
          if (m.y < -0.02) {
            m.y = 1.03;
            m.x = Math.random();
          }
          if (m.x < -0.02) m.x = 1.02;
          if (m.x > 1.02) m.x = -0.02;
        }
        const px = m.x * width + pointer.x * 28 * m.depth;
        const py =
          ((m.y * height - scrollProgress * 90 * m.depth) % height + height) %
          height;
        const twinkle = 0.6 + 0.4 * Math.sin(t * 1.8 + m.phase);
        const a = m.alpha * twinkle;

        ctx.beginPath();
        ctx.arc(px, py, m.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${warmR}, ${warmG}, ${warmB}, ${a.toFixed(3)})`;
        ctx.fill();
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    rafId = window.requestAnimationFrame(renderFrame);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', updateScroll);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#0A0B0D]"
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
      {/* Subtle architectural vignette anchoring edges */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 84% 76% at 50% 42%, transparent 32%, rgba(10, 11, 13, 0.58) 100%)',
        }}
      />
    </div>
  );
}
