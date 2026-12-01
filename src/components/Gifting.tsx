import { useState } from "react";
import { gifting } from "../content";

export default function Gifting() {
  const [copied, setCopied] = useState(false);
  const { bank } = gifting;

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
          <p className="section__lead">{gifting.message}</p>
        </header>

        <div className="gifting__grid reveal">
          <div className="registry">
            <p className="bank__label">{gifting.registryTitle}</p>
            <p className="registry__note">{gifting.registryNote}</p>
            {gifting.registryUrl ? (
              <a className="btn btn--light" href={gifting.registryUrl} target="_blank" rel="noreferrer">
                {gifting.registryLabel} <span aria-hidden>↗</span>
              </a>
            ) : (
              <span className="chip chip--static chip--on-dark">Wishlist link coming soon</span>
            )}
          </div>

          <div className="bank">
            <p className="bank__label">{gifting.cashTitle}</p>
            <p className="registry__note registry__note--tight">{gifting.cashNote}</p>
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