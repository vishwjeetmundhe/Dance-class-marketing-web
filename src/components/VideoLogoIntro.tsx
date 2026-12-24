import { useEffect, useRef, useState } from 'react';
import { Play } from 'lucide-react';

interface VideoLogoIntroProps {
  visible: boolean;
  onComplete: () => void;
}

const VIDEO_SRC_DESKTOP = './assets/aistudio/final_og_super_hd.mp4';
const VIDEO_SRC_MOBILE = './assets/aistudio/final_og_mobile.mp4';
const EXIT_FADE_MS = 780;
const AMBIENT_DRAW_INTERVAL_MS = 42; // ~24fps matching source video cadence
const STALL_RECOVERY_MS = 18000;

function pickInitialIntroSource(): string {
  if (typeof window === 'undefined') return VIDEO_SRC_DESKTOP;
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
  return lowData || isMobileViewport ? VIDEO_SRC_MOBILE : VIDEO_SRC_DESKTOP;
}

/**
 * Production-ready mandatory full-screen video intro controller.
 * - Plays automatically on every fresh load, refresh, and new tab (no localStorage/sessionStorage bypass).
 * - Serves a lightweight 720p mobile master (4.3MB) on phones / slow links and full 1080p (13.8MB) on desktops.
 * - Throttles the mobile ambient reflection canvas to ~24fps to protect battery & GPU on low-end devices.
 * - Keeps the homepage hidden until actual video `ended` fires, with safe stall/error recovery.
 */
