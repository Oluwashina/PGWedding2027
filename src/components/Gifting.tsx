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
      <div className="container gifting">
        <div className="gifting__photo shape-pill reveal">
          <img src="/photos/p16-glasses.jpg" alt="Gbenga and Pelumi smiling" loading="lazy" />
        </div>

        <div className="gifting__body reveal">
          <p className="eyebrow eyebrow--light">Gifting</p>
          <h2>
            With <em>gratitude</em>
          </h2>
          <p className="lead-light">{gifting.message}</p>

          <div className="bank">
            <p className="bank__label">Bank transfer</p>
            <p className="bank__name">{bank.bankName}</p>
            <p className="bank__acct">{bank.accountName}</p>
            <div className="bank__row">
              <span className="bank__num">{bank.accountNumber}</span>
              <button className="btn btn--small btn--outline-light" onClick={copy}>
                {copied ? "Copied ✓" : "Copy"}
              </button>
            </div>
          </div>

          {gifting.registryUrl && (
            <a className="btn btn--light" href={gifting.registryUrl} target="_blank" rel="noreferrer">
              {gifting.registryLabel}
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
