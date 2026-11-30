import { useEffect } from "react";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import Story from "./components/Story";
import Gallery from "./components/Gallery";
import Schedule from "./components/Schedule";
import Rsvp from "./components/Rsvp";
import Wishes from "./components/Wishes";
import Gifting from "./components/Gifting";
import Faq from "./components/Faq";
import Footer from "./components/Footer";

export default function App() {
  // Fade/slide elements in as they scroll into view.
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("in"));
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
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Story />
        <Gallery />
        <Schedule />
        <Rsvp />
        <Wishes />
        <Gifting />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
