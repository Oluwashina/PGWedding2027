import { story } from "../content";

export default function Story() {
  return (
    <section className="section" id="story">
      <div className="container">
        <header className="section__head reveal">
          <p className="eyebrow">Our story</p>
          <h2>
            Two people, <em>one</em> beginning
          </h2>
        </header>

        <div className="story">
          {story.map((s, idx) => (
            <article key={s.title} className="story__item reveal" style={{ transitionDelay: `${idx * 90}ms` }}>
              <div className="story__photo">
                <img src={s.photo.src} alt={s.photo.alt} loading="lazy" decoding="async" />
              </div>
              <p className="story__label">
                <span>0{idx + 1}</span> {s.label}
              </p>
              <h3>{s.title}</h3>
              {s.text.split("\n\n").map((para, i) => (
                <p key={i} className="story__text">
                  {para}
                </p>
              ))}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
