import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowRight, Calendar } from 'lucide-react';
import { STUDIO_INFO } from '../data/editorialData';

interface EditorialHeroProps {
  onExplorePrograms: () => void;
  onViewSchedule: () => void;
}

export function EditorialHero({
  onExplorePrograms,
  onViewSchedule,
}: EditorialHeroProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Hero scroll-linked parallax
  const cardY = useTransform(scrollYProgress, [0, 1], [0, -78]);
  const cardScale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);
  const cardOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.25]);
  const dancerY = useTransform(scrollYProgress, [0, 1], [0, 64]);
  const dancerScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.1]);
  const scrollHintOpacity = useTransform(scrollYProgress, [0, 0.28], [1, 0]);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative z-10 flex min-h-screen flex-col justify-between overflow-x-clip px-5 pb-10 pt-28 sm:px-8 lg:px-12 lg:pb-12 lg:pt-32"
    >
      <div className="mx-auto grid w-full max-w-7xl flex-1 items-center gap-10 lg:grid-cols-12 lg:gap-6">
        {/* Left: Floating Frosted Glassmorphism Card */}
        <motion.div
          style={{ y: cardY, scale: cardScale, opacity: cardOpacity }}
          className="relative z-20 lg:col-span-7 xl:col-span-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
            className="glass-surface relative overflow-hidden rounded-3xl p-7 sm:p-10 lg:p-12"
          >
            {/* Subtle top champagne rim reflection */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-10 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#D6C29F]/55 to-transparent"
            />

            {/* Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.12, duration: 0.7 }}
              className="inline-flex items-center gap-2.5 border border-[#D6C29F]/28 bg-[#D6C29F]/[0.06] px-3.5 py-1.5"
            >
              <span className="h-1 w-1 rounded-full bg-[#D6C29F]" />
              <span className="text-[10px] font-medium uppercase tracking-[0.26em] text-[#D6C29F]">
                {STUDIO_INFO.est} &bull; The Premium Experience
              </span>
            </motion.div>

            {/* Large Editorial Title */}
            <div className="mt-6 overflow-hidden">
              <motion.h1
                initial={{ y: '105%' }}
                animate={{ y: 0 }}
                transition={{ delay: 0.22, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="font-editorial whitespace-nowrap text-[clamp(2.85rem,6.4vw,5.25rem)] font-medium leading-[0.95] tracking-[0.06em] text-[#F5F2EB]"
              >
                {STUDIO_INFO.brand}
              </motion.h1>
            </div>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.36, duration: 0.75 }}
              className="mt-3 text-[11px] font-medium uppercase tracking-[0.38em] text-[#D6C29F]/90 sm:text-xs"
            >
              {STUDIO_INFO.subtitle}
            </motion.p>

            {/* Hairline divider */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.45, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="my-6 h-[1px] w-20 origin-left bg-[#D6C29F]/45"
            />

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.52, duration: 0.75 }}
              className="font-editorial max-w-md text-xl italic leading-relaxed text-[#F5F2EB]/86 sm:text-2xl"
            >
              &ldquo;{STUDIO_INFO.tagline}&rdquo;
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.62, duration: 0.8 }}
              className="mt-3 max-w-md text-xs leading-relaxed text-[#9CA3AF] sm:text-sm"
            >
              An intimate architectural sanctuary for dance artistry, precision
              conditioning, and mindful recovery in {STUDIO_INFO.location}.
            </motion.p>

            {/* Primary & Secondary Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.72, duration: 0.75 }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <button
                type="button"
                onClick={onExplorePrograms}
                className="btn-champagne inline-flex cursor-pointer items-center gap-2.5 rounded-full px-6 py-3.5 text-[10px] font-semibold uppercase tracking-[0.22em] sm:px-7"
              >
                Explore Programs
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={onViewSchedule}
                className="btn-ghost-glass inline-flex cursor-pointer items-center gap-2.5 rounded-full px-6 py-3.5 text-[10px] font-semibold uppercase tracking-[0.22em]"
              >
                <Calendar className="h-3.5 w-3.5 text-[#D6C29F]" />
                View Schedule
              </button>
            </motion.div>

            {/* Bottom Stats Strip inside Card */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.86, duration: 0.8 }}
              className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/10 pt-5 text-[10px] uppercase tracking-[0.2em] text-[#9CA3AF]"
            >
              <span className="font-medium text-[#D6C29F]">
                01 / Elevate Your Form
              </span>
              <span className="hidden h-3 w-[1px] bg-white/15 sm:inline-block" />
              <span>12+ Master Instructors</span>
              <span className="hidden h-3 w-[1px] bg-white/15 sm:inline-block" />
              <span>2 State-of-the-Art Studios</span>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Right: Dramatic Editorial Dancer Visual blending into live mist */}
        <motion.div
          style={{ y: dancerY }}
          className="relative z-10 flex items-center justify-center lg:col-span-5 xl:col-span-6 lg:justify-end"
        >
          <motion.div
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.18, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-[440px] lg:max-w-[540px] xl:max-w-[600px]"
          >
            {/* Warm volumetric halo behind silhouette */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-6 rounded-full bg-[radial-gradient(circle_at_55%_45%,rgba(214,194,159,0.16),transparent_68%)] blur-2xl"
            />
            <div className="hero-dancer-mask relative aspect-[3/4] w-full overflow-hidden">
              <motion.img
                style={{ scale: dancerScale }}
                src={STUDIO_INFO.heroImage}
                alt="Contemporary dancer silhouette illuminated by a warm diagonal spotlight inside misty obsidian studio"
                className="h-full w-full object-cover object-top"
              />
              {/* Bottom mist dissolve into page ground */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0A0B0D] via-[#0A0B0D]/60 to-transparent"
              />
            </div>

            {/* Subtle editorial caption */}
            <div className="pointer-events-none absolute bottom-6 right-4 hidden text-right sm:block lg:right-6">
              <p className="text-[10px] uppercase tracking-[0.26em] text-[#D6C29F]/80">
                Kolhapur Studio
              </p>
              <p className="font-editorial mt-0.5 text-sm italic text-[#F5F2EB]/65">
                Architecture of Rhythm
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom Center Scroll Indicator & Counter */}
      <motion.div
        style={{ opacity: scrollHintOpacity }}
        className="mx-auto mt-6 flex w-full max-w-7xl items-center justify-between border-t border-white/[0.06] pt-5"
      >
        <span className="text-[10px] uppercase tracking-[0.26em] text-[#9CA3AF]">
          {STUDIO_INFO.location}
        </span>

        <button
          type="button"
          onClick={onExplorePrograms}
          className="group flex cursor-pointer items-center gap-2.5 text-[10px] uppercase tracking-[0.28em] text-[#F5F2EB]/75 transition-colors hover:text-[#D6C29F]"
        >
          <span>Scroll to Explore</span>
          <motion.span
            animate={{ y: [0, 4, 0] }}
            transition={{ repeat: Infinity, duration: 2.1, ease: 'easeInOut' }}
            className="inline-flex"
          >
            <ArrowDown className="h-3 w-3 text-[#D6C29F]" />
          </motion.span>
        </button>

        <span className="font-editorial text-sm tracking-[0.2em] text-[#D6C29F]">
          01 <span className="text-[#9CA3AF]">/ 04</span>
        </span>
      </motion.div>
    </section>
  );
}
