import { useState } from "react";
import { contact, wedding } from "../content";

export default function Footer() {
  const [copied, setCopied] = useState(false);

  async function copyTag() {
    try {
      await navigator.clipboard.writeText(wedding.hashtag);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* ignore */
    }
  }

  return (
    <footer className="footer">
      <p className="footer__mono">
        P<span>&amp;</span>G
      </p>
      <p className="footer__names">
        {wedding.bride} &amp; {wedding.groom}
      </p>
      <button className="footer__tag" onClick={copyTag} title="Copy hashtag">
        {copied ? "Hashtag copied ✓" : wedding.hashtag}
      </button>
      <p className="footer__share">Share your moments with {wedding.hashtag}</p>
      {contact.whatsapp && (
        <a className="footer__link" href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noreferrer">
          Message us on WhatsApp
        </a>
      )}
      <p className="footer__small">With love · {wedding.dateLabel}</p>
    </footer>
  );
}
