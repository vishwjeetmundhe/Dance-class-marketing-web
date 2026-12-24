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
    <footer className="relative z-20 border-t border-[#A76BFF]/35 bg-gradient-to-b from-[#1D0C36] to-[#10071F] pt-10 pb-[calc(3.25rem+env(safe-area-inset-bottom,16px))] sm:py-12 sm:pb-[calc(3rem+env(safe-area-inset-bottom,0px))]">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3.5 px-4 text-center sm:flex-row sm:gap-6 sm:px-6 sm:text-left md:px-8 lg:px-10">
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, '#home')}
          className="font-display text-2xl font-bold tracking-[0.1em] text-white whitespace-nowrap"
        >
          {ACADEMY_CONFIG.fullTitle}
        </a>

        <p className="block w-full text-center text-[12px] font-semibold uppercase tracking-[0.16em] text-[#EDE0FF] sm:w-auto sm:text-right sm:text-xs sm:tracking-[0.18em]">
          DEVELOPED BY VISHVAJIT MUNDHE
        </p>
      </div>
    </footer>
  );
}
