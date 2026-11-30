import { useCallback, useEffect, useRef, useState } from "react";
import { gallery } from "../content";

const PREVIEW = 8;

export default function Gallery() {
  const [open, setOpen] = useState<number | null>(null);
  const [all, setAll] = useState(false);
  const shown = all ? gallery : gallery.slice(0, PREVIEW);
  const touchX = useRef<number | null>(null);

  const go = useCallback((dir: 1 | -1) => {
    setOpen((cur) => (cur === null ? cur : (cur + dir + gallery.length) % gallery.length));
  }, []);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, go]);

  return (
    <section className="section section--tint" id="gallery">
      <div className="container">
        <header className="section__head section__head--split reveal">
          <div>
            <p className="eyebrow">Gallery</p>
            <h2>
              Moments we <em>love</em>
            </h2>
          </div>
          <p className="section__lead">From our pre-wedding shoot. Tap any photo to view it larger.</p>
        </header>

        <div className="grid">
          {shown.map((ph, idx) => (
            <button
              key={ph.src}
              className={`grid__item ${idx >= PREVIEW ? "grid__item--new" : ""}`}
              onClick={() => setOpen(idx)}
              aria-label={`Open photo ${idx + 1} of ${gallery.length}`}
            >
              <img src={ph.src} alt={ph.alt} loading="lazy" decoding="async" />
            </button>
          ))}
        </div>

        {gallery.length > PREVIEW && (
          <div className="center">
            <button className="btn btn--line" onClick={() => setAll((v) => !v)}>
              {all ? "Show fewer" : `View all ${gallery.length} photos`}
            </button>
          </div>
        )}
      </div>

      {open !== null && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
          onClick={() => setOpen(null)}
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
            touchX.current = null;
          }}
        >
          <button className="lightbox__close" onClick={() => setOpen(null)} aria-label="Close">
            ×
          </button>
          <button
            className="lightbox__nav lightbox__nav--prev"
            onClick={(e) => {
              e.stopPropagation();
              go(-1);
            }}
            aria-label="Previous photo"
          >
            ‹
          </button>
          <img
            key={open}
            src={gallery[open].src}
            alt={gallery[open].alt}
            className="lightbox__img"
            onClick={(e) => e.stopPropagation()}
          />
          <button
            className="lightbox__nav lightbox__nav--next"
            onClick={(e) => {
              e.stopPropagation();
              go(1);
            }}
            aria-label="Next photo"
          >
            ›
          </button>
          <p className="lightbox__count">
            {open + 1} / {gallery.length}
          </p>
        </div>
      )}
    </section>
  );
}
