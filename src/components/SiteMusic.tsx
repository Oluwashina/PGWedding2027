import { useCallback, useEffect, useRef, useState } from "react";
import { siteMusic } from "../content";

const STORAGE_KEY = "pg2027-music-playing";

function readSavedPlaying(): boolean {
  try {
    const v = sessionStorage.getItem(STORAGE_KEY);
    if (v === "0") return false;
    if (v === "1") return true;
  } catch {
    /* private mode */
  }
  return true;
}

export default function SiteMusic() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(readSavedPlaying);
  const [blocked, setBlocked] = useState(false);

  const persist = useCallback((on: boolean) => {
    try {
      sessionStorage.setItem(STORAGE_KEY, on ? "1" : "0");
    } catch {
      /* ignore */
    }
  }, []);

  const syncPlay = useCallback(
    async (on: boolean) => {
      const audio = audioRef.current;
      if (!audio) return;
      if (on) {
        try {
          await audio.play();
          setBlocked(false);
        } catch {
          setBlocked(true);
        }
      } else {
        audio.pause();
        setBlocked(false);
      }
    },
    [],
  );

  useEffect(() => {
    const audio = audioRef.current;
    if (audio) audio.volume = siteMusic.volume;
  }, []);

  useEffect(() => {
    if (!siteMusic.enabled) return;
    syncPlay(playing);
  }, [playing, syncPlay]);

  useEffect(() => {
    if (!siteMusic.enabled || !playing) return;

    const unlock = () => {
      void syncPlay(true);
    };
    window.addEventListener("pointerdown", unlock, { once: true });
    window.addEventListener("keydown", unlock, { once: true });
    return () => {
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
    };
  }, [playing, syncPlay]);

  if (!siteMusic.enabled) return null;

  const label = playing
    ? `Pause ${siteMusic.title} by ${siteMusic.artist}`
    : blocked
      ? `Play ${siteMusic.title} by ${siteMusic.artist} (tap to start)`
      : `Play ${siteMusic.title} by ${siteMusic.artist}`;

  function toggle() {
    const next = !playing;
    setPlaying(next);
    persist(next);
  }

  return (
    <>
      <audio
        ref={audioRef}
        src={siteMusic.src}
        loop={siteMusic.loop}
        preload="auto"
      />
      <button
        type="button"
        className={`music-fab ${playing ? "music-fab--on" : ""} ${blocked ? "music-fab--blocked" : ""}`}
        onClick={toggle}
        aria-pressed={playing}
        aria-label={label}
        title={`${siteMusic.title} — ${siteMusic.artist}`}
      >
        <span className="music-fab__icon" aria-hidden>
          {playing ? (
            <svg viewBox="0 0 24 24" focusable="false">
              <path
                d="M12 3v10.55a3.5 3.5 0 1 0 1.75 3.03V7h6V5H12V3z"
                fill="currentColor"
              />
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