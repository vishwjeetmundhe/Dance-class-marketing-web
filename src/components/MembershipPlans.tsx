import { motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { MEMBERSHIP_PLANS, type MembershipPlan } from '../data/editorialData';

interface MembershipPlansProps {
  onSelectPlan: (planName: string) => void;
}

export function MembershipPlans({ onSelectPlan }: MembershipPlansProps) {
  return (
    <section
      id="plans"
      className="relative z-10 px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-3"
          >
            <span className="h-[1px] w-7 bg-[#D6C29F]/60" />
            <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-[#D6C29F]">
              04 / Memberships
            </span>
            <span className="h-[1px] w-7 bg-[#D6C29F]/60" />
          </motion.div>

          <div className="mt-4 overflow-hidden">
            <motion.h2
              initial={{ y: '100%' }}
              whileInView={{ y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="font-editorial text-4xl font-light text-[#F5F2EB] sm:text-5xl lg:text-6xl"
            >
              Online &amp; Studio{' '}
              <span className="italic text-[#D6C29F]">Access</span>
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ delay: 0.14, duration: 0.7 }}
            className="mt-4 text-sm leading-relaxed text-[#9CA3AF]"
          >
            Transparent monthly residencies for both in-studio discipline and
            live guided online sessions across Dance &amp; Fitness.
          </motion.p>
        </div>

        {/* 3 Refined Frosted Glass Pricing Cards */}
        <div className="mt-14 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3 lg:gap-7">
          {MEMBERSHIP_PLANS.map((plan: MembershipPlan, idx: number) => {
            const isFeatured = Boolean(plan.featured);
            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  delay: idx * 0.1,
                  duration: 0.75,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`relative flex flex-col rounded-3xl p-7 transition-transform duration-500 hover:-translate-y-1.5 sm:p-9 ${
                  isFeatured
                    ? 'glass-card-featured lg:-my-3 lg:p-10'
                    : 'glass-card-subtle'
                }`}
              >
                {isFeatured && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-12 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#D6C29F]/80 to-transparent"
                  />
                )}

                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-editorial text-3xl font-medium text-[#F5F2EB]">
                    {plan.name}
                  </h3>
                  {plan.badge && (
                    <span className="border border-[#D6C29F]/40 bg-[#D6C29F]/10 px-2.5 py-1 text-[9px] font-medium uppercase tracking-[0.22em] text-[#D6C29F]">
                      {plan.badge}
                    </span>
                  )}
                </div>

                <p className="mt-3 text-xs leading-relaxed text-[#9CA3AF]">
                  {plan.tagline}
                </p>

                <div className="mt-7 flex items-baseline gap-2 border-b border-white/10 pb-6">
                  <span className="font-editorial text-5xl font-light tracking-tight text-[#F5F2EB]">
                    {plan.price}
                  </span>
                  <span className="text-xs uppercase tracking-[0.18em] text-[#9CA3AF]">
                    {plan.period}
                  </span>
                </div>

                <ul className="mt-6 flex-1 space-y-3.5">
                  {plan.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-3 text-xs leading-relaxed text-[#F5F2EB]/84"
                    >
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D6C29F]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  <button
                    type="button"
                    onClick={() => onSelectPlan(plan.name)}
                    className={`flex w-full cursor-pointer items-center justify-center gap-2 rounded-full py-3.5 text-[10px] font-semibold uppercase tracking-[0.22em] ${
                      isFeatured ? 'btn-champagne' : 'btn-ghost-glass'
                    }`}
                  >
                    {plan.cta}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                  {plan.footnote && (
                    <p className="mt-3 text-center text-[10px] uppercase tracking-[0.2em] text-[#9CA3AF]">
                      {plan.footnote}
                    </p>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
