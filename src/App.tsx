import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { AmbientBackdrop } from './components/AmbientBackdrop';
import { CinematicScrollProgress } from './components/CinematicScrollProgress';
import { ErrorBoundary } from './components/ErrorBoundary';
import { VideoLogoIntro } from './components/VideoLogoIntro';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { IntroSection } from './components/IntroSection';
import { ClassesSection } from './components/ClassesSection';
import { InstructorSection } from './components/InstructorSection';
import { OnlineFeesSection } from './components/OnlineFeesSection';
import { WhyJoinSection } from './components/WhyJoinSection';
import { JoinPromoSection } from './components/JoinPromoSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export function App() {
  // Always true on every fresh load, refresh, and new tab (no localStorage/sessionStorage skip)
  const [showIntro, setShowIntro] = useState(true);
  const [introFinished, setIntroFinished] = useState(false);

  const [prefilledMessage, setPrefilledMessage] = useState('');

  const lenisRef = useRef<Lenis | null>(null);
  const showIntroRef = useRef(showIntro);
  showIntroRef.current = showIntro;
  const startLenisRafRef = useRef<(() => void) | null>(null);

  // Always force page to start at top on reload, fresh load, or back/forward restore
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    if (window.location.hash) {
      window.history.replaceState(
        null,
        '',
        window.location.pathname + window.location.search
      );
    }
    window.scrollTo(0, 0);

    const handleBeforeUnload = () => {
      window.scrollTo(0, 0);
    };

    const handlePageShow = (e: PageTransitionEvent) => {
      window.scrollTo(0, 0);
      lenisRef.current?.scrollTo(0, { immediate: true });
      if (e.persisted) {
        setIntroFinished(false);
        setShowIntro(true);
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    window.addEventListener('pageshow', handlePageShow);
    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
      window.removeEventListener('pageshow', handlePageShow);
    };
  }, []);

  // Silky inertial smooth scrolling via Lenis (paused during intro & hidden tabs to save CPU/battery)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      wheelMultiplier: 0.95,
      touchMultiplier: 1.05,
      smoothWheel: true,
    });
    lenisRef.current = lenis;
    lenis.scrollTo(0, { immediate: true });

    let rafId = 0;
    const raf = (time: number) => {
      if (document.hidden || showIntroRef.current) {
        rafId = 0;
        return;
      }
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };

    const startRaf = () => {
      if (!rafId && !document.hidden && !showIntroRef.current) {
        rafId = window.requestAnimationFrame(raf);
      }
    };
    startLenisRafRef.current = startRaf;

    const onVisibilityChange = () => {
      if (document.hidden && rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      } else {
        startRaf();
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    if (!showIntroRef.current) {
      startRaf();
    }

    return () => {
      startLenisRafRef.current = null;
      document.removeEventListener('visibilitychange', onVisibilityChange);
      if (rafId) window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Lock Lenis scrolling strictly until the intro video completes
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (showIntro) {
      lenis.scrollTo(0, { immediate: true });
      lenis.stop();
    } else {
      window.scrollTo(0, 0);
      lenis.scrollTo(0, { immediate: true });
      lenis.start();
      startLenisRafRef.current?.();
    }
  }, [showIntro]);

  const handleIntroComplete = useCallback(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    lenisRef.current?.scrollTo(0, { immediate: true });
    setShowIntro(false);
    setIntroFinished(true);
  }, []);

  const scrollToSection = useCallback((href: string) => {
    if (!/^#[a-zA-Z0-9_-]+$/.test(href)) return;
    const target = document.getElementById(href.slice(1));
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, {
        offset: -72,
        duration: 1.05,
      });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleJoinWithContext = useCallback(
    (message = '') => {
      setPrefilledMessage(message);
      scrollToSection('#contact');
    },
    [scrollToSection]
  );

  const handleNavJoin = useCallback(
    () =>
      handleJoinWithContext(
        'Hello! I would like to join STEP-N-RISE STUDIO.'
      ),
    [handleJoinWithContext]
  );

  const handleExploreClasses = useCallback(
    () => scrollToSection('#classes'),
    [scrollToSection]
  );

  const handleBookTrial = useCallback(
    () =>
      handleJoinWithContext(
        'Hello! I would like to book a trial class at STEP-N-RISE STUDIO.'
      ),
    [handleJoinWithContext]
  );

  const handleEnquireClass = useCallback(
    (className: string) =>
      handleJoinWithContext(
        `Hello! I am interested in joining ${className} classes.`
      ),
    [handleJoinWithContext]
  );

  const handleSelectPlan = useCallback(
    (planTitle: string, feeLabel: string) =>
      handleJoinWithContext(
        `Hello! I would like to join the ${planTitle} (${feeLabel}).`
      ),
    [handleJoinWithContext]
  );

  const handleWhyJoinClick = useCallback(
    () =>
      handleJoinWithContext(
        'Hello! I would like to start my dance & fitness journey with STEP-N-RISE STUDIO.'
      ),
    [handleJoinWithContext]
  );

  const handleContactScroll = useCallback(
    () => scrollToSection('#contact'),
    [scrollToSection]
  );

  return (
    <div className="relative min-h-screen bg-[#130726] text-white">
      {/* Mandatory Full-Screen Video Intro on Every Load (isolated against errors) */}
      <ErrorBoundary>
        <VideoLogoIntro visible={showIntro} onComplete={handleIntroComplete} />
      </ErrorBoundary>

      {/* Main Website Content — Hidden & Non-interactive Until Intro Completes */}
      <div
        aria-hidden={!introFinished}
        className={`transition-opacity duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          introFinished
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none select-none'
        }`}
      >
        <CinematicScrollProgress />
        <AmbientBackdrop active={introFinished} />

        <Navbar onJoinClick={handleNavJoin} onNavigate={scrollToSection} />

        <main className="relative z-10">
          <ErrorBoundary section fallbackTitle="Hero Section">
            <HeroSection
              revealed={introFinished}
              onExploreClick={handleExploreClasses}
              onJoinClick={handleBookTrial}
            />
          </ErrorBoundary>

          <ErrorBoundary section fallbackTitle="About Section">
            <IntroSection />
          </ErrorBoundary>

          <ErrorBoundary section fallbackTitle="Classes Section">
            <ClassesSection onEnquireClass={handleEnquireClass} />
          </ErrorBoundary>

          <ErrorBoundary section fallbackTitle="Instructor Section">
            <InstructorSection />
          </ErrorBoundary>

          <ErrorBoundary section fallbackTitle="Online Fees Section">
            <OnlineFeesSection onSelectPlan={handleSelectPlan} />
          </ErrorBoundary>

          <ErrorBoundary section fallbackTitle="Why Join Section">
            <WhyJoinSection onJoinClick={handleWhyJoinClick} />
          </ErrorBoundary>

          <ErrorBoundary section fallbackTitle="Join Section">
            <JoinPromoSection
              onBookTrial={handleBookTrial}
              onContactClick={handleContactScroll}
            />
          </ErrorBoundary>

          <ErrorBoundary section fallbackTitle="Contact Section">
            <ContactSection prefilledMessage={prefilledMessage} />
          </ErrorBoundary>
        </main>

        <Footer onNavigate={scrollToSection} />
      </div>
    </div>
  );
}

export default App;
