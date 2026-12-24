import { useEffect, useRef } from 'react';

/**
 * Subtle desktop-only radial spotlight following the cursor with smooth damping
 * so glass surfaces catch soft atmospheric light.
 */
export function CinematicCursorLight() {
  const lightRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !window.matchMedia('(pointer: fine)').matches
    ) {
      return;
    }

    const pos = { tx: window.innerWidth * 0.5, ty: window.innerHeight * 0.4, x: 0, y: 0 };
    pos.x = pos.tx;
    pos.y = pos.ty;

    const onMove = (e: PointerEvent) => {
      pos.tx = e.clientX;
      pos.ty = e.clientY;
    };

    let rafId = 0;
    const tick = () => {
      pos.x += (pos.tx - pos.x) * 0.08;
      pos.y += (pos.ty - pos.y) * 0.08;
      if (lightRef.current) {
        lightRef.current.style.transform = `translate3d(${pos.x - 260}px, ${pos.y - 260}px, 0)`;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('pointermove', onMove);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[5] hidden overflow-hidden md:block"
    >
      <div
        ref={lightRef}
        className="h-[520px] w-[520px] rounded-full opacity-28 will-change-transform"
        style={{
          background:
            'radial-gradient(circle, rgba(167,107,255,0.22) 0%, rgba(92,118,175,0.08) 42%, transparent 72%)',
        }}
      />
    </div>
  );
}
