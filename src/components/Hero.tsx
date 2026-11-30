import { useEffect, useState } from "react";
import { heroPhotos, wedding } from "../content";
import Countdown from "./Countdown";

export default function Hero() {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setI((n) => (n + 1) % heroPhotos.length), 6000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="hero" id="top">
      <div className="hero__copy">
        <p className="eyebrow">{wedding.tagline}</p>

        <h1 className="hero__names">
          <span className="sr-only">
            {wedding.bride} and {wedding.groom} — {wedding.hashtag}
          </span>
          <span aria-hidden>{wedding.bride}</span>
          <span aria-hidden>
            <em>&amp;</em> {wedding.groom}
          </span>
        </h1>

        <p className="hero__tag">{wedding.hashtag}</p>

        <Countdown />

        <div className="hero__actions">
          <a href="#rsvp" className="btn btn--solid">
            RSVP
          </a>
          <a href="#details" className="btn btn--line">
            Wedding details
          </a>
        </div>
      </div>

      <div className="hero__media">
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
        <div className="hero__dots" aria-hidden>
          {heroPhotos.map((ph, idx) => (
            <span key={ph.src} className={idx === i ? "is-on" : ""} />
          ))}
        </div>
      </div>
    </section>
  );
}
