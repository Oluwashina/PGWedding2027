import { asoEbi, contact } from "../content";

export default function AsoEbi() {
  const orderUrl = asoEbi.orderUrl || (contact.whatsapp ? `https://wa.me/${contact.whatsapp}` : "");

  return (
    <section className="section" id="asoebi">
      <div className="container asoebi">
        <div className="asoebi__intro reveal">
          <p className="eyebrow">Aso ebi</p>
          <h2>
            Wear our <em>colours</em>
          </h2>
          <p className="section__lead">{asoEbi.lead}</p>

          <ol className="steps">
            {asoEbi.steps.map((s, i) => (
              <li key={s.title}>
                <span>0{i + 1}</span>
                <div>
                  <strong>{s.title}</strong>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>

          <p className="muted small">{asoEbi.deadline}</p>
        </div>

        <div className="sets">
          {asoEbi.sets.map((set, idx) => (
            <article className="set reveal" key={set.id} style={{ transitionDelay: `${idx * 90}ms` }}>
              <div className="set__swatch" style={{ ["--swatch" as string]: set.colour }} aria-hidden />
              <div className="set__body">
                <h3>{set.title}</h3>
                <p className="muted">{set.fabric}</p>
                <p className="set__price">{set.price}</p>
                {orderUrl ? (
                  <a className="btn btn--solid btn--small" href={orderUrl} target="_blank" rel="noreferrer">
                    {asoEbi.orderLabel}
                  </a>
                ) : (
                  <span className="chip chip--static">Ordering opens soon</span>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
