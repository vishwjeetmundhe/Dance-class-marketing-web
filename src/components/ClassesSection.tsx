import { memo, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowLeft, ArrowRight, Check, X } from 'lucide-react';
import {
  DANCE_PROGRAMS,
  FITNESS_PROGRAMS,
  type ProgramItem,
} from '../data/academyData';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface ClassesSectionProps {
  onEnquireClass: (className: string) => void;
}

export const ClassesSection = memo(function ClassesSection({
  onEnquireClass,
}: ClassesSectionProps) {
  const danceHeaderReveal = useScrollReveal<HTMLDivElement>();
  const fitnessHeaderReveal = useScrollReveal<HTMLDivElement>();
  const [selectedProgram, setSelectedProgram] = useState<{
    item: ProgramItem;
    category: 'Dance' | 'Fitness';
  } | null>(null);

  useEffect(() => {
    if (!selectedProgram) return;
    const prevOverflow = document.body.style.overflow;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProgram(null);
    };
    document.body.style.overflow = 'hidden';
    document.documentElement.classList.add('lenis-stopped');
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.documentElement.classList.remove('lenis-stopped');
      window.removeEventListener('keydown', handleKey);
    };
  }, [selectedProgram]);

  return (
    <section
      id="classes"
      className="bg-section-classes section-contain relative z-10 overflow-hidden py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8 lg:px-10">
        {/* ---------------- DANCE (Hip-Hop Uncropped Feature + 6 Balanced 4:3 Cards) ---------------- */}
        <div
          ref={danceHeaderReveal.ref}
          className={`reveal flex flex-col justify-between gap-4 border-b border-white/10 pb-6 md:flex-row md:items-end ${
            danceHeaderReveal.isVisible ? 'is-visible' : ''
          }`}
        >
          <div className="max-w-2xl">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#C18AFF]">
              Dance Programs
            </p>
            <h2 className="text-balance font-display text-[clamp(2.3rem,4.6vw,3.6rem)] font-bold uppercase leading-[0.96] tracking-[0.025em] text-white">
              DANCE
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#C8BFDC]">
            From sharp street grooves to expressive Indian and Latin choreography—tap any style to explore focus areas or enquire.
          </p>
        </div>

        {/* Hip-Hop Featured Split Card (exact natural 4:3 framing — zero cropping) */}
        {DANCE_PROGRAMS[0] && (
          <FeaturedProgramCard
            item={DANCE_PROGRAMS[0]}
            category="Dance"
            aspectClass="aspect-[4/3]"
            imageSide="left"
            onOpen={() =>
              setSelectedProgram({
                item: DANCE_PROGRAMS[0],
                category: 'Dance',
              })
            }
          />
        )}

        {/* Remaining 6 Dance Styles: 1 col mobile, 2 cols tablet (2+2+2), 3 cols laptop/desktop (3+3) — zero orphans */}
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {DANCE_PROGRAMS.slice(1).map((item, idx) => (
            <PhotoPosterCard
              key={item.id}
              item={item}
              category="Dance"
              delayMs={idx * 45}
              onOpen={() =>
                setSelectedProgram({
                  item,
                  category: 'Dance',
                })
              }
            />
          ))}
        </div>

        {/* ---------------- FITNESS (Aerobics Feature + 8 Balanced Cards + Stretching Feature) ---------------- */}
        <div
          ref={fitnessHeaderReveal.ref}
          className={`reveal mt-16 flex flex-col justify-between gap-4 border-b border-white/10 pb-6 sm:mt-20 md:flex-row md:items-end lg:mt-24 ${
            fitnessHeaderReveal.isVisible ? 'is-visible' : ''
          }`}
        >
          <div className="max-w-2xl">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#D34CFF]">
              Body &amp; Mind
            </p>
            <h2 className="text-balance font-display text-[clamp(2.3rem,4.6vw,3.6rem)] font-bold uppercase leading-[0.96] tracking-[0.025em] text-white">
              FITNESS
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#C8BFDC]">
            High-energy cardio, functional strength, aerial flexibility, boxing, stretching, and calm meditation—every discipline backed by real coaching.
          </p>
        </div>

        {/* Aerobics Featured Split Card (exact natural 4:3 framing — full bodies, raised hands & sneakers visible) */}
        {FITNESS_PROGRAMS[0] && (
          <FeaturedProgramCard
            item={FITNESS_PROGRAMS[0]}
            category="Fitness"
            aspectClass="aspect-[4/3]"
            imageSide="left"
            onOpen={() =>
              setSelectedProgram({
                item: FITNESS_PROGRAMS[0],
                category: 'Fitness',
              })
            }
          />
        )}

        {/* Middle 8 Fitness Programs: 1 col mobile, 2 cols tablet (4x2), 4 cols desktop (2x4) — zero orphans */}
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-4">
          {FITNESS_PROGRAMS.slice(1, -1).map((item, idx) => (
            <PhotoPosterCard
              key={item.id}
              item={item}
              category="Fitness"
              delayMs={idx * 40}
              onOpen={() =>
                setSelectedProgram({
                  item,
                  category: 'Fitness',
                })
              }
            />
          ))}
        </div>

        {/* Stretching Featured Split Card (exact natural 16:9 framing — full arm arch, face, leg & mat visible) */}
        {FITNESS_PROGRAMS.length > 1 && (
          <FeaturedProgramCard
            item={FITNESS_PROGRAMS[FITNESS_PROGRAMS.length - 1]}
            category="Fitness"
            aspectClass="aspect-[16/9]"
            imageSide="right"
            className="mt-5"
            onOpen={() =>
              setSelectedProgram({
                item: FITNESS_PROGRAMS[FITNESS_PROGRAMS.length - 1],
                category: 'Fitness',
              })
            }
          />
        )}
      </div>

      {/* Rich Program Detail Modal — Portaled to document.body above the Navbar */}
      {selectedProgram &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="program-modal-title"
            data-lenis-prevent
            className="fixed inset-0 z-[110] flex items-center justify-center p-3 sm:p-6"
          >
            {/* Dark purple blurred backdrop (tap outside to close) */}
            <div
              className="fixed inset-0 bg-[#0d051a]/88 backdrop-blur-md"
              onClick={() => setSelectedProgram(null)}
            />

            {/* Dialog Shell: Always fits inside viewport with pinned X & Back bar */}
            <div className="relative z-10 flex max-h-[90dvh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-[#A76BFF]/50 bg-gradient-to-b from-[#2A124A] to-[#190A30] shadow-[0_28px_90px_rgba(0,0,0,0.75),0_0_50px_rgba(122,42,204,0.35)]">
              {/* Always-Visible Pinned Close (X) Button */}
              <button
                type="button"
                aria-label="Close program details"
                onClick={() => setSelectedProgram(null)}
                className="absolute right-3.5 top-3.5 z-30 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/30 bg-[#140728]/90 text-white shadow-[0_6px_20px_rgba(0,0,0,0.55)] md:backdrop-blur-md transition-[transform,border-color,background-color] duration-200 hover:scale-105 hover:border-[#D34CFF] hover:bg-[#963BFF]"
              >
                <X className="h-5 w-5" />
              </button>

              {/* Scrollable Content Region (Image + Description + Focus Areas) */}
              <div
                data-lenis-prevent
                className="min-h-0 flex-1 overflow-y-auto overscroll-contain"
              >
                <div className="relative h-56 w-full shrink-0 overflow-hidden sm:h-72">
                  <img
                    src={selectedProgram.item.image}
                    alt={selectedProgram.item.name}
                    referrerPolicy="no-referrer"
                    className={`h-full w-full object-cover ${selectedProgram.item.imagePosition}`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#261144] via-[#261144]/30 to-[#140728]/25" />

                  <div className="absolute inset-x-0 bottom-0 px-5 pb-4 sm:px-8 sm:pb-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D34CFF]">
                      {selectedProgram.category}
                    </p>
                    <h3
                      id="program-modal-title"
                      className="mt-0.5 font-display text-3xl font-bold uppercase tracking-wide text-white sm:text-4xl"
                    >
                      {selectedProgram.item.name}
                    </h3>
                  </div>
                </div>

                <div className="px-5 py-5 sm:px-8 sm:py-6">
                  <p className="text-sm leading-relaxed text-[#E1D9F2] sm:text-base">
                    {selectedProgram.item.description}
                  </p>

                  <div className="mt-5 grid grid-cols-1 gap-3 border-t border-white/10 pt-5 sm:grid-cols-2">
                    {selectedProgram.item.focusAreas.map((focus) => (
                      <div
                        key={focus}
                        className="flex items-center gap-2.5 text-sm text-white/95"
                      >
                        <Check className="h-4 w-4 shrink-0 text-[#D34CFF]" />
                        <span>{focus}</span>
                      </div>
                    ))}
                  </div>

                  <p className="mt-5 border-t border-white/10 pt-4 text-xs font-medium text-[#C8BFDC]">
                    {selectedProgram.item.levelNote}
                  </p>
                </div>
              </div>

              {/* Sticky Bottom Action Bar: Back Button + Enquire CTA */}
              <div className="flex shrink-0 items-center gap-3 border-t border-white/12 bg-[#16082c]/95 px-5 py-4 backdrop-blur-md sm:px-8">
                <button
                  type="button"
                  onClick={() => setSelectedProgram(null)}
                  className="btn-secondary-purple inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-lg px-4 py-3 text-sm font-semibold whitespace-nowrap"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back
                </button>

                <button
                  type="button"
                  onClick={() => {
                    const name = selectedProgram.item.name;
                    setSelectedProgram(null);
                    onEnquireClass(name);
                  }}
                  className="btn-primary-purple inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold text-white whitespace-nowrap"
                >
                  <span className="truncate">
                    Enquire About {selectedProgram.item.name}
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
});

interface FeaturedProgramCardProps {
  item: ProgramItem;
  category: 'Dance' | 'Fitness';
  aspectClass: string;
  imageSide: 'left' | 'right';
  className?: string;
  onOpen: () => void;
}

function FeaturedProgramCard({
  item,
  category,
  aspectClass,
  imageSide,
  className = 'mt-7 sm:mt-8',
  onOpen,
}: FeaturedProgramCardProps) {
  const { ref, isVisible } = useScrollReveal<HTMLButtonElement>({
    threshold: 0.08,
  });

  const isRight = imageSide === 'right';

  return (
    <button
      ref={ref}
      type="button"
      onClick={onOpen}
      className={`reveal group studio-card grid w-full min-w-0 cursor-pointer grid-cols-1 overflow-hidden rounded-2xl border border-[#A76BFF]/35 text-left shadow-[0_20px_54px_rgba(12,5,28,0.6),0_0_32px_rgba(82,32,128,0.24)] transition-[opacity,transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-[#D34CFF]/75 hover:shadow-[0_26px_64px_rgba(12,5,28,0.72),0_0_42px_rgba(167,107,255,0.4)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D34CFF] md:grid-cols-12 ${className} ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      {/* Full uncropped natural-aspect photograph */}
      <div
        className={`relative w-full min-w-0 overflow-hidden bg-[#120624] md:col-span-7 ${aspectClass} ${
          isRight ? 'md:order-2' : 'md:order-1'
        }`}
      >
        <img
          src={item.image}
          alt={`${item.name} — ${category} at STEP-N-RISE`}
          referrerPolicy="no-referrer"
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 bg-gradient-to-t from-[#190A30]/55 via-transparent to-transparent ${
            isRight
              ? 'md:bg-gradient-to-l md:from-transparent md:to-[#190A30]/35'
              : 'md:bg-gradient-to-r md:from-transparent md:to-[#190A30]/35'
          }`}
        />
      </div>

      {/* Editorial copy panel */}
      <div
        className={`flex min-w-0 flex-col justify-center p-5 sm:p-7 lg:p-9 md:col-span-5 ${
          isRight ? 'md:order-1' : 'md:order-2'
        }`}
      >
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D34CFF]">
          {category} · Featured Program
        </p>
        <h3 className="mt-1.5 font-display text-3xl font-bold uppercase leading-[0.98] tracking-[0.025em] text-white sm:text-4xl">
          {item.name}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-[#DFD7F0]/90 sm:text-[15px]">
          {item.description}
        </p>

        <ul className="mt-5 grid grid-cols-1 gap-2 border-t border-white/10 pt-4 text-xs text-[#E8E0F7] sm:grid-cols-2 sm:text-[13px] md:grid-cols-1 lg:grid-cols-2">
          {item.focusAreas.map((focus) => (
            <li key={focus} className="flex items-center gap-2 min-w-0">
              <Check className="h-3.5 w-3.5 shrink-0 text-[#D34CFF]" />
              <span className="truncate">{focus}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#E2C8FF] sm:text-sm">
          <span>View {item.name} Details</span>
          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/25 bg-[#1B0C34]/75 text-white transition-[transform,border-color,background-color] duration-250 group-hover:translate-x-1 group-hover:border-[#D34CFF] group-hover:bg-[#A76BFF]">
            <ArrowRight className="h-4 w-4" />
          </span>
        </div>
      </div>
    </button>
  );
}

interface PhotoPosterCardProps {
  item: ProgramItem;
  category: 'Dance' | 'Fitness';
  delayMs: number;
  onOpen: () => void;
}

function PhotoPosterCard({
  item,
  category,
  delayMs,
  onOpen,
}: PhotoPosterCardProps) {
  const { ref, isVisible } = useScrollReveal<HTMLButtonElement>({
    threshold: 0.06,
  });

  return (
    <button
      ref={ref}
      type="button"
      onClick={onOpen}
      style={{ transitionDelay: isVisible ? '0ms' : `${delayMs}ms` }}
      className={`reveal group relative block aspect-[4/3] w-full min-w-0 overflow-hidden rounded-2xl border border-[#A76BFF]/30 bg-[#1B0C34] text-left shadow-[0_18px_48px_rgba(12,5,28,0.55),0_0_28px_rgba(82,32,128,0.22)] transition-[opacity,transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-[#D34CFF]/75 hover:shadow-[0_24px_56px_rgba(12,5,28,0.68),0_0_38px_rgba(167,107,255,0.38)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D34CFF] ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      {/* Full-bleed related realistic studio photograph in exact 4:3 frame */}
      <img
        src={item.image}
        alt={`${item.name} — ${category} at STEP-N-RISE`}
        referrerPolicy="no-referrer"
        loading="lazy"
        decoding="async"
        className={`absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07] ${item.imagePosition}`}
      />

      {/* Cinematic dark-purple readability gradient overlay */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#120624]/95 via-[#1C0B36]/42 to-[#16082B]/14 transition-opacity duration-300 group-hover:via-[#24103D]/32" />

      {/* Subtle violet top-right lighting sheen */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#A76BFF]/14 via-transparent to-transparent opacity-70" />

      {/* Title & 1-line subtitle directly over the related photograph */}
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2.5 p-4 sm:gap-3 sm:p-5">
        <div className="min-w-0 flex-1">
          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D34CFF]">
            {category}
          </p>
          <h3 className="mt-0.5 truncate font-display text-xl font-bold uppercase leading-[1.02] tracking-[0.025em] text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)] sm:text-2xl xl:text-[1.5rem]">
            {item.name}
          </h3>
          <p className="mt-1 line-clamp-1 text-xs text-[#DFD7F0]/90 sm:text-[13px]">
            {item.note}
          </p>
        </div>

        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/25 bg-[#1B0C34]/65 text-white transition-[transform,border-color,background-color] duration-250 group-hover:border-[#D34CFF] group-hover:bg-[#A76BFF] group-hover:translate-x-0.5">
          <ArrowRight className="h-4 w-4" />
        </span>
      </div>
    </button>
  );
}
