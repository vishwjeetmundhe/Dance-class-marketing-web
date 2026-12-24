import { useEffect, useRef, useState } from 'react';

interface AmbientBackdropProps {
  active?: boolean;
}

/**
 * Visible drifting lavender, violet, and magenta studio light orbs
 * and soft bokeh glow spots floating subtly over the purple gradients.
 *
 * Performance architecture:
 * - Zero CSS Gaussian blur() filters (uses wide multi-stop radial gradients for identical softness)
 * - Zero full-screen mix-blend-mode framebuffer readbacks
 * - Pauses floating CSS animations while the intro overlay is active or tab is hidden
 * - Single RAF-throttled passive scroll listener translating only two GPU compositor layers
 */
export function AmbientBackdrop({ active = true }: AmbientBackdropProps) {
  const glowLayerRef = useRef<HTMLDivElement | null>(null);
  const particlesRef = useRef<HTMLDivElement | null>(null);
  const [tabHidden, setTabHidden] = useState(false);

  useEffect(() => {
    const onVisibility = () => setTabHidden(document.hidden);
    onVisibility();
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  useEffect(() => {
    if (!active) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let rafId = 0;
    let lastY = -1;

    const applyParallax = () => {
      const y = window.scrollY;
      if (y !== lastY) {
        lastY = y;
        if (glowLayerRef.current) {
          glowLayerRef.current.style.transform = `translate3d(0, ${(y * -0.05).toFixed(1)}px, 0)`;
        }
        if (particlesRef.current) {
          particlesRef.current.style.transform = `translate3d(0, ${(y * -0.12).toFixed(1)}px, 0)`;
        }
      }
      rafId = 0;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(applyParallax);
      }
    };

    applyParallax();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [active]);

  const pauseClass = !active || tabHidden ? 'anim-paused' : '';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[15] overflow-hidden opacity-75"
    >
      {/* Wide feather-soft radial glows — zero Gaussian blur() shader cost */}
      <div
        ref={glowLayerRef}
        className={`absolute inset-0 ${active ? 'will-change-transform' : ''}`}
      >
        <div
          className="absolute -left-56 -top-24 h-[780px] w-[780px] rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(167,107,255,0.22) 0%, rgba(122,48,200,0.12) 28%, rgba(82,32,128,0.05) 52%, rgba(82,32,128,0) 72%)',
          }}
        />
        <div
          className="absolute -right-52 top-[16%] h-[760px] w-[760px] rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(211,76,255,0.18) 0%, rgba(130,38,180,0.1) 28%, rgba(82,32,128,0.04) 52%, rgba(82,32,128,0) 72%)',
          }}
        />
        <div
          className="absolute bottom-[-220px] left-[18%] h-[820px] w-[820px] rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(167,107,255,0.2) 0%, rgba(102,42,175,0.1) 30%, rgba(82,32,128,0.04) 54%, rgba(82,32,128,0) 74%)',
          }}
        />
      </div>

      {/* Luminous bokeh light dots rendered with pure radial gradients (zero blur/shadow passes) */}
      <div
        ref={particlesRef}
        className={`absolute inset-0 ${active ? 'will-change-transform' : ''}`}
      >
        <span
          className={`animate-float-subtle ${pauseClass} absolute left-[7%] top-[17%] h-12 w-12 rounded-full`}
          style={{
            background:
              'radial-gradient(circle, rgba(205,165,255,0.78) 0%, rgba(167,107,255,0.34) 28%, rgba(167,107,255,0) 68%)',
          }}
        />
        <span
          className={`animate-float-subtle ${pauseClass} absolute left-[51%] top-[11%] h-14 w-14 rounded-full`}
          style={{
            animationDelay: '1.8s',
            background:
              'radial-gradient(circle, rgba(235,140,255,0.72) 0%, rgba(211,76,255,0.3) 28%, rgba(211,76,255,0) 68%)',
          }}
        />
        <span
          className={`animate-float-subtle ${pauseClass} absolute right-[11%] top-[25%] h-10 w-10 rounded-full`}
          style={{
            animationDelay: '3.4s',
            background:
              'radial-gradient(circle, rgba(255,255,255,0.72) 0%, rgba(167,107,255,0.28) 30%, rgba(167,107,255,0) 68%)',
          }}
        />
        <span
          className={`animate-float-subtle ${pauseClass} absolute left-[23%] top-[61%] h-12 w-12 rounded-full`}
          style={{
            animationDelay: '1.2s',
            background:
              'radial-gradient(circle, rgba(226,122,255,0.62) 0%, rgba(211,76,255,0.26) 30%, rgba(211,76,255,0) 68%)',
          }}
        />
        <span
          className={`animate-float-subtle ${pauseClass} absolute right-[27%] top-[73%] h-14 w-14 rounded-full`}
          style={{
            animationDelay: '2.7s',
            background:
              'radial-gradient(circle, rgba(193,138,255,0.72) 0%, rgba(167,107,255,0.28) 30%, rgba(167,107,255,0) 68%)',
          }}
        />
      </div>
    </div>
  );
}
