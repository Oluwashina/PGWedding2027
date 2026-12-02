import { useCallback, useEffect, useRef, useState } from "react";
import { siteMusic, wedding } from "../content";

const STORAGE_PLAYING = "pg2027-music-playing";

function readSavedPlaying(): boolean {
  try {
    const v = sessionStorage.getItem(STORAGE_PLAYING);
    if (v === "0") return false;
    if (v === "1") return true;
  } catch {
    /* private mode */
  }
  return true;
}

function shouldGateOnLoad(wantsPlay: boolean) {
  return siteMusic.enabled && siteMusic.enterPrompt && wantsPlay;
}

export default function SiteMusic() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const enteredRef = useRef(false);
  const wantsPlayRef = useRef(readSavedPlaying());

  const [wantsPlay, setWantsPlay] = useState(wantsPlayRef.current);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showEnter, setShowEnter] = useState(() => shouldGateOnLoad(wantsPlayRef.current));

  const persistPlaying = useCallback((on: boolean) => {
    wantsPlayRef.current = on;
    try {
      sessionStorage.setItem(STORAGE_PLAYING, on ? "1" : "0");
    } catch {
      /* ignore */
    }
  }, []);

  /** Must run synchronously inside a user gesture (tap / click). */
  const playFromGesture = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || !wantsPlayRef.current) return;
    audio.volume = siteMusic.volume;
    const result = audio.play();
    if (result !== undefined) {
      void result.catch(() => {
        /* blocked or missing file */
      });
    }
  }, []);

  const pauseAudio = useCallback(() => {
    audioRef.current?.pause();
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);
    audio.volume = siteMusic.volume;

    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);
    return () => {
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
    };
  }, []);

  useEffect(() => {
    if (!siteMusic.enabled) return;
    if (showEnter || !wantsPlay) return;

    const audio = audioRef.current;
    if (!audio) return;

    let cancelled = false;

    const tryAutoplay = () => {
      if (cancelled) return;
      audio.volume = siteMusic.volume;
      void audio.play().catch(() => {
        /* expected when no prior gesture */
      });
    };

    tryAutoplay();
    audio.addEventListener("canplay", tryAutoplay);
    return () => {
      cancelled = true;
      audio.removeEventListener("canplay", tryAutoplay);
    };
  }, [showEnter, wantsPlay]);

  useEffect(() => {
    if (!siteMusic.enabled || showEnter) return;

    if (!wantsPlay) {
      pauseAudio();
      return;
    }

    const resume = () => {
      if (!wantsPlayRef.current || isPlaying) return;
      playFromGesture();
    };

    window.addEventListener("pointerdown", resume, { once: true, capture: true });
    window.addEventListener("keydown", resume, { once: true, capture: true });
    return () => {
      window.removeEventListener("pointerdown", resume, { capture: true });
      window.removeEventListener("keydown", resume, { capture: true });
    };
  }, [showEnter, wantsPlay, isPlaying, pauseAudio, playFromGesture]);

  useEffect(() => {
    document.documentElement.classList.toggle("music-enter-open", showEnter);
    return () => document.documentElement.classList.remove("music-enter-open");
  }, [showEnter]);

  if (!siteMusic.enabled) return null;

  function dismissEnterAndPlay() {
    enteredRef.current = true;
    setShowEnter(false);
    playFromGesture();
  }

  function toggle() {
    const next = !wantsPlay;
    setWantsPlay(next);
    persistPlaying(next);
    if (next) {
      playFromGesture();
    } else {
      pauseAudio();
    }
  }

  const label = isPlaying
    ? `Pause ${siteMusic.title} by ${siteMusic.artist}`
    : `Play ${siteMusic.title} by ${siteMusic.artist}`;

  return (
    <>
      <audio ref={audioRef} src={siteMusic.src} loop={siteMusic.loop} preload="auto" playsInline />

      {showEnter ? (
        <button
          type="button"
          className="music-enter reveal in"
          onPointerDown={(e) => {
            if (e.pointerType === "mouse" && e.button !== 0) return;
            dismissEnterAndPlay();
          }}
          aria-label={`Enter site and play ${siteMusic.title} by ${siteMusic.artist}`}
        >
          <p className="music-enter__eyebrow">{wedding.hashtag}</p>
          <p className="music-enter__names">
            {wedding.bride} <em>&amp;</em> {wedding.groom}
          </p>
          <p className="music-enter__hint">{siteMusic.enterHint}</p>
          <p className="music-enter__track">
            {siteMusic.title} · {siteMusic.artist}
          </p>
        </button>
      ) : null}

      <button
        type="button"
        className={`music-fab ${isPlaying ? "music-fab--on" : ""} ${wantsPlay && !isPlaying ? "music-fab--blocked" : ""}`}
        onClick={toggle}
        aria-pressed={isPlaying}
        aria-label={label}
        title={`${siteMusic.title} — ${siteMusic.artist}`}
      >
        <span className="music-fab__icon" aria-hidden>
          {isPlaying ? (
            <svg viewBox="0 0 24 24" focusable="false">
              <path d="M12 3v10.55a3.5 3.5 0 1 0 1.75 3.03V7h6V5H12V3z" fill="currentColor" />
              <path
                d="M15.5 19.5c.8-.45 1.5-1.2 1.5-2.5s-.7-2.05-1.5-2.5"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                fill="none"
              />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" focusable="false">
              <path d="M12 3v10.55a3.5 3.5 0 1 0 1.75 3.03V7h6V5H12V3z" fill="currentColor" opacity="0.45" />
              <path d="M5 5l14 14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          )}
        </span>
        <span className="music-fab__meta">
          <span className="music-fab__title">{siteMusic.title}</span>
          <span className="music-fab__artist">{siteMusic.artist}</span>
        </span>
      </button>
    </>
  );
}