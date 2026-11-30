import { events, palette } from "../content";
import { downloadICS } from "../lib/utils";

export default function Schedule() {
  return (
    <section className="section" id="details">
      <div className="container">
        <header className="section__head section__head--split reveal">
          <div>
            <p className="eyebrow">The details</p>
            <h2>
              Where &amp; <em>when</em>
            </h2>
          </div>
          <p className="section__lead">Everything you need to celebrate with us on the day.</p>
        </header>

        <div className="events">
          {events.map((ev, idx) => (
            <article className="event reveal" key={ev.id}>
              <div className="event__title">
                {events.length > 1 && <span className="event__num">0{idx + 1}</span>}
                <h3>{ev.title}</h3>
              </div>

              <div className="event__col">
                <p className="event__label">Date &amp; time</p>
                <p>
                  {ev.dateLabel}
                  <br />
                  {ev.timeLabel}
                </p>
              </div>

              <div className="event__col">
                <p className="event__label">Venue</p>
                <p>
                  {ev.venue}
                  <br />
                  <span className="muted">{ev.address}</span>
                </p>
              </div>

              <div className="event__col">
                <p className="event__label">Dress code</p>
                <p>{ev.dress}</p>
                <div className="event__actions">
                  {ev.startISO && (
                    <button className="link" onClick={() => downloadICS(ev)}>
                      Add to calendar
                    </button>
                  )}
                  {ev.mapUrl && (
                    <a className="link" href={ev.mapUrl} target="_blank" rel="noreferrer">
                      Directions
                    </a>
                  )}
                </div>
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
