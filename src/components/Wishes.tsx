import { FormEvent, useState } from "react";
import { wishes } from "../content";
import { submitForm } from "../lib/utils";

export default function Wishes() {
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setStatus("sending");
    try {
      await submitForm("wish", { name: fd.get("name"), message: fd.get("message") });
      setStatus("done");
      e.currentTarget.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <section className="section" id="wishes">
      <div className="container">
        <header className="section__head reveal">
          <p className="eyebrow">Well wishes</p>
          <h2>
            Leave us a <em>note</em>
          </h2>
          <p className="section__lead">A prayer, a memory, some advice — we'll treasure every word.</p>
        </header>

        {wishes.length > 0 && (
          <div className="wishes reveal">
            {wishes.map((w, i) => (
              <figure key={i}>
                <blockquote>“{w.message}”</blockquote>
                <figcaption>— {w.name}</figcaption>
              </figure>
            ))}
          </div>
        )}

        <div className="card card--narrow reveal">
          {status === "done" ? (
            <div className="success">
              <span className="success__mark">♡</span>
              <h3>Thank you!</h3>
              <p>Your message means the world to us.</p>
              <button className="btn btn--small btn--ghost" onClick={() => setStatus("idle")}>
                Send another
              </button>
            </div>
          ) : (
            <form className="form" onSubmit={onSubmit}>
              <label className="field">
                <span>Your name</span>
                <input name="name" required placeholder="Your name" />
              </label>
              <label className="field">
                <span>Your message</span>
                <textarea name="message" rows={4} required placeholder="Write something for Pelumi & Gbenga…" />
              </label>
              <button className="btn btn--dark btn--block" disabled={status === "sending"}>
                {status === "sending" ? "Sending…" : "Post my wish"}
              </button>
              {status === "error" && <p className="form__error">Something went wrong — please try again.</p>}
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
