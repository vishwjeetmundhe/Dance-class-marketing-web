import { memo, useState } from 'react';
import { ACADEMY_CONFIG } from '../data/academyData';
import { useScrollReveal } from '../hooks/useScrollReveal';

export const InstructorSection = memo(function InstructorSection() {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();
  const [imgError, setImgError] = useState(false);

  const photoSrc = ACADEMY_CONFIG.instructor.image;

  return (
    <section
      id="instructor"
      className="bg-section-instructor section-contain relative z-10 overflow-hidden py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8 lg:px-10">
        <div
          ref={ref}
          className={`reveal studio-card overflow-hidden rounded-2xl p-5 sm:p-8 lg:p-12 ${
            isVisible ? 'is-visible' : ''
          }`}
        >
          <div className="grid grid-cols-1 items-center gap-7 sm:gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Official Instructor Photo / Poster Frame */}
            <div className="min-w-0 lg:col-span-6">
              <div className="group relative overflow-hidden rounded-xl border border-[#A76BFF]/40 bg-[#120624] shadow-[0_20px_60px_rgba(82,32,128,0.5)]">
                {!imgError ? (
                  <img
                    src={photoSrc}
                    alt={ACADEMY_CONFIG.instructor.imageAlt}
                    width={1440}
                    height={810}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="block h-auto max-h-[520px] w-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                  />
                ) : (
                  <div className="flex aspect-[3/2] w-full flex-col items-center justify-center bg-[#24103D] p-8 text-center">
                    <span className="font-display text-3xl font-bold text-white">
                      {ACADEMY_CONFIG.instructor.name}
                    </span>
                  </div>
                )}
              </div>

              <div className="mt-3 px-1">
                <p className="text-xs text-[#B8B2C5]">
                  {ACADEMY_CONFIG.instructor.name} · {ACADEMY_CONFIG.fullTitle}
                </p>
              </div>
            </div>

            {/* Instructor Details Area */}
            <div className="flex min-w-0 flex-col justify-center lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C18AFF]">
                Meet Your Instructor
              </p>
              <h2 className="mt-2 font-display text-[clamp(2.1rem,4.4vw,3.5rem)] font-bold uppercase leading-[1] tracking-[0.03em] text-white">
                {ACADEMY_CONFIG.instructor.name}
              </h2>
              <p className="mt-1.5 text-sm font-medium text-[#B8B2C5]">
                {ACADEMY_CONFIG.fullTitle} · {ACADEMY_CONFIG.instructor.role}
              </p>

              <div className="mt-5 grid grid-cols-1 gap-3.5 text-sm leading-[1.75] text-[#D4CCE5] md:grid-cols-2 md:gap-4 lg:mt-6 lg:grid-cols-1 lg:gap-4 sm:text-base">
                {ACADEMY_CONFIG.instructor.bio.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="rounded-xl border border-[#A76BFF]/25 bg-[#2A124A]/68 px-4 py-3.5 sm:px-5 sm:py-4"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-white/10 pt-5 text-xs font-medium text-white/90 sm:text-sm">
                {ACADEMY_CONFIG.instructor.highlights.map((item, idx) => (
                  <span key={item} className="inline-flex items-center gap-3">
                    {idx > 0 && (
                      <span className="text-[#963BFF]" aria-hidden="true">
                        ·
                      </span>
                    )}
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});
