import { FormEvent, useState } from "react";
import { events } from "../content";
import { submitForm } from "../lib/utils";

type Status = "idle" | "sending" | "done" | "error";
type Choice = "yes" | "no" | null;

export default function Rsvp() {
  const [choice, setChoice] = useState<Choice>(null);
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
        attending: "yes",
        guests: Number(fd.get("guests") || 1),
        events: picked,
        notes: fd.get("notes"),
      });
      setStatus("done");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section className="section section--tint" id="rsvp">
      <div className="container rsvp">
        <div className="rsvp__intro reveal">
          <p className="eyebrow">RSVP</p>
          <h2>
            Will you <em>join us?</em>
          </h2>
          <p className="section__lead">
            Kindly let us know whether you can make it. Your response helps us plan every detail with love.
          </p>
          <div className="rsvp__photo">
            <img src="/photos/p11-portrait-b.jpg" alt="Pelumi and Gbenga smiling together" loading="lazy" />
          </div>
        </div>

        <div className="panel reveal">
          {status === "done" ? (
            <div className="notice">
              <span className="notice__mark">✓</span>
              <h3>We can't wait to celebrate with you!</h3>
              <p>Your RSVP has been received. More details will follow soon.</p>
              {import.meta.env.DEV && !import.meta.env.VITE_FORM_ENDPOINT && (
                <p className="muted small">Dev mode: saved to this browser only. Set VITE_FORM_ENDPOINT to collect real responses.</p>
              )}
            </div>
          ) : (
            <>
              <div className="choice" role="radiogroup" aria-label="Will you attend?">
                <button
                  type="button"
                  role="radio"
                  aria-checked={choice === "yes"}
                  className={choice === "yes" ? "is-on" : ""}
                  onClick={() => setChoice("yes")}
                >
                  <strong>Joyfully accept</strong>
                  <span>I'll be there</span>
                </button>
                <button
                  type="button"
                  role="radio"
                  aria-checked={choice === "no"}
                  className={choice === "no" ? "is-on" : ""}
                  onClick={() => setChoice("no")}
                >
                  <strong>Regretfully decline</strong>
                  <span>I can't make it</span>
                </button>
              </div>

              {choice === null && <p className="muted small panel__hint">Choose one to continue.</p>}

              {choice === "no" && (
                <div className="notice notice--soft">
                  <h3>Thank you for letting us know</h3>
                  <p>
                    You'll be missed, and we're grateful for your love. There's nothing more you need to do.
                  </p>
                  <button type="button" className="link" onClick={() => setChoice("yes")}>
                    Changed your mind? Accept instead
                  </button>
                </div>
              )}

              {choice === "yes" && (
                <form onSubmit={onSubmit} className="form">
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

                  <label className="field field--narrow">
                    <span>Number of guests (including you)</span>
                    <input name="guests" type="number" min={1} max={10} defaultValue={1} />
                  </label>

                  {events.length > 1 && (
                  <fieldset className="field">
                    <legend>Events you'll attend</legend>
                    <div className="chips">
                      {events.map((ev) => (
                        <button
                          type="button"
                          key={ev.id}
                          className={`chip ${picked.includes(ev.id) ? "is-on" : ""}`}
                          aria-pressed={picked.includes(ev.id)}
                          onClick={() => toggle(ev.id)}
                        >
                          {ev.title}
                        </button>
                      ))}
                    </div>
                  </fieldset>
                  )}

                  <label className="field">
                    <span>Anything we should know? (optional)</span>
                    <textarea name="notes" rows={3} placeholder="Dietary needs, travel plans, a note for us…" />
                  </label>

                  <button className="btn btn--solid btn--block" disabled={status === "sending" || picked.length === 0}>
                    {status === "sending" ? "Sending…" : "Send RSVP"}
                  </button>
                  {status === "error" && <p className="form__error">Something went wrong — please try again.</p>}
                </form>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
