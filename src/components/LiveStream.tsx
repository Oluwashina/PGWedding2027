import { useState } from "react";
import { events, liveStream, wedding } from "../content";

function youtubeEmbed(url: string) {
  const match = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|live\/|embed\/))([\w-]{11})/);
  return match ? `https://www.youtube.com/embed/${match[1]}` : null;
}

export default function LiveStream() {
  const url = liveStream.youtubeUrl.trim();
  const embed = url ? youtubeEmbed(url) : null;
  const timeLabel = events[0]?.timeLabel ?? "12 noon";
  const [copied, setCopied] = useState(false);

  async function copyLink() {
    if (!url) return;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable */
    }
  }

  return (
    <section className="section" id="live">
      <div className="container">
        <header className="section__head section__head--split reveal">
          <div>
            <p className="eyebrow">{liveStream.eyebrow}</p>
            <h2>
              Join us <em>online</em>
            </h2>
          </div>
          <p className="section__lead">{liveStream.lead}</p>
        </header>

        <article className="live-pass reveal">
          <div className="live-pass__aside" aria-hidden>
            <span className="live-pass__ring">
              <svg viewBox="0 0 24 24" focusable="false">
                <path d="M9.5 7.4v9.2c0 .5.6.8 1 .5l7.5-4.6c.4-.3.4-.9 0-1.2l-7.5-4.6c-.4-.3-1 .1-1 .7z" fill="currentColor" />
              </svg>
            </span>
            <span className="live-pass__signal">
              <span className="live-pass__pulse" />
              {url ? "Stream ready" : "Broadcast"}
            </span>
          </div>

          <div className="live-pass__main">
            <div className="live-pass__intro">
              <p className="live-pass__kicker">{liveStream.cardKicker}</p>
              <h3 className="live-pass__title">{liveStream.cardTitle}</h3>
            </div>

            <dl className="live-pass__meta">
              <div>
                <dt>Date</dt>
                <dd>{wedding.dateLabel}</dd>
              </div>
              <div>
                <dt>Time</dt>
                <dd>{timeLabel}</dd>
              </div>
              <div>
                <dt>Watch on</dt>
                <dd>YouTube</dd>
              </div>
            </dl>

            {url ? (
              liveStream.readyNote ? (
                <p className="live-pass__ready-note">{liveStream.readyNote}</p>
              ) : null
            ) : (
              <div className="live-pass__pending">
                <p>{liveStream.placeholder}</p>
                <span className="chip chip--static">{liveStream.statusLabel}</span>
              </div>
            )}
          </div>
        </article>

        {url && embed ? (
          <>
            <div className="live-pass__screen reveal">
              <iframe
                src={embed}
                title="Pelumi and Gbenga wedding live stream"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
            <p className="live-pass__foot reveal">
              <a className="link" href={url} target="_blank" rel="noreferrer">
                {liveStream.buttonLabel} <span aria-hidden>↗</span>
              </a>
              <span className="live-pass__foot-sep" aria-hidden>
                ·
              </span>
              <button type="button" className="link link--btn" onClick={copyLink}>
                {copied ? "Link copied" : "Copy link"}
              </button>
            </p>
          </>
        ) : url ? (
          <div className="live-pass__fallback reveal">
            <a className="btn btn--solid" href={url} target="_blank" rel="noreferrer">
              {liveStream.buttonLabel} <span aria-hidden>↗</span>
            </a>
            <button type="button" className="btn btn--small btn--line" onClick={copyLink}>
              {copied ? "Copied ✓" : "Copy link"}
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}