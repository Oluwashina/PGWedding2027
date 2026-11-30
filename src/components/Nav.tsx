import { useEffect, useState } from "react";
import { wedding } from "../content";

const links = [
  { id: "story", label: "Our Story" },
  { id: "gallery", label: "Gallery" },
  { id: "details", label: "Details" },
  { id: "rsvp", label: "RSVP" },
  { id: "gifting", label: "Gifts" },
  { id: "faq", label: "FAQ" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section currently in view.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    links.forEach((l) => {
      const el = document.getElementById(l.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className={`nav ${scrolled ? "nav--solid" : ""} ${open ? "nav--open" : ""}`}>
      <div className="nav__inner">
        <a href="#top" className="nav__logo" onClick={() => setOpen(false)} aria-label="Back to top">
          P<span>&amp;</span>G
        </a>

        <nav className="nav__links" aria-label="Primary">
          {links.map((l) => (
            <a key={l.id} href={`#${l.id}`} className={active === l.id ? "is-active" : ""}>
              {l.label}
            </a>
          ))}
        </nav>

        <a href="#rsvp" className="nav__cta">
          RSVP
        </a>

        <button
          className="nav__burger"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          <span />
          <span />
        </button>
      </div>

      <div className="nav__sheet" aria-hidden={!open}>
        {links.map((l, i) => (
          <a key={l.id} href={`#${l.id}`} onClick={() => setOpen(false)} style={{ transitionDelay: `${i * 45}ms` }}>
            {l.label}
          </a>
        ))}
        <p className="nav__sheet-tag">{wedding.hashtag}</p>
      </div>
    </header>
  );
}
