import { useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Cursor from "./components/Cursor";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Work from "./components/Work";
import Timeline from "./components/Timeline";
import Contact from "./components/Contact";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [ready, setReady] = useState(false);

  // start the intro as soon as the display font is in (at most 0.7 s), so the big name never flashes in a fallback font
  useEffect(() => {
    let started = false;
    const start = () => { if (!started) { started = true; setReady(true); } };
    const fonts = (document as Document & { fonts?: FontFaceSet }).fonts;
    if (fonts) fonts.load('900 1em "Big Shoulders Display"').then(start, start);
    else start();
    const t = setTimeout(start, 700);
    return () => { started = true; clearTimeout(t); };
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("is-loading", !ready);
    if (ready) ScrollTrigger.refresh();
  }, [ready]);

  return (
    <>
      <Cursor />
      <Navbar />
      <main>
        <Hero ready={ready} />
        <About />
        <Services />
        <Work />
        <Timeline />
        <Contact />
      </main>
    </>
  );
}
