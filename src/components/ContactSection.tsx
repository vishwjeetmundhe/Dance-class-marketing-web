import { memo } from 'react';
import { AtSign, MapPin, MessageCircle, Phone, User } from 'lucide-react';
import { ACADEMY_CONFIG } from '../data/academyData';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface ContactSectionProps {
  prefilledMessage?: string;
}

export const ContactSection = memo(function ContactSection({
  prefilledMessage,
}: ContactSectionProps) {
  const sectionReveal = useScrollReveal<HTMLDivElement>();

  const rawMessage =
    prefilledMessage && prefilledMessage.trim().length > 0
      ? prefilledMessage.trim()
      : ACADEMY_CONFIG.whatsappDefaultMessage;
  const whatsappText = rawMessage.slice(0, 400);
  const safeDigits = ACADEMY_CONFIG.whatsappNumber.replace(/\D/g, '');

  const whatsappHref = `https://wa.me/${safeDigits}?text=${encodeURIComponent(
    whatsappText
  )}`;

  return (
    <section
      id="contact"
      className="bg-section-contact section-contain relative z-10 overflow-hidden py-20 sm:py-24"
    >
      <div
        ref={sectionReveal.ref}
        className={`reveal mx-auto max-w-4xl px-5 sm:px-8 lg:px-10 ${
          sectionReveal.isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#C18AFF]">
            Contact
          </p>
          <h2 className="text-balance font-display text-[clamp(2.2rem,4.5vw,3.5rem)] font-bold uppercase leading-[0.98] tracking-[0.025em] text-white">
            GET IN TOUCH
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#B8B2C5]">
            Call or message on WhatsApp to connect with {ACADEMY_CONFIG.instructorName}.
          </p>
        </div>

        {/* Clean Single Contact Details Card (No Enquiry Form, No Google Maps Box) */}
        <div className="studio-card mx-auto mt-10 rounded-2xl p-6 sm:p-10">
          <div className="flex flex-col items-center justify-between gap-2 border-b border-white/10 pb-6 text-center sm:flex-row sm:text-left">
            <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-white sm:text-3xl">
              {ACADEMY_CONFIG.fullTitle}
            </h3>
            <p className="text-[11px] font-medium uppercase tracking-[0.1em] text-[#C18AFF] sm:text-xs sm:tracking-[0.18em]">
              {ACADEMY_CONFIG.tagline}
            </p>
          </div>

          <dl className="mt-7 grid grid-cols-1 gap-4 text-sm sm:mt-8 sm:grid-cols-2 sm:gap-6">
            <div className="flex min-w-0 items-start gap-3.5 rounded-xl border border-[#A76BFF]/22 bg-[#210D3B]/45 p-4">
              <User className="mt-0.5 h-5 w-5 shrink-0 text-[#C18AFF]" />
              <div className="min-w-0">
                <dt className="text-xs font-medium text-[#B8B2C5]">
                  Instructor
                </dt>
                <dd className="mt-0.5 break-words text-base font-semibold text-white">
                  {ACADEMY_CONFIG.instructorName}
                </dd>
              </div>
            </div>

            <div className="flex min-w-0 items-start gap-3.5 rounded-xl border border-[#A76BFF]/22 bg-[#210D3B]/45 p-4">
              <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#963BFF]" />
              <div className="min-w-0">
                <dt className="text-xs font-medium text-[#B8B2C5]">
                  Contact
                </dt>
                <dd className="mt-0.5">
                  <a
                    href={ACADEMY_CONFIG.phoneHref}
                    className="break-words text-base font-semibold tabular-nums text-white transition-colors hover:text-[#C18AFF]"
                  >
                    {ACADEMY_CONFIG.phoneDisplay}
                  </a>
                </dd>
              </div>
            </div>

            <div className="flex min-w-0 items-start gap-3.5 rounded-xl border border-[#A76BFF]/22 bg-[#210D3B]/45 p-4">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#C18AFF]" />
              <div className="min-w-0">
                <dt className="text-xs font-medium text-[#B8B2C5]">
                  Location
                </dt>
                <dd className="mt-0.5 break-words text-base font-medium text-white/90">
                  {ACADEMY_CONFIG.locationDisplay}
                </dd>
              </div>
            </div>

            <div className="flex min-w-0 items-start gap-3.5 rounded-xl border border-[#A76BFF]/22 bg-[#210D3B]/45 p-4">
              <AtSign className="mt-0.5 h-5 w-5 shrink-0 text-[#D34CFF]" />
              <div className="min-w-0">
                <dt className="text-xs font-medium text-[#B8B2C5]">
                  Instagram, Facebook &amp; YouTube ID
                </dt>
                <dd className="mt-0.5 break-all text-base font-semibold text-[#D7B6FF]">
                  {ACADEMY_CONFIG.socialId}
                </dd>
              </div>
            </div>
          </dl>

          <div className="mt-8 flex justify-center">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full max-w-xs items-center justify-center gap-2 rounded-lg border border-[#25D366]/45 bg-[#25D366]/12 px-6 py-3.5 text-sm font-semibold text-[#6EE7A0] transition-colors hover:bg-[#25D366]/20 whitespace-nowrap shrink-0"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
});
