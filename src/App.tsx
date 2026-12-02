import { useEffect } from "react";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Intro from "./components/Intro";
import Story from "./components/Story";
import Gallery from "./components/Gallery";
import Schedule from "./components/Schedule";
import LiveStream from "./components/LiveStream";
import Rsvp from "./components/Rsvp";
import AsoEbi from "./components/AsoEbi";
import Gifting from "./components/Gifting";
import Wishes from "./components/Wishes";
import Faq from "./components/Faq";
import Footer from "./components/Footer";
import SiteMusic from "./components/SiteMusic";

export default function App() {
  // Fade/slide elements in as they scroll into view (including content loaded after mount).
  useEffect(() => {
    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll<HTMLElement>(".reveal").forEach((el) => el.classList.add("in"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" },
    );

    const boot = (roots: ParentNode[] = [document]) => {
      roots.forEach((root) => {
        root.querySelectorAll<HTMLElement>(".reveal:not(.in)").forEach((el) => io.observe(el));
      });
    };

    boot();

    const mo = new MutationObserver((mutations) => {
      const roots: ParentNode[] = [];
      mutations.forEach((m) =>
        m.addedNodes.forEach((node) => {
          if (node instanceof HTMLElement) roots.push(node);
        }),
      );
      if (roots.length) boot(roots);
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Intro />
        <Story />
        <Gallery />
        <Schedule />
        <LiveStream />
        <Rsvp />
        <AsoEbi />
        <Gifting />
        <Wishes />
        <Faq />
      </main>
      <Footer />
      <SiteMusic />
    </>
  );
}
