import { useEffect, useState } from "react";
import { heroPhotos, wedding } from "../content";
import Countdown from "./Countdown";

export default function Hero() {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setI((n) => (n + 1) % heroPhotos.length), 5200);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="hero" id="top">
      <div className="hero__glow" aria-hidden />
      <div className="hero__grain" aria-hidden />

      <div className="container hero__content">
        <p className="hero__eyebrow">{wedding.tagline}</p>
        <h1 className="sr-only">
          {wedding.bride} &amp; {wedding.groom} — {wedding.hashtag}
        </h1>

        <div className="hero__stage" aria-hidden>
          <p className="hero__name hero__name--left">{wedding.bride}</p>

          <div className="arch">
            <div className="arch__ring" aria-hidden />
            <div className="arch__frame">
              {heroPhotos.map((ph, idx) => (
                <img
                  key={ph.src}
                  src={ph.src}
                  alt={idx === i ? ph.alt : ""}
                  className={idx === i ? "is-on" : ""}
                  loading={idx === 0 ? "eager" : "lazy"}
                  decoding="async"
                />
              ))}
            </div>
            <span className="arch__amp" aria-hidden>
              &amp;
            </span>
          </div>

          <p className="hero__name hero__name--right">{wedding.groom}</p>
        </div>

        <p className="hero__tag">{wedding.hashtag}</p>

        <Countdown />

        <div className="hero__actions">
          <a href="#rsvp" className="btn btn--light">
            RSVP now
          </a>
          <a href="#details" className="btn btn--outline-light">
            Wedding details
          </a>
        </div>
      </div>

      <a href="#story" className="hero__scroll" aria-label="Scroll to our story">
        <span />
      </a>
    </section>
  );
}
