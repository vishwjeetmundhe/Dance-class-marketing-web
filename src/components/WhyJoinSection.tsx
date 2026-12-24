import {
  ArrowRight,
  Dumbbell,
  Flame,
  Heart,
  Music,
} from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface WhyJoinSectionProps {
  onJoinClick: () => void;
}

const BENEFITS = [
  {
    id: 'dance-fitness',
    title: 'Dance & Fitness Together',
    description:
      'Enjoy Zumba, Bollywood Dance, Aerobics, Tabata, Piloxing and Cardio.',
    image: './src/assets/images/why_dance_fitness_1797862348458.jpg',
    imagePosition: 'object-[50%_24%]',
  },
  {
    id: 'reduce-stress',
    title: 'Reduce Stress',
    description: 'Refresh your mind with music and movement.',
    image: './src/assets/images/why_reduce_stress_1797862348196.jpg',
    imagePosition: 'object-[50%_22%]',
  },
  {
    id: 'positive-environment',
    title: 'Positive Environment',
    description: 'Stay motivated and enjoy exercising together.',
    image: './src/assets/images/why_positive_env_1797862348776.jpg',
    imagePosition: 'object-[50%_25%]',
  },
  {
    id: 'professional-guidance',
    title: 'Professional Guidance',
    description: 'Get proper workout guidance and diet support.',
    image: './src/assets/images/why_pro_guidance_1797862349166.jpg',
    imagePosition: 'object-[50%_18%]',
  },
];

const PILLARS = [
  { label: 'Dance with Joy', icon: Music },
  { label: 'Burn with Fun', icon: Flame },
  { label: 'Stay Strong', icon: Dumbbell },
];

