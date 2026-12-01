import { useState } from "react";
import { contact, wedding } from "../content";
import Logo from "./Logo";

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
      <Logo variant="footer" />
      <p className="footer__names">
        {wedding.bride} <em>&amp;</em> {wedding.groom}
      </p>
      <button className="footer__tag" onClick={copyTag} title="Copy hashtag">
        {copied ? "Hashtag copied ✓" : wedding.hashtag}
      </button>
      <p className="footer__small">
        Share your moments with {wedding.hashtag}
        {contact.whatsapp && (
          <>
            {" · "}
            <a href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noreferrer">
              WhatsApp us
            </a>
          </>
        )}
      </p>
      <p className="footer__small">With love · {wedding.dateLabel}</p>
    </footer>
  );
}
