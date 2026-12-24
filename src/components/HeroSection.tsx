import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { ACADEMY_CONFIG } from '../data/academyData';

interface HeroSectionProps {
  revealed: boolean;
  onExploreClick: () => void;
  onJoinClick: () => void;
}

const HERO_VIDEO_DESKTOP = './assets/aistudio/hero_dancer_ultrahd.mp4';
const HERO_VIDEO_MOBILE = './assets/aistudio/hero_dancer_mobile.mp4';
const HERO_POSTER = './assets/aistudio/hero_dancer_poster.jpg';

function pickHeroVideoSource(): string {
  if (typeof window === 'undefined') return HERO_VIDEO_DESKTOP;
  const conn = (
    navigator as Navigator & {
      connection?: { saveData?: boolean; effectiveType?: string };
    }
  ).connection;
  const lowData =
    conn?.saveData === true ||
    conn?.effectiveType === '2g' ||
    conn?.effectiveType === 'slow-2g' ||
    conn?.effectiveType === '3g';
  const isMobileViewport = window.matchMedia('(max-width: 767px)').matches;
  return lowData || isMobileViewport ? HERO_VIDEO_MOBILE : HERO_VIDEO_DESKTOP;
}

export function HeroSection({
  revealed,
  onExploreClick,
  onJoinClick,
}: HeroSectionProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [heroVideoSrc, setHeroVideoSrc] = useState<string>(() =>
    pickHeroVideoSource()
  );
  const [videoFailed, setVideoFailed] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduceMotion(mq.matches);
    const onMqChange = (e: MediaQueryListEvent) => setReduceMotion(e.matches);
    mq.addEventListener?.('change', onMqChange);
    return () => {
      mq.removeEventListener?.('change', onMqChange);
    };
  }, []);

  // Keep the hero dancer playing continuously on repeat once revealed
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !revealed || reduceMotion || videoFailed) return;

    video.muted = true;
    video.loop = true;

    const ensurePlaying = () => {
      if (video.paused && !video.seeking) {
        void video.play().catch(() => {});
      }
    };

    const handleEnded = () => {
      try {
        video.currentTime = 0;
      } catch {
        // Ignore seek errors while media re-buffers
      }
      void video.play().catch(() => {});
    };

    const handleVisibility = () => {
      if (!document.hidden) ensurePlaying();
    };

    const handleCanPlay = () => ensurePlaying();

    video.addEventListener('ended', handleEnded);
    video.addEventListener('canplay', handleCanPlay);
    document.addEventListener('visibilitychange', handleVisibility);

    ensurePlaying();

    return () => {
      video.removeEventListener('ended', handleEnded);
      video.removeEventListener('canplay', handleCanPlay);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [revealed, heroVideoSrc, reduceMotion, videoFailed]);

  const handleVideoError = () => {
    if (heroVideoSrc === HERO_VIDEO_MOBILE) {
      setHeroVideoSrc(HERO_VIDEO_DESKTOP);
      return;
    }
    setVideoFailed(true);
  };

  return (
    <section
      id="home"
      className="bg-section-hero section-contain relative z-10 flex min-h-[100svh] w-full flex-col justify-center overflow-hidden pb-12 pt-24 sm:pb-16 sm:pt-28 lg:pb-20 lg:pt-32"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 md:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-7 sm:gap-9 md:grid-cols-12 md:gap-6 lg:gap-10 xl:gap-14">
          {/* Left Column: STEP-N-RISE Branding & CTAs */}
          <div className="min-w-0 md:col-span-6 lg:col-span-5">
            <p
              className={`mb-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C18AFF] sm:mb-4 sm:text-xs sm:tracking-[0.2em] ${
                revealed ? 'hero-enter-1' : 'opacity-0'
              }`}
            >
              {ACADEMY_CONFIG.brandName} · Dance &amp; Fitness
            </p>

            <h1
              className={`font-display text-[clamp(2.65rem,6.2vw,5.15rem)] font-bold uppercase leading-[0.94] tracking-[0.025em] text-white md:text-[clamp(2.65rem,5.2vw,4.9rem)] ${
                revealed ? 'hero-enter-2' : 'opacity-0'
              }`}
            >
              <span className="block whitespace-nowrap">STEP-N-RISE</span>
              <span className="block bg-gradient-to-r from-[#C18AFF] to-[#963BFF] bg-clip-text text-transparent">
                STUDIO
              </span>
            </h1>

            <p
              className={`mt-4 text-[12px] font-medium uppercase tracking-[0.09em] text-[#C8BFDC] sm:mt-5 sm:text-sm sm:tracking-[0.14em] lg:text-[13px] lg:tracking-[0.11em] xl:text-[15px] xl:tracking-[0.16em] ${
                revealed ? 'hero-enter-3' : 'opacity-0'
              }`}
            >
              {ACADEMY_CONFIG.hero.subtitle}
            </p>

            <div
              className={`mt-6 flex flex-col gap-3 sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center md:flex-col md:items-stretch lg:mt-8 lg:flex-row lg:items-center lg:gap-3.5 ${
                revealed ? 'hero-enter-4' : 'opacity-0'
              }`}
            >
              <button
                type="button"
                onClick={onExploreClick}
                className="btn-primary-purple group inline-flex min-h-[46px] shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg px-6 py-3 text-sm font-semibold tracking-[0.06em] text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:px-7 sm:py-3.5"
              >
                {ACADEMY_CONFIG.hero.primaryCta}
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>

              <button
                type="button"
                onClick={onJoinClick}
                className="btn-secondary-purple inline-flex min-h-[46px] shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-lg px-6 py-3 text-sm font-semibold tracking-[0.06em] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C18AFF] sm:px-7 sm:py-3.5"
              >
                {ACADEMY_CONFIG.hero.secondaryCta}
              </button>
            </div>

            <div
              className={`mt-6 flex flex-wrap items-center gap-x-5 gap-y-1.5 border-t border-white/10 pt-4 text-xs text-[#C8BFDC] sm:mt-7 sm:pt-5 ${
                revealed ? 'hero-enter-4' : 'opacity-0'
              }`}
            >
              <span>
                Instructor:{' '}
                <strong className="font-semibold text-white">
                  {ACADEMY_CONFIG.instructorName}
                </strong>
              </span>
              <a
                href={ACADEMY_CONFIG.phoneHref}
                className="tabular-nums font-semibold text-[#C18AFF] transition-colors hover:text-white"
              >
                {ACADEMY_CONFIG.phoneDisplay}
              </a>
            </div>
          </div>

          {/* Right Column: Continuous Seamless Glowing Violet Rain Dancer Video.
              Keep ancestors free of transform/will-change/opacity transitions so
              mix-blend-screen blends directly against the purple section gradient
              with zero visible rectangular backdrop box on any device. */}
          <div
            className={`relative flex items-center justify-center md:col-span-6 lg:col-span-7 ${
              revealed ? 'visible' : 'invisible'
            }`}
          >
            {/* Atmospheric lavender & magenta stage aura behind the dancer (zero CSS blur cost) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute h-[112%] w-[112%] max-w-[740px] rounded-full"
              style={{
                background:
                  'radial-gradient(circle at center, rgba(146,74,255,0.34) 0%, rgba(196,76,255,0.16) 32%, rgba(82,32,128,0.08) 54%, rgba(82,32,128,0) 76%)',
              }}
            />

            <div className="relative mx-auto w-full max-w-[270px] sm:max-w-[330px] md:max-w-[360px] lg:max-w-[460px] xl:max-w-[520px] 2xl:max-w-[580px] mix-blend-screen">
              <div
                className="relative aspect-[6/7] w-full overflow-hidden"
                style={{
                  WebkitMaskImage:
                    'radial-gradient(ellipse 72% 72% at 50% 48%, #000000 44%, rgba(0,0,0,0.78) 62%, rgba(0,0,0,0.22) 80%, transparent 94%)',
                  maskImage:
                    'radial-gradient(ellipse 72% 72% at 50% 48%, #000000 44%, rgba(0,0,0,0.78) 62%, rgba(0,0,0,0.22) 80%, transparent 94%)',
                }}
              >
                {revealed && !reduceMotion && !videoFailed ? (
                  <video
                    ref={videoRef}
                    src={heroVideoSrc}
                    poster={HERO_POSTER}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="auto"
                    disablePictureInPicture
                    disableRemotePlayback
                    controls={false}
                    onError={handleVideoError}
                    aria-label="Glowing contemporary dancer performing in the rain at STEP-N-RISE STUDIO"
                    className="h-full w-full object-cover object-center"
                  />
                ) : (
                  <img
                    src={HERO_POSTER}
                    alt="Glowing contemporary dancer performing in the rain at STEP-N-RISE STUDIO"
                    decoding="async"
                    className="h-full w-full object-cover object-center"
                  />
                )}
              </div>

              {/* Subtle violet ground reflection glow anchoring her feet (zero CSS blur cost) */}
              <div
                aria-hidden="true"
                className="pointer-events-none mx-auto -mt-12 h-20 w-[86%] rounded-full sm:-mt-16 sm:h-24"
                style={{
                  background:
                    'radial-gradient(ellipse at center, rgba(193,138,255,0.34) 0%, rgba(150,59,255,0.14) 40%, rgba(150,59,255,0) 70%)',
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