export function WhyJoinSection({ onJoinClick }: WhyJoinSectionProps) {
  const headerReveal = useScrollReveal<HTMLDivElement>();
  const gridReveal = useScrollReveal<HTMLDivElement>();
  const promiseReveal = useScrollReveal<HTMLDivElement>();

  return (
    <section
      id="why-join"
      className="bg-section-gallery section-contain relative z-10 overflow-hidden py-20 sm:py-24"
    >
      {/* Clean ambient violet & magenta radial illumination behind the section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 68% 48% at 22% 20%, rgba(167,107,255,0.22) 0%, transparent 70%), radial-gradient(ellipse 60% 45% at 82% 76%, rgba(211,76,255,0.18) 0%, transparent 72%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 md:px-8 lg:px-10">
        {/* Section Header */}
        <div
          ref={headerReveal.ref}
          className={`reveal max-w-3xl ${
            headerReveal.isVisible ? 'is-visible' : ''
          }`}
        >
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#D7B6FF]">
            Step-N-Rise – Dance Fitness Drama
          </p>
          <h2 className="text-balance font-display text-[clamp(2.2rem,4.6vw,3.6rem)] font-bold uppercase leading-[0.98] tracking-[0.025em] text-white">
            Why should we join{' '}
            <span className="whitespace-nowrap bg-gradient-to-r from-[#D34CFF] via-[#C18AFF] to-[#963BFF] bg-clip-text text-transparent">
              Step-N-Rise?
            </span>
          </h2>
        </div>

        {/* 4 Clean Unobstructed Photographic Benefit Cards (1 col mobile, 2x2 tablet portrait & landscape, 4-across desktop) */}
        <div
          ref={gridReveal.ref}
          className={`reveal mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-5 xl:grid-cols-4 ${
            gridReveal.isVisible ? 'is-visible' : ''
          }`}
        >
          {BENEFITS.map((item) => (
            <div
              key={item.id}
              className="group relative flex min-h-[280px] min-w-0 flex-col justify-end overflow-hidden rounded-2xl border border-[#A76BFF]/35 bg-[#190A30] p-5 shadow-[0_20px_50px_rgba(10,4,22,0.58)] transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1.5 hover:border-[#D34CFF]/75 hover:shadow-[0_24px_60px_rgba(122,42,204,0.42)] sm:min-h-[300px] sm:p-6 lg:min-h-[320px] xl:min-h-[340px] xl:p-7"
            >
              {/* Dedicated unique studio photography background */}
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className={`absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.08] ${item.imagePosition}`}
              />

              {/* Smooth bottom-weighted dark-purple scrim keeping upper photo crisp and unobstructed */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#110522]/96 via-[#1C0936]/55 to-transparent transition-opacity duration-300 group-hover:opacity-92"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#A76BFF]/14 via-transparent to-[#D34CFF]/10"
              />

              {/* Bottom Title, Description & Accent */}
              <div className="relative z-10">
                <h3 className="font-display text-2xl font-bold uppercase leading-[1.08] tracking-[0.03em] text-white drop-shadow-[0_2px_10px_rgba(10,4,22,0.75)]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-[1.65] text-[#ECE4F8]/95 drop-shadow-[0_1px_6px_rgba(10,4,22,0.7)]">
                  {item.description}
                </p>
                <div className="mt-5 h-[2px] w-20 origin-left scale-x-[0.6] rounded-full bg-gradient-to-r from-[#D34CFF] to-[#A76BFF] transition-transform duration-300 group-hover:scale-x-100" />
              </div>
            </div>
          ))}
        </div>

        {/* Our Step-N-Rise Promise — Dedicated Stage-Light Editorial Banner */}
        <div
          ref={promiseReveal.ref}
          className={`reveal relative mt-8 overflow-hidden rounded-3xl border border-[#A76BFF]/45 bg-[#1B0A33] px-5 py-10 text-center shadow-[0_28px_80px_rgba(16,7,31,0.75),0_0_65px_rgba(167,107,255,0.28)] sm:px-10 sm:py-12 lg:px-16 lg:py-14 ${
            promiseReveal.isVisible ? 'is-visible' : ''
          }`}
        >
          {/* Dedicated atmospheric purple spotlight stage backdrop */}
          <img
            src="./src/assets/images/why_promise_stage_1797862348365.jpg"
            alt=""
            loading="lazy"
            decoding="async"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-[0.42]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#2A1050]/78 via-[#190930]/72 to-[#3D166B]/78"
          />

          {/* Ambient radial glow orbs (zero CSS blur shader cost) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-36 top-1/2 h-[420px] w-[420px] -translate-y-1/2 rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(167,107,255,0.34) 0%, rgba(167,107,255,0.14) 36%, rgba(167,107,255,0) 70%)',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-36 top-1/2 h-[420px] w-[420px] -translate-y-1/2 rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(211,76,255,0.3) 0%, rgba(211,76,255,0.12) 36%, rgba(211,76,255,0) 70%)',
            }}
          />

          <div className="relative z-10 mx-auto max-w-4xl">
            <div className="inline-flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#E2C8FF]">
              <Heart className="h-4 w-4 fill-[#D34CFF]/85 text-[#D34CFF]" />
              <span>Our Step-N-Rise Promise</span>
            </div>

            <blockquote className="mt-5 text-balance font-display text-[clamp(1.75rem,3.6vw,2.9rem)] font-bold uppercase leading-[1.15] tracking-[0.02em] text-white drop-shadow-[0_4px_18px_rgba(12,5,24,0.72)]">
              &ldquo;Don&apos;t exercise because you have to. Exercise because
              you love yourself!&rdquo;
            </blockquote>

            <p className="mx-auto mt-5 max-w-2xl text-base font-medium text-[#EFE6FC] sm:text-lg">
              Join Step-N-Rise today and make fitness your lifestyle!
            </p>

            {/* Clean Three-Pillar Signature Strip */}
            <div className="mx-auto mt-8 flex max-w-3xl flex-wrap items-center justify-center gap-x-8 gap-y-4 border-y border-white/15 py-5">
              {PILLARS.map((pillar, idx) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.label}
                    className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.14em] text-white sm:text-[15px]"
                  >
                    {idx > 0 && (
                      <span
                        aria-hidden="true"
                        className="hidden h-4 w-px bg-[#C18AFF]/50 sm:block -ml-5 mr-2"
                      />
                    )}
                    <Icon className="h-4 w-4 text-[#D34CFF]" />
                    <span>{pillar.label}</span>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
              <button
                type="button"
                onClick={onJoinClick}
                className="btn-primary-purple group inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg px-8 py-3.5 text-sm font-semibold tracking-[0.08em] text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                JOIN STEP-N-RISE
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
              <span className="font-display text-center text-xs font-semibold uppercase tracking-[0.18em] text-[#D7B6FF] sm:text-sm sm:tracking-[0.22em]">
                Step-N-Rise – Dance Fitness Drama
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
