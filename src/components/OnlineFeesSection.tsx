import { memo, useEffect, useRef } from 'react';
import { ArrowRight, Check, Dumbbell, Music, Video } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface OnlineFeesSectionProps {
  onSelectPlan: (planName: string, feeLabel: string) => void;
}

interface PlanCardData {
  id: string;
  label: string;
  title: string;
  price: string;
  period: string;
  cta: string;
  featured?: boolean;
  icon: typeof Dumbbell;
  image: string;
  imagePosition: string;
  description: string;
  highlights: string[];
  accentGlow: string;
}

const ONLINE_PLANS: PlanCardData[] = [
  {
    id: 'online-fitness',
    label: 'Live Online Sessions',
    title: 'Online Fitness Class',
    price: '₹1,299',
    period: '/ month',
    cta: 'Join Online Fitness',
    icon: Dumbbell,
    image: './src/assets/images/fitness_cardio_1797855099644.jpg',
    imagePosition: 'object-[50%_22%]',
    description:
      'High-energy live fitness training from the comfort of home with full workout guidance.',
    highlights: [
      'Aerobics, Cardio, Tabata & Zumba',
      'Piloxing, Yoga & Aerial Yoga',
      'Boxing, Stretching & Meditation',
      'Live trainer guidance & motivation',
    ],
    accentGlow:
      'radial-gradient(ellipse 50% 50% at 50% 42%, rgba(167,107,255,0.34) 0%, rgba(82,32,128,0.14) 36%, rgba(82,32,128,0) 64%)',
  },
  {
    id: 'online-dance',
    label: 'Most Popular · Live Online',
    title: 'Online Dance Class',
    price: '₹1,499',
    period: '/ month',
    cta: 'Join Online Dance',
    featured: true,
    icon: Music,
    image: './src/assets/images/dance_tollywood_1797855098249.jpg',
    imagePosition: 'object-[50%_20%]',
    description:
      'Step-by-step live choreography across energetic, expressive, and cultural dance styles.',
    highlights: [
      'Hip-hop, Contemporary & Folk',
      'Salsa, Bollywood & Tollywood',
      'Feel Style expressive sessions',
      'Live feedback from Yogesh Adsule',
    ],
    accentGlow:
      'radial-gradient(ellipse 50% 50% at 50% 42%, rgba(211,76,255,0.38) 0%, rgba(167,107,255,0.16) 36%, rgba(82,32,128,0) 64%)',
  },
];

