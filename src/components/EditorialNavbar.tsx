import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { STUDIO_INFO } from '../data/editorialData';

interface EditorialNavbarProps {
  onBookTrial: () => void;
  onOpenPortal: () => void;
}

const NAV_LINKS = [
  { label: 'Studios', href: '#studios' },
  { label: 'Programs', href: '#programs' },
  { label: 'Instructors', href: '#instructors' },
  { label: 'Plans', href: '#plans' },
  { label: 'Contact', href: '#contact' },
];

export function EditorialNavbar({
  onBookTrial,
  onOpenPortal,
}: EditorialNavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled ? 'px-4 pt-3 sm:px-6' : 'px-4 pt-5 sm:px-8 lg:px-12'
        }`}
      >
        <div
          className={`mx-auto flex items-center justify-between transition-all duration-500 ${
            scrolled
              ? 'max-w-6xl rounded-full border border-white/14 bg-[#0A0B0D]/82 px-5 py-2.5 shadow-[0_20px_50px_rgba(0,0,0,0.65)] backdrop-blur-2xl sm:px-6'
              : 'max-w-7xl rounded-full border border-white/10 bg-white/[0.03] px-5 py-3 backdrop-blur-xl sm:px-7'
          }`}
        >
          {/* Brand Wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="group flex items-center gap-3 whitespace-nowrap"
          >
            <span className="h-[1px] w-4 bg-[#D6C29F]/70 transition-all duration-300 group-hover:w-6" />
            <span className="font-editorial text-lg font-medium tracking-[0.22em] text-[#F5F2EB] sm:text-xl">
              {STUDIO_INFO.brand}
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 lg:flex"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className="group relative text-[11px] font-medium uppercase tracking-[0.2em] text-[#F5F2EB]/72 transition-colors duration-300 hover:text-[#F5F2EB]"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 h-[1px] w-0 bg-[#D6C29F] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden items-center gap-2.5 md:flex">
            <button
              type="button"
              onClick={onOpenPortal}
              className="btn-ghost-glass cursor-pointer rounded-full px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] whitespace-nowrap"
            >
              Member Portal
            </button>
            <button
              type="button"
              onClick={onBookTrial}
              className="btn-champagne cursor-pointer rounded-full px-4.5 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] whitespace-nowrap"
            >
              Book a Trial
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-[#F5F2EB] transition-colors hover:border-[#D6C29F]/50 md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="fixed inset-0 z-[60] flex flex-col bg-[#0A0B0D]/95 px-6 pb-10 pt-24 backdrop-blur-2xl md:hidden"
          >
            <button
              type="button"
              aria-label="Close navigation menu"
              onClick={() => setMobileOpen(false)}
              className="absolute right-5 top-5 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 text-[#F5F2EB]"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="mb-8 border-b border-white/10 pb-6">
              <p className="font-editorial text-2xl tracking-[0.22em] text-[#F5F2EB]">
                {STUDIO_INFO.brand}
              </p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.28em] text-[#D6C29F]">
                {STUDIO_INFO.subtitle}
              </p>
            </div>

            <nav className="flex flex-col gap-5">
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * idx, duration: 0.35 }}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className="font-editorial text-3xl font-light tracking-[0.04em] text-[#F5F2EB] transition-colors hover:text-[#D6C29F]"
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>

            <div className="mt-auto flex flex-col gap-3">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onBookTrial();
                }}
                className="btn-champagne w-full cursor-pointer rounded-full py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em]"
              >
                Book a Trial
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenPortal();
                }}
                className="btn-ghost-glass w-full cursor-pointer rounded-full py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em]"
              >
                Member Portal
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
