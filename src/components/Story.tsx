import { story } from "../content";

export default function Story() {
  return (
    <section className="section" id="story">
      <div className="container">
        <header className="section__head reveal">
          <p className="eyebrow">Our story</p>
          <h2>
            Two people, <em>one</em> beautiful beginning
          </h2>
        </header>

        <div className="story">
          {story.map((s, idx) => (
            <article key={s.title} className={`story__row ${idx % 2 ? "story__row--flip" : ""}`}>
              <div className={`story__photo reveal ${idx % 2 ? "shape-pill" : "shape-arch"}`}>
                <img src={s.photo.src} alt={s.photo.alt} loading="lazy" decoding="async" />
              </div>
              <div className="story__text reveal">
                <span className="story__num">0{idx + 1}</span>
                <p className="eyebrow">{s.label}</p>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
