import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { ACADEMY_CONFIG } from '../data/academyData';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Dance Classes', href: '#classes' },
  { label: 'Why Join Us', href: '#why-join' },
  { label: 'Contact', href: '#contact' },
];

interface NavbarProps {
  onJoinClick: () => void;
  onNavigate?: (href: string) => void;
}

export function Navbar({ onJoinClick, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('#home');

  // Lightweight scroll check for header glass density (zero getBoundingClientRect calls)
  useEffect(() => {
    let rafId = 0;

    const update = () => {
      const next = window.scrollY > 36;
      setScrolled((prev) => (prev === next ? prev : next));
      rafId = 0;
    };

    const handleScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Zero-layout-thrash IntersectionObserver scroll spy that also attaches to lazy-loaded sections
  useEffect(() => {
    const visible = new Set<string>();
    const observed = new WeakSet<Element>();

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const href = `#${entry.target.id}`;
          if (entry.isIntersecting) visible.add(href);
          else visible.delete(href);
        }
        // Pick the last matching link in document order currently inside the focus band
        for (let i = NAV_LINKS.length - 1; i >= 0; i--) {
          if (visible.has(NAV_LINKS[i].href)) {
            const href = NAV_LINKS[i].href;
            setActiveSection((prev) => (prev === href ? prev : href));
            return;
          }
        }
      },
      { rootMargin: '-20% 0px -60% 0px', threshold: 0 }
    );

    for (const link of NAV_LINKS) {
      const el = document.getElementById(link.href.slice(1));
      if (el && !observed.has(el)) {
        observed.add(el);
        io.observe(el);
      }
    }

    return () => {
      io.disconnect();
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    if (!/^#[a-zA-Z0-9_-]+$/.test(href)) return;
    if (onNavigate) {
      onNavigate(href);
      return;
    }
    document.getElementById(href.slice(1))?.scrollIntoView({
      behavior: 'smooth',
    });
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,padding,box-shadow] duration-300 ${
          scrolled
            ? 'bg-[#190A30]/92 md:backdrop-blur-xl backdrop-blur-md border-[#A76BFF]/30 py-3 shadow-[0_12px_38px_rgba(16,7,31,0.6)]'
            : 'bg-[#24103D]/68 md:backdrop-blur-md backdrop-blur-sm border-[#A76BFF]/22 py-4'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:gap-6 sm:px-6 md:px-8 lg:px-8 xl:px-10">
          {/* Left: Brand Wordmark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#home');
            }}
            className="font-display text-xl font-bold tracking-[0.1em] text-white whitespace-nowrap shrink-0 transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#963BFF] rounded-sm sm:text-2xl"
          >
            <span>{ACADEMY_CONFIG.brandName}</span>
          </a>

          {/* Center: Clean single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-5 xl:gap-7"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#963BFF] rounded-sm ${
                    isActive
                      ? 'text-white'
                      : 'text-[#B8B2C5] hover:text-white'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#963BFF] to-[#C18AFF] transition-transform duration-300 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Right: JOIN NOW button + mobile drawer trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onJoinClick}
              className="btn-primary-purple hidden sm:inline-flex min-h-[40px] items-center justify-center rounded-lg px-5 py-2.5 text-xs font-semibold tracking-[0.08em] text-white whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              JOIN NOW
            </button>

            <button
              type="button"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#A76BFF]/35 bg-[#24103D]/80 text-white transition-colors hover:border-[#D34CFF] lg:hidden cursor-pointer"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <div
        className={`fixed inset-0 z-40 lg:hidden transition-opacity duration-250 ${
          mobileOpen
            ? 'pointer-events-auto opacity-100'
            : 'pointer-events-none opacity-0'
        }`}
      >
        <div
          className="absolute inset-0 bg-[#10071F]/88 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
        />
        <nav
          aria-label="Mobile navigation"
          className={`absolute inset-x-0 top-0 flex flex-col border-b border-[#A76BFF]/35 bg-[#1D0C36]/98 px-6 pt-24 pb-8 shadow-[0_24px_60px_rgba(82,32,128,0.5)] transition-transform duration-300 ease-out ${
            mobileOpen ? 'translate-y-0' : '-translate-y-full'
          }`}
        >
          <div className="flex flex-col divide-y divide-white/8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className="font-display py-3.5 text-2xl font-semibold tracking-wide text-white/90 transition-colors hover:text-[#C18AFF]"
              >
                {link.label}
              </a>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onJoinClick();
            }}
            className="btn-primary-purple mt-6 w-full rounded-lg px-6 py-3.5 text-sm font-semibold tracking-[0.08em] text-white cursor-pointer"
          >
            JOIN NOW
          </button>
        </nav>
      </div>
    </>
  );
}
