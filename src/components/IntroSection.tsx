import { memo } from 'react';
import { ACADEMY_CONFIG } from '../data/academyData';
import { useScrollReveal } from '../hooks/useScrollReveal';

export const IntroSection = memo(function IntroSection() {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();

  return (
    <section
      id="about"
      className="bg-section-about section-contain relative z-10 overflow-hidden py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8 lg:px-10">
        <div
          ref={ref}
          className={`reveal studio-card overflow-hidden rounded-2xl p-5 sm:p-8 lg:p-12 ${
            isVisible ? 'is-visible' : ''
          }`}
        >
          <div className="grid grid-cols-1 items-center gap-6 sm:gap-8 md:grid-cols-12 lg:gap-12">
            {/* Text Side */}
            <div className="min-w-0 md:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C18AFF]">
                Introduction
              </p>
              <h2 className="mt-2.5 text-balance font-display text-[clamp(2rem,4vw,3.4rem)] font-bold uppercase leading-[1.02] tracking-[0.025em] text-white">
                {ACADEMY_CONFIG.intro.heading}
              </h2>
              <p className="mt-4 text-sm leading-[1.75] text-white/90 sm:mt-5 sm:text-base lg:text-lg">
                {ACADEMY_CONFIG.intro.description}
              </p>
              <p className="mt-3.5 text-sm leading-[1.75] text-[#B8B2C5] sm:mt-4 lg:text-base">
                {ACADEMY_CONFIG.intro.details}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-white/10 pt-4 text-xs font-medium uppercase tracking-[0.14em] text-[#C18AFF] sm:mt-7 sm:pt-5">
                <span>Dance</span>
                <span aria-hidden="true">·</span>
                <span>Fitness</span>
                <span aria-hidden="true">·</span>
                <span>Fun</span>
                <span aria-hidden="true">·</span>
                <span>Confidence</span>
              </div>
            </div>

            {/* Photography Side */}
            <div className="min-w-0 md:col-span-6">
              <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#A76BFF]/35 bg-[#1D0C36] shadow-[0_18px_50px_rgba(82,32,128,0.4)]">
                <img
                  src={ACADEMY_CONFIG.intro.image}
                  alt={ACADEMY_CONFIG.intro.imageAlt}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-[50%_28%] transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#24103D]/60 via-transparent to-[#A76BFF]/20" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});
