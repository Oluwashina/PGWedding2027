import { FormEvent, useState } from "react";
import { wishes } from "../content";
import { submitForm } from "../lib/utils";

type Status = "idle" | "sending" | "done" | "error";

export default function Wishes() {
  const [status, setStatus] = useState<Status>("idle");
  const [count, setCount] = useState(0);
  const hasWishes = wishes.length > 0;

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);

    // Honeypot: real guests never see or fill this field, bots usually do.
    if (fd.get("website")) {
      setStatus("done");
      return;
    }

    setStatus("sending");
    try {
      await submitForm("wish", {
        name: String(fd.get("name") ?? "").trim(),
        message: String(fd.get("message") ?? "").trim(),
      });
      setStatus("done");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section className="section section--tint" id="wishes">
      <div className={`container wishes ${hasWishes ? "" : "wishes--solo"}`}>
        <div className="wishes__form reveal">
          <p className="eyebrow">Well wishes</p>
          <h2>
            Leave us a <em>wish</em>
          </h2>
          <p className="section__lead">
            Whether you're celebrating in person or from afar, we'd love to hear from you. We read every message.
          </p>

          {status === "done" ? (
            <div className="notice wishes__done">
              <span className="notice__mark">✓</span>
              <h3>Thank you!</h3>
              <p>Your wish has been sent. It means the world to us.</p>
              <button
                type="button"
                className="link"
                onClick={() => {
                  setStatus("idle");
                  setCount(0);
                }}
              >
                Send another
              </button>
              {import.meta.env.DEV && !import.meta.env.VITE_FORM_ENDPOINT && (
                <p className="muted small">Dev mode: saved to this browser only. Set VITE_FORM_ENDPOINT to collect real wishes.</p>
              )}
            </div>
          ) : (
            <form onSubmit={onSubmit} className="form wishes__fields">
              <label className="field">
                <span>Your name</span>
                <input name="name" required maxLength={80} autoComplete="name" placeholder="Your name" />
              </label>

              <label className="field">
                <span>Your message</span>
                <textarea
                  name="message"
                  required
                  rows={4}
                  maxLength={400}
                  placeholder="Write something kind…"
                  onChange={(e) => setCount(e.target.value.length)}
                />
                <em className="field__count">{count} / 400</em>
              </label>

              {/* honeypot */}
              <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hp" />

              <button className="btn btn--solid" disabled={status === "sending"}>
                {status === "sending" ? "Sending…" : "Send wish"}
              </button>
              {status === "error" && <p className="form__error">Something went wrong — please try again.</p>}
            </form>
          )}
        </div>

        {hasWishes && (
          <div className="wall reveal" aria-label="Wishes from our guests">
            {wishes.map((w, i) => (
              <figure className="wish" key={`${w.name}-${i}`}>
                <blockquote>{w.message}</blockquote>
                <figcaption>{w.name}</figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
