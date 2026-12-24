import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Clock, Flame, X } from 'lucide-react';
import {
  EDITORIAL_PROGRAMS,
  PROGRAM_CATEGORIES,
  type EditorialProgram,
  type ProgramCategory,
} from '../data/editorialData';

interface ProgramsShowcaseProps {
  onEnquireProgram: (programName: string) => void;
}

export function ProgramsShowcase({ onEnquireProgram }: ProgramsShowcaseProps) {
  const [activeCategory, setActiveCategory] = useState<ProgramCategory>('All');
  const [selectedProgram, setSelectedProgram] = useState<EditorialProgram | null>(
    null
  );

  const visiblePrograms =
    activeCategory === 'All'
      ? EDITORIAL_PROGRAMS
      : EDITORIAL_PROGRAMS.filter((p) => p.category === activeCategory);

  useEffect(() => {
    if (!selectedProgram) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProgram(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedProgram]);

  return (
    <section
      id="programs"
      className="relative z-10 px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-3"
            >
              <span className="h-[1px] w-8 bg-[#D6C29F]/60" />
              <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-[#D6C29F]">
                02 / Curated Disciplines
              </span>
            </motion.div>

            <div className="mt-4 overflow-hidden">
              <motion.h2
                initial={{ y: '100%' }}
                whileInView={{ y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                className="font-editorial text-4xl font-light leading-[1.06] text-[#F5F2EB] sm:text-5xl lg:text-6xl"
              >
                Programs &amp;{' '}
                <span className="italic text-[#D6C29F]">Artistry</span>
              </motion.h2>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: 0.12, duration: 0.65 }}
              className="mt-4 max-w-xl text-sm leading-relaxed text-[#9CA3AF]"
            >
              Sixteen meticulously crafted disciplines spanning expressive dance,
              high-output athletic conditioning, and restorative mind-body
              practice.
            </motion.p>
          </div>

          {/* Animated Sliding Underline Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter studio programs"
            className="flex flex-wrap items-center gap-6 border-b border-white/10 pb-2.5 sm:gap-8"
          >
            {PROGRAM_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              const count =
                category === 'All'
                  ? EDITORIAL_PROGRAMS.length
                  : EDITORIAL_PROGRAMS.filter((p) => p.category === category)
                      .length;

              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`relative cursor-pointer pb-2.5 text-[11px] font-medium uppercase tracking-[0.22em] transition-colors duration-300 ${
                    isActive
                      ? 'text-[#F5F2EB]'
                      : 'text-[#9CA3AF] hover:text-[#F5F2EB]/80'
                  }`}
                >
                  <span>{category}</span>
                  <span className="ml-1.5 text-[9px] text-[#D6C29F]/70">
                    {count}
                  </span>
                  {isActive && (
                    <motion.span
                      layoutId="programs-tab-underline"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute -bottom-[11px] inset-x-0 h-[2px] bg-[#D6C29F]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Programs Grid */}
        <motion.div
          layout
          className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {visiblePrograms.map((program, idx) => (
              <motion.article
                key={program.id}
                layout
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{
                  duration: 0.5,
                  delay: Math.min(idx * 0.035, 0.28),
                  ease: [0.22, 1, 0.36, 1],
                }}
                onClick={() => setSelectedProgram(program)}
                className="group glass-card-subtle flex cursor-pointer flex-col overflow-hidden rounded-2xl transition-all duration-500 hover:-translate-y-1.5 hover:border-[#D6C29F]/35 hover:shadow-[0_24px_60px_rgba(0,0,0,0.6),0_0_32px_rgba(214,194,159,0.08)]"
              >
                {/* Photo Frame */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#111317]">
                  <img
                    src={program.image}
                    alt={`${program.name} session at STEP-N-RISE`}
                    loading="lazy"
                    className={`editorial-image-grade h-full w-full object-cover ${program.imagePosition} group-hover:scale-105`}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0B0D] via-[#0A0B0D]/15 to-transparent"
                  />
                  <span className="absolute left-3.5 top-3.5 text-[9px] font-medium uppercase tracking-[0.26em] text-[#D6C29F] drop-shadow-[0_1px_4px_rgba(0,0,0,0.85)]">
                    {program.category}
                  </span>
                </div>

                {/* Card Copy */}
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-editorial text-2xl font-medium leading-tight text-[#F5F2EB] transition-colors group-hover:text-[#D6C29F]">
                      {program.name}
                    </h3>
                    <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-[#9CA3AF] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#D6C29F]" />
                  </div>

                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#9CA3AF]">
                    {program.subtitle}
                  </p>

                  <div className="mt-auto flex items-center justify-between border-t border-white/[0.08] pt-3.5 text-[10px] uppercase tracking-[0.18em] text-[#9CA3AF]">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3 w-3 text-[#D6C29F]/80" />
                      {program.duration}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Flame className="h-3 w-3 text-[#D6C29F]/80" />
                      {program.intensity}
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Program Detail Modal */}
      <AnimatePresence>
        {selectedProgram && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProgram(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#0A0B0D]/82 p-4 backdrop-blur-xl sm:p-6"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="program-modal-title"
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.97 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="glass-surface relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl"
            >
              <button
                type="button"
                aria-label="Close program details"
                onClick={() => setSelectedProgram(null)}
                className="absolute right-4 top-4 z-20 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-[#0A0B0D]/60 text-[#F5F2EB] backdrop-blur-md transition-colors hover:border-[#D6C29F] hover:text-[#D6C29F]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-12">
                <div className="relative aspect-[4/3] w-full overflow-hidden md:col-span-5 md:aspect-auto md:min-h-[380px]">
                  <img
                    src={selectedProgram.image}
                    alt={selectedProgram.name}
                    className={`h-full w-full object-cover ${selectedProgram.imagePosition}`}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0B0D]/80 via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:to-[#0A0B0D]/70"
                  />
                </div>

                <div className="flex flex-col p-7 sm:p-9 md:col-span-7">
                  <span className="text-[10px] font-medium uppercase tracking-[0.28em] text-[#D6C29F]">
                    {selectedProgram.category} Discipline
                  </span>
                  <h3
                    id="program-modal-title"
                    className="font-editorial mt-2 text-3xl font-medium text-[#F5F2EB] sm:text-4xl"
                  >
                    {selectedProgram.name}
                  </h3>
                  <p className="font-editorial mt-1 text-lg italic text-[#D6C29F]/85">
                    {selectedProgram.subtitle}
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-[#9CA3AF]">
                    {selectedProgram.description}
                  </p>

                  <div className="mt-6 grid grid-cols-2 gap-3 border-y border-white/10 py-4 text-xs">
                    <div>
                      <span className="block text-[9px] uppercase tracking-[0.24em] text-[#9CA3AF]">
                        Duration
                      </span>
                      <span className="mt-1 block font-medium text-[#F5F2EB]">
                        {selectedProgram.duration}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[9px] uppercase tracking-[0.24em] text-[#9CA3AF]">
                        Intensity
                      </span>
                      <span className="mt-1 block font-medium text-[#F5F2EB]">
                        {selectedProgram.intensity}
                      </span>
                    </div>
                  </div>

                  <div className="mt-5">
                    <span className="block text-[9px] uppercase tracking-[0.24em] text-[#D6C29F]">
                      Session Focus
                    </span>
                    <ul className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {selectedProgram.focus.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2 text-xs text-[#F5F2EB]/82"
                        >
                          <span className="h-1 w-1 rounded-full bg-[#D6C29F]" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        const name = selectedProgram.name;
                        setSelectedProgram(null);
                        onEnquireProgram(name);
                      }}
                      className="btn-champagne cursor-pointer rounded-full px-6 py-3 text-[10px] font-semibold uppercase tracking-[0.22em]"
                    >
                      Book a Trial in {selectedProgram.name}
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
