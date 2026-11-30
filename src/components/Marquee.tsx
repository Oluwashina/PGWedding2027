import { wedding } from "../content";

export default function Marquee() {
  const item = (
    <>
      <span>{wedding.hashtag}</span>
      <i aria-hidden>✦</i>
      <span>
        {wedding.bride} &amp; {wedding.groom}
      </span>
      <i aria-hidden>✦</i>
      <span>{wedding.dateLabel}</span>
      <i aria-hidden>✦</i>
    </>
  );

  return (
    <div className="marquee" aria-hidden>
      <div className="marquee__track">
        {Array.from({ length: 8 }).map((_, n) => (
          <div className="marquee__item" key={n}>
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}
