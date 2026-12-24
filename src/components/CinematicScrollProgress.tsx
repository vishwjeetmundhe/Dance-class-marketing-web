import { useEffect, useRef } from 'react';

export function CinematicScrollProgress() {
  const barRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let rafId = 0;
    let maxScroll = Math.max(
      document.documentElement.scrollHeight - window.innerHeight,
      1
    );

    const measure = () => {
      maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    const update = () => {
      const progress = Math.max(0, Math.min(1, window.scrollY / maxScroll));
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${progress.toFixed(4)})`;
      }
      rafId = 0;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    const ro =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => measure())
        : null;
    ro?.observe(document.documentElement);

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', measure, { passive: true });
    return () => {
      ro?.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', measure);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[2px] bg-white/[0.06]"
    >
      <div
        ref={barRef}
        className="h-full w-full origin-left bg-gradient-to-r from-[#522080] via-[#A76BFF] to-[#D34CFF] shadow-[0_0_10px_rgba(211,76,255,0.55)] will-change-transform"
        style={{ transform: 'scaleX(0)' }}
      />
    </div>
  );
}
