import { memo } from 'react';
import { ArrowRight } from 'lucide-react';
import { ACADEMY_CONFIG } from '../data/academyData';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface JoinPromoSectionProps {
  onBookTrial: () => void;
  onContactClick: () => void;
}

export const JoinPromoSection = memo(function JoinPromoSection({
  onBookTrial,
  onContactClick,
}: JoinPromoSectionProps) {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();

  return (
    <section className="bg-section-join section-contain relative z-10 overflow-hidden py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8 lg:px-10">
        <div
          ref={ref}
          className={`reveal studio-card overflow-hidden rounded-2xl p-5 sm:p-8 lg:p-12 ${
            isVisible ? 'is-visible' : ''
          }`}
        >
          <div className="grid grid-cols-1 items-center gap-6 sm:gap-8 md:grid-cols-12 lg:gap-12">
            {/* Large Dance Photograph */}
            <div className="min-w-0 md:col-span-6">
              <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#A76BFF]/35 bg-[#1D0C36] shadow-[0_18px_50px_rgba(82,32,128,0.45)]">
                <img
                  src={ACADEMY_CONFIG.joinPromo.image}
                  alt={ACADEMY_CONFIG.joinPromo.imageAlt}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-[50%_18%] transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#24103D]/60 via-transparent to-[#D34CFF]/18" />
              </div>
            </div>

            {/* Promotional Copy & Actions */}
            <div className="min-w-0 md:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C18AFF]">
                Join Our Academy
              </p>
              <h2 className="mt-2.5 text-balance font-display text-[clamp(2rem,4.3vw,3.6rem)] font-bold uppercase leading-[0.98] tracking-[0.025em] text-white">
                {ACADEMY_CONFIG.joinPromo.heading}
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-[#B8B2C5] sm:text-base lg:text-lg">
                {ACADEMY_CONFIG.joinPromo.subtitle}
              </p>

              <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center md:flex-col md:items-stretch lg:flex-row lg:items-center lg:gap-3.5">
                <button
                  type="button"
                  onClick={onBookTrial}
                  className="btn-primary-purple group inline-flex min-h-[46px] shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg px-6 py-3 text-sm font-semibold tracking-[0.05em] text-white sm:px-7 sm:py-3.5"
                >
                  BOOK A TRIAL CLASS
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </button>

                <button
                  type="button"
                  onClick={onContactClick}
                  className="btn-secondary-purple inline-flex min-h-[46px] shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-lg px-6 py-3 text-sm font-semibold tracking-[0.05em] sm:px-7 sm:py-3.5"
                >
                  CONTACT US
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});
