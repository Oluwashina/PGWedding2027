import { events, palette } from "../content";
import { downloadICS } from "../lib/utils";

export default function Schedule() {
  return (
    <section className="section" id="details">
      <div className="container">
        <header className="section__head reveal">
          <p className="eyebrow">The details</p>
          <h2>
            Where &amp; <em>when</em>
          </h2>
          <p className="section__lead">Everything you need to celebrate with us. We'll update this as plans are confirmed.</p>
        </header>

        <div className="events">
          {events.map((ev, idx) => (
            <article className="event reveal" key={ev.id} style={{ transitionDelay: `${idx * 90}ms` }}>
              <span className="event__num">0{idx + 1}</span>
              <h3>{ev.title}</h3>

              <dl>
                <div>
                  <dt>Date &amp; time</dt>
                  <dd>
                    {ev.dateLabel}
                    <br />
                    {ev.timeLabel}
                  </dd>
                </div>
                <div>
                  <dt>Venue</dt>
                  <dd>
                    {ev.venue}
                    <br />
                    <span className="muted">{ev.address}</span>
                  </dd>
                </div>
                <div>
                  <dt>Dress code</dt>
                  <dd>{ev.dress}</dd>
                </div>
              </dl>

              <div className="event__actions">
                {ev.startISO && (
                  <button className="btn btn--small btn--dark" onClick={() => downloadICS(ev)}>
                    Add to calendar
                  </button>
                )}
                {ev.mapUrl && (
                  <a className="btn btn--small btn--ghost" href={ev.mapUrl} target="_blank" rel="noreferrer">
                    Get directions
                  </a>
                )}
                {!ev.startISO && !ev.mapUrl && <span className="chip">Details coming soon</span>}
              </div>
            </article>
          ))}
        </div>

        <div className="palette reveal">
          <p className="eyebrow">Colours of the day</p>
          <ul>
            {palette.map((c) => (
              <li key={c.name}>
                <span style={{ background: c.hex }} />
                {c.name}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
