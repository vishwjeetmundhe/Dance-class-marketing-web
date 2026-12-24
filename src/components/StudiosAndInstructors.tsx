import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { MapPin, Phone, Sparkles } from 'lucide-react';
import { COACH_HIGHLIGHTS, STUDIO_INFO } from '../data/editorialData';

interface AnimatedCounterProps {
  target: number;
  suffix?: string;
  label: string;
}

function AnimatedCounter({ target, suffix = '', label }: AnimatedCounterProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1200;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [inView, target]);

  return (
    <div ref={ref} className="border-l border-[#D6C29F]/35 pl-5 sm:pl-6">
      <p className="font-editorial text-4xl font-light tracking-[0.04em] text-[#F5F2EB] sm:text-5xl">
        {value}
        <span className="text-[#D6C29F]">{suffix}</span>
      </p>
      <p className="mt-1 text-[10px] uppercase tracking-[0.26em] text-[#9CA3AF]">
        {label}
      </p>
    </div>
  );
}

interface StudiosAndInstructorsProps {
  onBookPrivate: () => void;
}

export function StudiosAndInstructors({
  onBookPrivate,
}: StudiosAndInstructorsProps) {
  return (
    <section
      id="studios"
      className="relative z-10 overflow-x-clip px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        {/* Part A: Studio Space & Animated Metrics */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-3"
            >
              <span className="h-[1px] w-8 bg-[#D6C29F]/60" />
              <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-[#D6C29F]">
                03 / The Sanctuary
              </span>
            </motion.div>

            <div className="mt-4 overflow-hidden">
              <motion.h2
                initial={{ y: '100%' }}
                whileInView={{ y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                className="font-editorial text-4xl font-light leading-[1.08] text-[#F5F2EB] sm:text-5xl"
              >
                Designed for{' '}
                <span className="italic text-[#D6C29F]">Presence</span>
              </motion.h2>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: 0.14, duration: 0.7 }}
              className="mt-5 text-sm leading-relaxed text-[#9CA3AF]"
            >
              Warm cove-lit floors, sculpted acoustics, and intimate cohort
              sizes come together in {STUDIO_INFO.location}. Every session is
              paced to cultivate refined form, lasting endurance, and serene
              focus.
            </motion.p>

            {/* Count-up Metrics */}
            <div className="mt-10 grid grid-cols-3 gap-4 sm:gap-6">
              <AnimatedCounter target={12} suffix="+" label="Coaches" />
              <AnimatedCounter target={16} suffix="+" label="Disciplines" />
              <AnimatedCounter target={2} label="Studios" />
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-5 text-xs text-[#F5F2EB]/80">
              <a
                href={STUDIO_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-[#D6C29F]"
              >
                <MapPin className="h-3.5 w-3.5 text-[#D6C29F]" />
                {STUDIO_INFO.location}
              </a>
              <a
                href={STUDIO_INFO.phoneHref}
                className="inline-flex items-center gap-2 transition-colors hover:text-[#D6C29F]"
              >
                <Phone className="h-3.5 w-3.5 text-[#D6C29F]" />
                {STUDIO_INFO.phoneDisplay}
              </a>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="glass-surface overflow-hidden rounded-3xl p-2 sm:p-2.5">
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl bg-[#111317]">
                <img
                  src={STUDIO_INFO.studioImage}
                  alt="STEP-N-RISE boutique obsidian dance studio with warm champagne cove lighting and herringbone floors"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#0A0B0D]/60 via-transparent to-[#D6C29F]/10"
                />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Part B: Lead Instructor Spotlight — Yogesh Adsule */}
        <div
          id="instructors"
          className="mt-24 scroll-mt-28 border-t border-white/10 pt-20 lg:mt-28 lg:pt-24"
        >
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-[#D6C29F]">
                Lead Direction &amp; Faculty
              </span>
              <h3 className="font-editorial mt-3 text-4xl font-light text-[#F5F2EB] sm:text-5xl">
                Guided by{' '}
                <span className="italic text-[#D6C29F]">
                  {STUDIO_INFO.leadInstructor}
                </span>
              </h3>
            </div>
            <button
              type="button"
              onClick={onBookPrivate}
              className="btn-ghost-glass inline-flex w-fit cursor-pointer items-center gap-2 rounded-full px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.22em]"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#D6C29F]" />
              Request Private Coaching
            </button>
          </div>

          {/* Uncropped real Yogesh Adsule landscape poster frame */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="glass-surface mt-10 overflow-hidden rounded-3xl p-3 sm:p-5"
          >
            <div className="overflow-hidden rounded-2xl bg-[#0A0B0D]">
              <img
                src={STUDIO_INFO.leadInstructorImage}
                alt={`${STUDIO_INFO.leadInstructor} — Lead Instructor at STEP-N-RISE Dance & Fitness Studio`}
                loading="lazy"
                className="mx-auto block max-h-[520px] w-full object-contain"
              />
            </div>
          </motion.div>

          {/* Horizontal Scroll-Reveal Faculty Pillars */}
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {COACH_HIGHLIGHTS.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -24 : 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  delay: idx * 0.1,
                  duration: 0.75,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="glass-card-subtle flex flex-col justify-between rounded-2xl p-6 transition-colors duration-300 hover:border-[#D6C29F]/30 sm:p-7"
              >
                <div>
                  <span className="text-[10px] font-medium uppercase tracking-[0.26em] text-[#D6C29F]">
                    {item.role}
                  </span>
                  <h4 className="font-editorial mt-2 text-2xl font-medium text-[#F5F2EB]">
                    {item.name}
                  </h4>
                  <p className="mt-3 text-xs leading-relaxed text-[#9CA3AF]">
                    {item.bio}
                  </p>
                </div>
                <p className="mt-5 border-t border-white/[0.08] pt-3.5 text-[10px] uppercase tracking-[0.18em] text-[#F5F2EB]/65">
                  {item.discipline}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
