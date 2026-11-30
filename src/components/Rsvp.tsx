import { FormEvent, useState } from "react";
import { events } from "../content";
import { submitForm } from "../lib/utils";

type Status = "idle" | "sending" | "done" | "error";

export default function Rsvp() {
  const [attending, setAttending] = useState<"yes" | "no">("yes");
  const [picked, setPicked] = useState<string[]>(events.map((e) => e.id));
  const [status, setStatus] = useState<Status>("idle");

  const toggle = (id: string) =>
    setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setStatus("sending");
    try {
      await submitForm("rsvp", {
        name: fd.get("name"),
        email: fd.get("email"),
        phone: fd.get("phone"),
        attending,
        guests: attending === "yes" ? Number(fd.get("guests") || 1) : 0,
        events: attending === "yes" ? picked : [],
        notes: fd.get("notes"),
      });
      setStatus("done");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section className="section section--linen" id="rsvp">
      <div className="container rsvp">
        <div className="rsvp__intro reveal">
          <p className="eyebrow">RSVP</p>
          <h2>
            Will you <em>join us?</em>
          </h2>
          <p className="section__lead">
            Kindly let us know whether you can make it. Your response helps us plan every detail with love.
          </p>
          <div className="rsvp__photo shape-arch">
            <img src="/photos/p11-portrait-b.jpg" alt="Pelumi and Gbenga smiling together" loading="lazy" />
          </div>
        </div>

        <div className="card reveal">
          {status === "done" ? (
            <div className="success">
              <span className="success__mark">✓</span>
              <h3>{attending === "yes" ? "We can't wait to celebrate with you!" : "Thank you for letting us know"}</h3>
              <p>
                {attending === "yes"
                  ? "Your RSVP has been received. More details will follow soon."
                  : "You'll be missed. We'd still love a wish from you below."}
              </p>
              {import.meta.env.DEV && !import.meta.env.VITE_FORM_ENDPOINT && (
                <p className="muted small">Dev mode: saved to this browser only. Set VITE_FORM_ENDPOINT to collect real responses.</p>
              )}
            </div>
          ) : (
            <form onSubmit={onSubmit} className="form">
              <div className="segmented" role="radiogroup" aria-label="Attendance">
                <button
                  type="button"
                  role="radio"
                  aria-checked={attending === "yes"}
                  className={attending === "yes" ? "is-on" : ""}
                  onClick={() => setAttending("yes")}
                >
                  Joyfully accept
                </button>
                <button
                  type="button"
                  role="radio"
                  aria-checked={attending === "no"}
                  className={attending === "no" ? "is-on" : ""}
                  onClick={() => setAttending("no")}
                >
                  Regretfully decline
                </button>
              </div>

              <label className="field">
                <span>Full name</span>
                <input name="name" required autoComplete="name" placeholder="Your name" />
              </label>

              <div className="field-row">
                <label className="field">
                  <span>Email</span>
                  <input name="email" type="email" required autoComplete="email" placeholder="you@email.com" />
                </label>
                <label className="field">
                  <span>Phone / WhatsApp</span>
                  <input name="phone" type="tel" autoComplete="tel" placeholder="+234 …" />
                </label>
              </div>

              {attending === "yes" && (
                <>
                  <label className="field field--narrow">
                    <span>Number of guests (including you)</span>
                    <input name="guests" type="number" min={1} max={10} defaultValue={1} />
                  </label>

                  <fieldset className="field">
                    <legend>Events you'll attend</legend>
                    <div className="chips">
                      {events.map((ev) => (
                        <button
                          type="button"
                          key={ev.id}
                          className={`chip-btn ${picked.includes(ev.id) ? "is-on" : ""}`}
                          aria-pressed={picked.includes(ev.id)}
                          onClick={() => toggle(ev.id)}
                        >
                          {ev.title}
                        </button>
                      ))}
                    </div>
                  </fieldset>
                </>
              )}

              <label className="field">
                <span>Anything we should know? (optional)</span>
                <textarea name="notes" rows={3} placeholder="Dietary needs, travel plans, a note for us…" />
              </label>

              <button className="btn btn--dark btn--block" disabled={status === "sending"}>
                {status === "sending" ? "Sending…" : "Send RSVP"}
              </button>
              {status === "error" && <p className="form__error">Something went wrong — please try again.</p>}
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
