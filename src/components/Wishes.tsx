import { FormEvent, useEffect, useMemo, useState } from "react";
import { wishesFeed } from "../content";
import { fetchApprovedWishes, submitForm, type PublicWish } from "../lib/utils";

type Status = "idle" | "sending" | "done" | "error";
type FeedStatus = "idle" | "loading" | "ready" | "error";

export default function Wishes() {
  const [status, setStatus] = useState<Status>("idle");
  const [count, setCount] = useState(0);
  const [feedStatus, setFeedStatus] = useState<FeedStatus>("idle");
  const [fromSheet, setFromSheet] = useState<PublicWish[]>([]);

  const endpoint = import.meta.env.VITE_FORM_ENDPOINT as string | undefined;

  useEffect(() => {
    if (!endpoint) {
      setFeedStatus("idle");
      return;
    }

    let cancelled = false;
    setFeedStatus("loading");

    (async () => {
      try {
        const rows = await fetchApprovedWishes(wishesFeed.limit);
        if (!cancelled) {
          setFromSheet(rows);
          setFeedStatus("ready");
        }
      } catch {
        if (!cancelled) setFeedStatus("error");
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [endpoint]);

  const wall = useMemo(() => {
    const seen = new Set<string>();
    const out: PublicWish[] = [];
    const add = (w: PublicWish) => {
      const key = `${w.name}\n${w.message}`;
      if (seen.has(key)) return;
      seen.add(key);
      out.push(w);
    };
    wishesFeed.pinned.forEach(add);
    fromSheet.forEach(add);
    return out;
  }, [fromSheet]);

  const hasWishes = wall.length > 0;

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);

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
              <p>
                Your wish has been sent. It means the world to us.
              </p>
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
              {import.meta.env.DEV && !endpoint && (
                <p className="muted small">Dev: wishes save to this browser only until VITE_FORM_ENDPOINT is set.</p>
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

              <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hp" />

              <button className="btn btn--solid" disabled={status === "sending"}>
                {status === "sending" ? "Sending…" : "Send wish"}
              </button>
              {status === "error" && <p className="form__error">Something went wrong — please try again.</p>}
            </form>
          )}
        </div>

        {feedStatus === "loading" && !hasWishes && <p className="wishes__feed-status muted reveal">Loading wishes…</p>}

        {feedStatus === "ready" && !hasWishes && endpoint && (
          <p className="wishes__feed-status muted small reveal">
            Wishes from guests appear here once they’re approved. Leave yours above — we read every one.
          </p>
        )}

        {hasWishes && (
          <div className="wall reveal in" aria-label="Wishes from our guests">
            <p className="wall__title eyebrow">From our guests</p>
            {wall.map((w, i) => (
              <figure className="wish" key={`${w.name}-${i}`}>
                <blockquote>{w.message}</blockquote>
                <figcaption>{w.name}</figcaption>
              </figure>
            ))}
          </div>
        )}

        {feedStatus === "error" && !hasWishes && wishesFeed.pinned.length === 0 && (
          <p className="wishes__feed-status muted small reveal">Couldn't load wishes right now. Try again later.</p>
        )}
      </div>
    </section>
  );
}