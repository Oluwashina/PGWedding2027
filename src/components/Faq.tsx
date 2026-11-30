import { faqs } from "../content";

export default function Faq() {
  return (
    <section className="section" id="faq">
      <div className="container container--narrow">
        <header className="section__head reveal">
          <p className="eyebrow">Questions</p>
          <h2>
            Good to <em>know</em>
          </h2>
        </header>

        <div className="faq reveal">
          {faqs.map((f) => (
            <details key={f.q}>
              <summary>
                {f.q}
                <span aria-hidden />
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
