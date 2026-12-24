import { ACADEMY_CONFIG } from '../data/academyData';

interface FooterProps {
  onNavigate?: (href: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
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
    <footer className="relative z-10 border-t border-[#A76BFF]/30 bg-gradient-to-b from-[#1D0C36] to-[#10071F] py-10 sm:py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 text-center sm:flex-row sm:px-8 sm:text-left lg:px-10">
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, '#home')}
          className="font-display text-2xl font-bold tracking-[0.1em] text-white whitespace-nowrap"
        >
          {ACADEMY_CONFIG.fullTitle}
        </a>

        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D7B6FF] sm:text-right">
          DEVELOPED BY VISHVAJIT MUNDHE
        </p>
      </div>
    </footer>
  );
}
