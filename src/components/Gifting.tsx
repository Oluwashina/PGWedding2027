import { useState } from "react";
import { gifting } from "../content";

export default function Gifting() {
  const [copied, setCopied] = useState(false);
  const { bank, items } = gifting;

  async function copy() {
    try {
      await navigator.clipboard.writeText(bank.accountNumber);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable — ignore */
    }
  }

  return (
    <section className="section section--dark" id="gifting">
      <div className="container">
        <header className="section__head section__head--split reveal">
          <div>
            <p className="eyebrow eyebrow--light">Gifting</p>
            <h2>
              With <em>gratitude</em>
            </h2>
          </div>
          <div>
            <p className="section__lead">{gifting.message}</p>
            {gifting.registryUrl && (
              <a className="btn btn--light" href={gifting.registryUrl} target="_blank" rel="noreferrer">
                {gifting.registryLabel}
              </a>
            )}
          </div>
        </header>

        {items.length > 0 && (
          <div className="gifts reveal">
            <p className="gifts__title">{gifting.itemsTitle}</p>
            <div className="gifts__grid">
              {items.map((g) => (
                <article className="gift" key={g.id}>
                  {g.image && (
                    <div className="gift__img">
                      <img src={g.image} alt={g.title} loading="lazy" decoding="async" />
                    </div>
                  )}
                  <div className="gift__body">
                    <h3>{g.title}</h3>
                    <p>{g.note}</p>
                    <div className="gift__foot">
                      {g.price && <span className="gift__price">{g.price}</span>}
                      {g.url && (
                        <a className="gift__link" href={g.url} target="_blank" rel="noreferrer">
                          View gift <span aria-hidden>↗</span>
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        <div className="cash reveal">
          <div className="cash__text">
            <h3>{gifting.cashTitle}</h3>
            <p>{gifting.cashNote}</p>
          </div>

          <div className="bank">
            <p className="bank__label">Bank transfer</p>
            <p className="bank__name">{bank.bankName}</p>
            <p className="bank__acct">{bank.accountName}</p>
            <div className="bank__row">
              <span className="bank__num">{bank.accountNumber}</span>
              <button className="btn btn--line-light btn--small" onClick={copy}>
                {copied ? "Copied ✓" : "Copy number"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
