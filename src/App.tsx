import { useEffect } from "react";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Intro from "./components/Intro";
import Story from "./components/Story";
import Gallery from "./components/Gallery";
import Schedule from "./components/Schedule";
import Rsvp from "./components/Rsvp";
import AsoEbi from "./components/AsoEbi";
import Gifting from "./components/Gifting";
import Wishes from "./components/Wishes";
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
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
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
        <Rsvp />
        <AsoEbi />
        <Gifting />
        <Wishes />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