function TiltPlanCard({
  plan,
  onSelectPlan,
}: {
  plan: PlanCardData;
  onSelectPlan: (planName: string, feeLabel: string) => void;
}) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const sheenRef = useRef<HTMLDivElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef(0);
  const canTiltRef = useRef(false);
  const pointerRef = useRef({ x: 0.5, y: 0.3 });

  useEffect(() => {
    const mqPointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const mqMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => {
      canTiltRef.current = mqPointer.matches && !mqMotion.matches;
    };
    sync();
    mqPointer.addEventListener?.('change', sync);
    mqMotion.addEventListener?.('change', sync);
    return () => {
      mqPointer.removeEventListener?.('change', sync);
      mqMotion.removeEventListener?.('change', sync);
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!canTiltRef.current) return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    pointerRef.current.x = (e.clientX - rect.left) / rect.width;
    pointerRef.current.y = (e.clientY - rect.top) / rect.height;

    if (rafRef.current) return;
    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = 0;
      const { x: px, y: py } = pointerRef.current;
      const ry = (px - 0.5) * 14;
      const rx = (0.5 - py) * 12;
      if (cardRef.current) {
        cardRef.current.style.transition = 'transform 110ms ease-out';
        cardRef.current.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-6px)`;
      }
      if (sheenRef.current) {
        sheenRef.current.style.opacity = '1';
        sheenRef.current.style.background = `radial-gradient(420px circle at ${(px * 100).toFixed(1)}% ${(py * 100).toFixed(1)}%, rgba(235,205,255,0.22), transparent 55%)`;
      }
      if (glowRef.current) {
        glowRef.current.style.opacity = '0.95';
      }
    });
  };

  const handleMouseLeave = () => {
    if (rafRef.current) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
    if (cardRef.current) {
      cardRef.current.style.transition =
        'transform 520ms cubic-bezier(0.22, 1, 0.36, 1)';
      cardRef.current.style.transform = 'rotateX(0deg) rotateY(0deg) translateY(0px)';
    }
    if (sheenRef.current) {
      sheenRef.current.style.opacity = '0';
    }
    if (glowRef.current) {
      glowRef.current.style.opacity = plan.featured ? '0.72' : '0.52';
    }
  };

  const Icon = plan.icon;

  return (
    <div className="relative min-w-0" style={{ perspective: '1200px' }}>
      {/* Sculpted 3D base glow behind the card (wide radial gradient, zero CSS blur cost) */}
      <div
        ref={glowRef}
        aria-hidden="true"
        className={`pointer-events-none absolute -inset-12 rounded-[3rem] transition-opacity duration-500 ${
          plan.featured ? 'opacity-72' : 'opacity-52'
        }`}
        style={{ background: plan.accentGlow }}
      />

      {/* Interactive 3D Box Wrapper — zero React re-renders during mouse tilt */}
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative h-full"
        style={{
          transformStyle: 'preserve-3d',
          transform: 'rotateX(0deg) rotateY(0deg) translateY(0px)',
        }}
      >
        {/* Solid 3D bottom extrusion ledge for authentic box depth */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-3 -bottom-2.5 h-6 rounded-b-3xl ${
            plan.featured
              ? 'bg-gradient-to-r from-[#5D1F9E] via-[#B43CE0] to-[#5D1F9E] opacity-85'
              : 'bg-gradient-to-r from-[#34155C] via-[#6E32B3] to-[#34155C] opacity-80'
          }`}
          style={{ transform: 'translateZ(-18px)' }}
        />

        {/* Main Card Face */}
        <div
          className={`relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border p-6 sm:p-7 lg:p-9 ${
            plan.featured
              ? 'border-[#D34CFF]/65 bg-gradient-to-br from-[#2F1359]/95 via-[#1C0A34]/96 to-[#421873]/92 shadow-[0_30px_70px_rgba(10,4,22,0.75),inset_0_1px_0_rgba(255,255,255,0.22)]'
              : 'border-[#A76BFF]/45 bg-gradient-to-br from-[#261047]/95 via-[#19092F]/96 to-[#34155E]/92 shadow-[0_26px_64px_rgba(10,4,22,0.7),inset_0_1px_0_rgba(255,255,255,0.16)]'
          }`}
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Subtle field-matched background photography layer */}
          <img
            src={plan.image}
            alt=""
            loading="lazy"
            decoding="async"
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.18] ${plan.imagePosition}`}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#200C3C]/65 via-[#190930]/82 to-[#140726]/95"
          />

          {/* Dynamic mouse-tracking specular sheen */}
          <div
            ref={sheenRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300"
          />

          {/* Top Floating Content Layer (popped forward in 3D space) */}
          <div className="relative z-10" style={{ transform: 'translateZ(26px)' }}>
            <div className="flex flex-col items-start gap-3 lg:flex-row lg:items-center lg:justify-between">
              <div
                className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border shadow-[0_12px_30px_rgba(167,107,255,0.3)] sm:h-13 sm:w-13 ${
                  plan.featured
                    ? 'border-[#E19BFF]/60 bg-gradient-to-br from-[#7B28B8]/90 to-[#391463]/95 text-white'
                    : 'border-[#A76BFF]/50 bg-gradient-to-br from-[#4D1E80]/88 to-[#24103D]/95 text-[#EAD9FF]'
                }`}
              >
                <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
              </div>

              <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#D7B6FF] whitespace-nowrap sm:text-[11px] sm:tracking-[0.16em]">
                <Video className="h-3.5 w-3.5 shrink-0 text-[#D34CFF]" />
                {plan.label}
              </span>
            </div>

            <h3 className="mt-5 font-display text-[clamp(1.65rem,2.6vw,2.2rem)] font-bold uppercase tracking-[0.03em] text-white sm:mt-6">
              {plan.title}
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-[#CFC4E3]">
              {plan.description}
            </p>

            {/* Elevated 3D Price Display */}
            <div
              className={`mt-5 flex items-baseline gap-2.5 rounded-2xl border px-4 py-3.5 sm:mt-6 lg:px-5 lg:py-4 md:backdrop-blur-md ${
                plan.featured
                  ? 'border-[#D34CFF]/45 bg-[#3A166A]/78 shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]'
                  : 'border-[#A76BFF]/35 bg-[#2A114E]/78 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]'
              }`}
            >
              <span className="font-display text-[clamp(2.35rem,4.4vw,3.5rem)] font-bold leading-none tracking-[0.01em] text-white tabular-nums drop-shadow-[0_6px_18px_rgba(211,76,255,0.38)]">
                {plan.price}
              </span>
              <span className="text-sm font-medium uppercase tracking-[0.12em] text-[#D7B6FF]">
                {plan.period}
              </span>
            </div>

            {/* Included Highlights */}
            <ul className="mt-6 space-y-3">
              {plan.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm text-[#EAE2F7]"
                >
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#C18AFF]/45 bg-[#A76BFF]/20 text-[#E5C9FF]">
                    <Check className="h-3 w-3" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Bottom Floating Action Layer */}
          <div
            className="relative z-10 mt-8 pt-2"
            style={{ transform: 'translateZ(20px)' }}
          >
            <button
              type="button"
              onClick={() => onSelectPlan(plan.title, `${plan.price} / month`)}
              className={`group flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold uppercase tracking-[0.08em] text-white transition-[transform,filter,box-shadow] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                plan.featured
                  ? 'bg-gradient-to-r from-[#A438F5] via-[#C33DFF] to-[#8C2FE0] shadow-[0_12px_32px_rgba(195,61,255,0.42)] hover:brightness-110'
                  : 'btn-primary-purple shadow-[0_10px_26px_rgba(150,59,255,0.35)]'
              }`}
            >
              {plan.cta}
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export const OnlineFeesSection = memo(function OnlineFeesSection({
  onSelectPlan,
}: OnlineFeesSectionProps) {
  const headerReveal = useScrollReveal<HTMLDivElement>();
  const cardsReveal = useScrollReveal<HTMLDivElement>();

  return (
    <section
      id="online-fees"
      className="bg-section-schedule-wrap section-contain relative z-10 overflow-hidden py-20 sm:py-24"
    >
      {/* Atmospheric violet & magenta stage glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 62% 52% at 25% 48%, rgba(167,107,255,0.22) 0%, transparent 70%), radial-gradient(ellipse 58% 50% at 78% 52%, rgba(211,76,255,0.2) 0%, transparent 72%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 md:px-8 lg:px-10">
        {/* Section Header */}
        <div
          ref={headerReveal.ref}
          className={`reveal mx-auto max-w-2xl text-center ${
            headerReveal.isVisible ? 'is-visible' : ''
          }`}
        >
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#D7B6FF]">
            Online Classes · Monthly Fees
          </p>
          <h2 className="text-balance font-display text-[clamp(2.2rem,4.6vw,3.6rem)] font-bold uppercase leading-[0.98] tracking-[0.025em] text-white">
            Train Live From{' '}
            <span className="bg-gradient-to-r from-[#D34CFF] via-[#C18AFF] to-[#963BFF] bg-clip-text text-transparent">
              Anywhere
            </span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#CFC4E3] sm:text-base">
            Join Yogesh Adsule&apos;s interactive online batches with flexible monthly plans.
          </p>
        </div>

        {/* Two Sculpted 3D Fee Boxes */}
        <div
          ref={cardsReveal.ref}
          className={`reveal mt-10 grid grid-cols-1 items-stretch gap-8 sm:mt-12 md:grid-cols-2 md:gap-6 lg:gap-10 ${
            cardsReveal.isVisible ? 'is-visible' : ''
          }`}
        >
          {ONLINE_PLANS.map((plan) => (
            <TiltPlanCard
              key={plan.id}
              plan={plan}
              onSelectPlan={onSelectPlan}
            />
          ))}
        </div>
      </div>
    </section>
  );
});
