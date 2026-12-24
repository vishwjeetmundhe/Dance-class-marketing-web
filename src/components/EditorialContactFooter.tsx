import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Facebook,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
  Youtube,
} from 'lucide-react';
import { EDITORIAL_PROGRAMS, STUDIO_INFO } from '../data/editorialData';

interface EditorialContactFooterProps {
  preselectedProgram: string;
}

const DANCE_OPTIONS = EDITORIAL_PROGRAMS.filter((p) => p.category === 'Dance');
const FITNESS_OPTIONS = EDITORIAL_PROGRAMS.filter(
  (p) => p.category === 'Fitness'
);
const MIND_BODY_OPTIONS = EDITORIAL_PROGRAMS.filter(
  (p) => p.category === 'Mind & Body'
);

export function EditorialContactFooter({
  preselectedProgram,
}: EditorialContactFooterProps) {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [program, setProgram] = useState(
    preselectedProgram || 'Trial Class — Undecided'
  );
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedProgram) {
      setProgram(preselectedProgram);
      setSubmitted(false);
    }
  }, [preselectedProgram]);

  const buildWhatsAppHref = () => {
    const text = [
      `Hello STEP-N-RISE Studio, I would like to enquire about a trial/membership.`,
      name ? `Name: ${name}` : '',
      contact ? `Phone/Email: ${contact}` : '',
      program ? `Interest: ${program}` : '',
      message ? `Message: ${message}` : '',
    ]
      .filter(Boolean)
      .join('\n');
    return `https://wa.me/${STUDIO_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim()) {
      setError('Please enter your name and phone number or email.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <footer
      id="contact"
      className="relative z-10 border-t border-white/10 px-5 pb-12 pt-24 sm:px-8 lg:px-12 lg:pt-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left: Studio Details */}
          <div className="lg:col-span-5">
            <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-[#D6C29F]">
              Begin Your Practice
            </span>
            <div className="mt-4 overflow-hidden">
              <motion.h2
                initial={{ y: '100%' }}
                whileInView={{ y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                className="font-editorial text-4xl font-light leading-[1.08] text-[#F5F2EB] sm:text-5xl"
              >
                Book a Private{' '}
                <span className="italic text-[#D6C29F]">Trial</span>
              </motion.h2>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#9CA3AF]">
              Step onto the floor or join live online. Share your goals and our
              faculty will confirm your ideal cohort.
            </p>

            {/* Studio Coordinates */}
            <div className="mt-9 space-y-5 border-t border-white/10 pt-8 text-sm">
              <div className="flex items-start gap-3.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D6C29F]" />
                <div>
                  <p className="text-[10px] uppercase tracking-[0.24em] text-[#9CA3AF]">
                    Location
                  </p>
                  <a
                    href={STUDIO_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1.5 text-[#F5F2EB] transition-colors hover:text-[#D6C29F]"
                  >
                    {STUDIO_INFO.location}
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#D6C29F]/70" />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#D6C29F]" />
                <div>
                  <p className="text-[10px] uppercase tracking-[0.24em] text-[#9CA3AF]">
                    Direct Line &amp; WhatsApp
                  </p>
                  <a
                    href={STUDIO_INFO.phoneHref}
                    className="mt-1 block text-[#F5F2EB] transition-colors hover:text-[#D6C29F]"
                  >
                    {STUDIO_INFO.phoneDisplay}
                  </a>
                  <p className="mt-0.5 text-xs text-[#9CA3AF]">
                    Lead Instructor: {STUDIO_INFO.leadInstructor}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#D6C29F]" />
                <div>
                  <p className="text-[10px] uppercase tracking-[0.24em] text-[#9CA3AF]">
                    Studio Hours
                  </p>
                  <div className="mt-1 space-y-1 text-xs text-[#F5F2EB]/84">
                    {STUDIO_INFO.hours.map((row) => (
                      <p key={row.label}>
                        <span className="text-[#9CA3AF]">{row.label}:</span>{' '}
                        {row.time}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Social Handles */}
            <div className="mt-8 border-t border-white/10 pt-6">
              <p className="text-[10px] uppercase tracking-[0.24em] text-[#9CA3AF]">
                Instagram &bull; Facebook &bull; YouTube —{' '}
                <span className="text-[#D6C29F]">{STUDIO_INFO.socialHandle}</span>
              </p>
              <div className="mt-3 flex items-center gap-3">
                {[
                  { icon: Instagram, label: 'Instagram' },
                  { icon: Facebook, label: 'Facebook' },
                  { icon: Youtube, label: 'YouTube' },
                ].map(({ icon: Icon, label }) => (
                  <a
                    key={label}
                    href={buildWhatsAppHref()}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${label}: ${STUDIO_INFO.socialHandle}`}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/14 bg-white/[0.03] text-[#F5F2EB]/80 transition-all hover:border-[#D6C29F]/60 hover:text-[#D6C29F]"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Frosted Glass Trial Booking Form */}
          <div className="lg:col-span-7">
            <div className="glass-surface relative overflow-hidden rounded-3xl p-7 sm:p-10">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-10 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#D6C29F]/55 to-transparent"
              />

              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="submitted"
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    className="flex min-h-[340px] flex-col items-center justify-center text-center"
                  >
                    <CheckCircle2 className="h-11 w-11 text-[#D6C29F]" />
                    <h3 className="font-editorial mt-5 text-3xl text-[#F5F2EB]">
                      Request Received
                    </h3>
                    <p className="mt-3 max-w-md text-sm leading-relaxed text-[#9CA3AF]">
                      Thank you, <span className="text-[#F5F2EB]">{name}</span>.
                      Your inquiry for{' '}
                      <span className="text-[#D6C29F]">{program}</span> is ready.
                      Send it directly on WhatsApp to lock your session slot.
                    </p>
                    <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                      <a
                        href={buildWhatsAppHref()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-champagne inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-[10px] font-semibold uppercase tracking-[0.22em]"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        Confirm on WhatsApp
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false);
                          setName('');
                          setContact('');
                          setMessage('');
                        }}
                        className="btn-ghost-glass cursor-pointer rounded-full px-5 py-3.5 text-[10px] font-semibold uppercase tracking-[0.22em]"
                      >
                        New Inquiry
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-5"
                  >
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="trial-name"
                          className="block text-[10px] uppercase tracking-[0.24em] text-[#D6C29F]/90"
                        >
                          Full Name
                        </label>
                        <input
                          id="trial-name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Your name"
                          className="mt-2 w-full rounded-xl border border-white/12 bg-white/[0.035] px-4 py-3 text-sm text-[#F5F2EB] placeholder-[#9CA3AF]/60 outline-none transition-colors focus:border-[#D6C29F]/60"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="trial-contact"
                          className="block text-[10px] uppercase tracking-[0.24em] text-[#D6C29F]/90"
                        >
                          Phone or Email
                        </label>
                        <input
                          id="trial-contact"
                          type="text"
                          value={contact}
                          onChange={(e) => setContact(e.target.value)}
                          placeholder="98XXXXXXXX or email"
                          className="mt-2 w-full rounded-xl border border-white/12 bg-white/[0.035] px-4 py-3 text-sm text-[#F5F2EB] placeholder-[#9CA3AF]/60 outline-none transition-colors focus:border-[#D6C29F]/60"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="trial-program"
                        className="block text-[10px] uppercase tracking-[0.24em] text-[#D6C29F]/90"
                      >
                        Preferred Program or Plan
                      </label>
                      <select
                        id="trial-program"
                        value={program}
                        onChange={(e) => setProgram(e.target.value)}
                        className="mt-2 w-full rounded-xl border border-white/12 bg-[#111317] px-4 py-3 text-sm text-[#F5F2EB] outline-none transition-colors focus:border-[#D6C29F]/60"
                      >
                        <option value="Trial Class — Undecided">
                          Trial Class — Help me choose
                        </option>
                        <optgroup label="Membership Plans">
                          <option value="Rise Drop-In">Rise Drop-In (₹499 / session)</option>
                          <option value="Arena Pass">Arena Pass (Online Dance ₹1,499 / Fitness ₹1,299)</option>
                          <option value="Elite Residency">Elite Residency (₹4,999 / month)</option>
                        </optgroup>
                        <optgroup label="Dance">
                          {DANCE_OPTIONS.map((opt) => (
                            <option key={opt.id} value={opt.name}>
                              {opt.name}
                            </option>
                          ))}
                        </optgroup>
                        <optgroup label="Fitness">
                          {FITNESS_OPTIONS.map((opt) => (
                            <option key={opt.id} value={opt.name}>
                              {opt.name}
                            </option>
                          ))}
                        </optgroup>
                        <optgroup label="Mind & Body">
                          {MIND_BODY_OPTIONS.map((opt) => (
                            <option key={opt.id} value={opt.name}>
                              {opt.name}
                            </option>
                          ))}
                        </optgroup>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="trial-message"
                        className="block text-[10px] uppercase tracking-[0.24em] text-[#D6C29F]/90"
                      >
                        Message (Optional)
                      </label>
                      <textarea
                        id="trial-message"
                        rows={3}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Share preferred timing (morning/evening), online or studio, or experience level..."
                        className="mt-2 w-full resize-none rounded-xl border border-white/12 bg-white/[0.035] px-4 py-3 text-sm text-[#F5F2EB] placeholder-[#9CA3AF]/60 outline-none transition-colors focus:border-[#D6C29F]/60"
                      />
                    </div>

                    {error && (
                      <p className="text-xs text-[#E8B4A0]" role="alert">
                        {error}
                      </p>
                    )}

                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <button
                        type="submit"
                        className="btn-champagne cursor-pointer rounded-full px-7 py-3.5 text-[10px] font-semibold uppercase tracking-[0.22em]"
                      >
                        Request Trial Session
                      </button>
                      <a
                        href={buildWhatsAppHref()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-ghost-glass inline-flex items-center gap-2 rounded-full px-5 py-3.5 text-[10px] font-semibold uppercase tracking-[0.22em]"
                      >
                        <MessageCircle className="h-3.5 w-3.5 text-[#D6C29F]" />
                        Direct WhatsApp
                      </a>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Line */}
        <div className="mt-20 flex flex-col items-center justify-between gap-4 border-t border-white/[0.08] pt-8 text-[11px] text-[#9CA3AF] sm:flex-row">
          <div className="flex items-center gap-3">
            <span className="font-editorial text-base tracking-[0.22em] text-[#F5F2EB]">
              {STUDIO_INFO.brand}
            </span>
            <span className="text-white/20">|</span>
            <span>{STUDIO_INFO.location}</span>
          </div>
          <p>&copy; 2026 STEP-N-RISE Dance &amp; Fitness Studio</p>
        </div>
      </div>
    </footer>
  );
}
