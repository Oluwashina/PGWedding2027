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
        <div className="gifting__intro reveal">
          <p className="eyebrow eyebrow--light">Gifting</p>
          <h2>
            With <em>gratitude</em>
          </h2>
          <p className="section__lead">{gifting.message}</p>
          {gifting.registryUrl && (
            <a className="btn btn--light" href={gifting.registryUrl} target="_blank" rel="noreferrer">
              {gifting.registryLabel}
            </a>
          )}
        </div>

        <div className="bank reveal">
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
    </section>
  );
}