export function VideoLogoIntro({ visible, onComplete }: VideoLogoIntroProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const ambientCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const ambientCtxRef = useRef<CanvasRenderingContext2D | null>(null);
  const showAmbientRef = useRef(false);
  const lastAmbientDrawRef = useRef(0);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const hasFinishedRef = useRef(false);
  const exitTimerRef = useRef<number | null>(null);
  const stallTimerRef = useRef<number | null>(null);
  const lastTimeRef = useRef(-1);
  const rafRef = useRef<number>(0);
  const triedFallbackRef = useRef(false);

  const [videoSrc, setVideoSrc] = useState<string>(() =>
    pickInitialIntroSource()
  );
  const [isReady, setIsReady] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isBuffering, setIsBuffering] = useState(true);
  const [needsInteraction, setNeedsInteraction] = useState(false);
  const [loadError, setLoadError] = useState(false);
  const [isStalled, setIsStalled] = useState(false);
  const [isExiting, setIsExiting] = useState(false);

  const triggerExit = () => {
    if (hasFinishedRef.current) return;
    hasFinishedRef.current = true;
    setIsExiting(true);

    if (exitTimerRef.current !== null) {
      window.clearTimeout(exitTimerRef.current);
    }
    exitTimerRef.current = window.setTimeout(() => {
      onCompleteRef.current();
    }, EXIT_FADE_MS);
  };

  useEffect(() => {
    if (!visible) return;

    hasFinishedRef.current = false;
    lastTimeRef.current = -1;
    lastAmbientDrawRef.current = 0;
    setIsExiting(false);
    setIsReady(false);
    setIsPlaying(false);
    setIsBuffering(true);
    setNeedsInteraction(false);
    setLoadError(false);
    setIsStalled(false);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const video = videoRef.current;
    if (!video) return;

    const canvasEl = ambientCanvasRef.current;
    ambientCtxRef.current = canvasEl
      ? canvasEl.getContext('2d', { alpha: false })
      : null;

    video.muted = true;
    video.volume = 0;
    if (video.currentTime > 0) {
      try {
        video.currentTime = 0;
      } catch {
        // Ignore seek before metadata loaded
      }
    }

    const resetStallTimer = () => {
      if (stallTimerRef.current !== null) {
        window.clearTimeout(stallTimerRef.current);
      }
      if (!hasFinishedRef.current) {
        stallTimerRef.current = window.setTimeout(() => {
          if (!hasFinishedRef.current && video.readyState < 3) {
            setIsStalled(true);
            setIsBuffering(false);
          }
        }, STALL_RECOVERY_MS);
      }
    };
    resetStallTimer();

    const startPlayback = async () => {
      if (hasFinishedRef.current) return;
      try {
        await video.play();
        setIsPlaying(true);
        setNeedsInteraction(false);
        setIsBuffering(false);
        setIsStalled(false);
      } catch {
        setNeedsInteraction(true);
        setIsBuffering(false);
      }
    };

    const updateAmbientVisibility = () => {
      const canvas = ambientCanvasRef.current;
      showAmbientRef.current = canvas
        ? window.getComputedStyle(canvas).display !== 'none'
        : false;
    };
    updateAmbientVisibility();
    window.addEventListener('resize', updateAmbientVisibility, {
      passive: true,
    });
    window.addEventListener('orientationchange', updateAmbientVisibility, {
      passive: true,
    });

    const drawAmbientFrame = (force = false) => {
      if (!showAmbientRef.current || document.hidden) return;
      const now = performance.now();
      if (!force && now - lastAmbientDrawRef.current < AMBIENT_DRAW_INTERVAL_MS) {
        return;
      }
      const canvas = ambientCanvasRef.current;
      const ctx = ambientCtxRef.current;
      if (!canvas || !ctx || video.readyState < 2) return;
      try {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        lastAmbientDrawRef.current = now;
      } catch {
        // Ignore transient decode errors during seek/load
      }
    };

    const handleLoadedData = () => {
      setIsReady(true);
      setIsStalled(false);
      resetStallTimer();
      drawAmbientFrame(true);
      if (video.paused && !hasFinishedRef.current) {
        void startPlayback();
      }
    };

    const handleCanPlay = () => {
      setIsReady(true);
      setIsBuffering(false);
      setIsStalled(false);
      resetStallTimer();
      drawAmbientFrame(true);
      void startPlayback();
    };

    const handleWaiting = () => {
      if (!hasFinishedRef.current) {
        setIsBuffering(true);
        resetStallTimer();
      }
    };

    const handlePlaying = () => {
      setIsReady(true);
      setIsPlaying(true);
      setIsBuffering(false);
      setNeedsInteraction(false);
      setIsStalled(false);
      resetStallTimer();
      drawAmbientFrame(true);
    };

    const handleEnded = () => {
      triggerExit();
    };

    const handleError = () => {
      if (!triedFallbackRef.current && videoSrc === VIDEO_SRC_MOBILE) {
        triedFallbackRef.current = true;
        setVideoSrc(VIDEO_SRC_DESKTOP);
        return;
      }
      setLoadError(true);
      setIsBuffering(false);
    };

    const syncPlayback = () => {
      rafRef.current = 0;
      if (document.hidden || hasFinishedRef.current) return;
      if (video.currentTime !== lastTimeRef.current) {
        lastTimeRef.current = video.currentTime;
        if (video.currentTime > 0 && stallTimerRef.current !== null) {
          window.clearTimeout(stallTimerRef.current);
          stallTimerRef.current = null;
        }
      }
      if (!video.paused && video.readyState >= 2) {
        drawAmbientFrame(false);
      }
      rafRef.current = window.requestAnimationFrame(syncPlayback);
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        if (rafRef.current) {
          window.cancelAnimationFrame(rafRef.current);
          rafRef.current = 0;
        }
      } else if (!hasFinishedRef.current && !rafRef.current) {
        rafRef.current = window.requestAnimationFrame(syncPlayback);
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);
    rafRef.current = window.requestAnimationFrame(syncPlayback);

    video.addEventListener('loadeddata', handleLoadedData);
    video.addEventListener('canplay', handleCanPlay);
    video.addEventListener('waiting', handleWaiting);
    video.addEventListener('stalled', handleWaiting);
    video.addEventListener('playing', handlePlaying);
    video.addEventListener('ended', handleEnded);
    video.addEventListener('error', handleError);

    if (video.readyState >= 2) {
      setIsReady(true);
      setIsBuffering(false);
      drawAmbientFrame(true);
      void startPlayback();
    } else if (video.networkState === HTMLMediaElement.NETWORK_EMPTY) {
      video.load();
    }

    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('resize', updateAmbientVisibility);
      window.removeEventListener('orientationchange', updateAmbientVisibility);
      if (rafRef.current) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = 0;
      }
      if (exitTimerRef.current !== null) {
        window.clearTimeout(exitTimerRef.current);
        exitTimerRef.current = null;
      }
      if (stallTimerRef.current !== null) {
        window.clearTimeout(stallTimerRef.current);
        stallTimerRef.current = null;
      }
      video.removeEventListener('loadeddata', handleLoadedData);
      video.removeEventListener('canplay', handleCanPlay);
      video.removeEventListener('waiting', handleWaiting);
      video.removeEventListener('stalled', handleWaiting);
      video.removeEventListener('playing', handlePlaying);
      video.removeEventListener('ended', handleEnded);
      video.removeEventListener('error', handleError);
      video.pause();
      ambientCtxRef.current = null;
      if (hasFinishedRef.current) {
        // Release hardware video decoder buffers immediately on low-RAM Android devices
        video.removeAttribute('src');
        video.load();
      }
    };
  }, [visible, videoSrc]);

  const handleManualPlay = async () => {
    const video = videoRef.current;
    if (!video) return;
    try {
      await video.play();
      setIsPlaying(true);
      setNeedsInteraction(false);
      setIsStalled(false);
    } catch {
      setNeedsInteraction(true);
    }
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="STEP-N-RISE STUDIO opening animation"
      aria-modal="true"
      className={`intro-video-overlay transition-[opacity,transform] duration-[780ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isExiting
          ? 'pointer-events-none scale-[1.03] opacity-0'
          : 'scale-100 opacity-100'
      }`}
    >
      {/* Soft ambient silver-obsidian glow strictly on letterboxed portrait viewports */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 85% 42% at 50% 50%, rgba(160, 175, 200, 0.08) 0%, rgba(20, 22, 28, 0.04) 48%, rgba(0, 0, 0, 0) 78%)',
        }}
      />

      {/* Live ambient chrome mirror strictly on mobile/portrait/letterboxed viewports (hidden on desktop) */}
      <canvas
        ref={ambientCanvasRef}
        width={96}
        height={54}
        aria-hidden="true"
        className={`intro-ambient-mirror transition-opacity duration-500 ${
          isReady || isPlaying ? 'opacity-95' : 'opacity-0'
        }`}
      />

      {/* Responsive Media Frame — matches exact video proportions across mobile, tablet, desktop & ultrawide */}
      <div className="intro-video-frame">
        <video
          ref={videoRef}
          src={videoSrc}
          muted
          autoPlay
          playsInline
          preload="auto"
          disablePictureInPicture
          disableRemotePlayback
          controls={false}
          className={`intro-video-media transition-opacity duration-300 ${
            isReady || isPlaying ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Feathered obsidian cinema vignette anchored inside the video frame (desktop/contain only) */}
        <div
          aria-hidden="true"
          className="intro-frame-vignette pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 94% 90% at 50% 50%, rgba(0,0,0,0) 66%, rgba(0,0,0,0.42) 89%, rgba(0,0,0,0.88) 100%)',
          }}
        />
      </div>

      {/* Subtle silver micro-pulse loader ONLY while initially buffering */}
      {isBuffering && !loadError && !needsInteraction && !isStalled && (
        <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center bg-black/35">
          <div className="h-9 w-9 animate-spin rounded-full border border-white/15 border-t-white/90" />
        </div>
      )}

      {/* Tap-to-play prompt only if browser blocks muted autoplay */}
      {needsInteraction && !loadError && (
        <button
          type="button"
          onClick={handleManualPlay}
          className="absolute z-20 flex cursor-pointer items-center gap-3 rounded-full border border-white/28 bg-black/80 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.24em] text-white backdrop-blur-sm transition-[transform,border-color] duration-200 hover:scale-105 hover:border-white"
        >
          <Play className="h-4 w-4 fill-white" />
          Play Intro
        </button>
      )}

      {/* Graceful recovery only if video asset fails or stalls on a very slow connection */}
      {(loadError || isStalled) && (
        <div className="absolute z-20 flex flex-col items-center gap-4 px-6 text-center">
          <p className="font-display text-3xl font-bold tracking-[0.14em] text-white">
            STEP-N-RISE STUDIO
          </p>
          <button
            type="button"
            onClick={triggerExit}
            className="cursor-pointer rounded-full border border-white/28 bg-white/10 px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.22em] text-white transition-colors hover:bg-white/20"
          >
            Enter Studio
          </button>
        </div>
      )}
    </div>
  );
}
