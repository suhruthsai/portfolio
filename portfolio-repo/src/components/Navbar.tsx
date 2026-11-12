import { useEffect, useState } from "react";
import { profile } from "../data/profile";

const LINKS = [
  ["About", "#about"],
  ["What I do", "#services"],
  ["Work", "#work"],
  ["Journey", "#journey"],
  ["Contact", "#contact"],
];

export default function Navbar() {
  const [time, setTime] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // phone menu: lock page scroll while open, close on Escape
  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", menuOpen);
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setMenuOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  useEffect(() => {
    const fmt = () =>
      setTime(new Date().toLocaleTimeString("en-GB", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit" }));
    fmt();
    const id = setInterval(fmt, 15000);
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { clearInterval(id); window.removeEventListener("scroll", onScroll); };
  }, []);

  // the sheet sits outside <header>: the header's backdrop-filter would otherwise clip a fixed child
  return (
    <>
      <header className={`nav ${scrolled || menuOpen ? "is-scrolled" : ""}`}>
        <a href="#top" className="nav-logo" aria-label="Back to top" onClick={() => setMenuOpen(false)}>
          {profile.initials}<span>.</span>
        </a>
        <nav className="nav-links mono" aria-label="Sections">
          {LINKS.map(([label, href]) => (
            <a key={href} href={href} className="hover-swap">
              <span data-text={label}>{label}</span>
            </a>
          ))}
        </nav>
        <span className="nav-time mono">HYD · {time} IST</span>
        <button
          className="nav-toggle mono"
          aria-expanded={menuOpen}
          aria-controls="nav-sheet"
          onClick={() => setMenuOpen((o) => !o)}
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
      </header>
      <nav id="nav-sheet" className={`nav-sheet ${menuOpen ? "is-open" : ""}`} aria-label="Sections" hidden={!menuOpen}>
        {LINKS.map(([label, href], i) => (
          <a key={href} href={href} onClick={() => setMenuOpen(false)}>
            <span className="mono">{String(i + 1).padStart(2, "0")}</span>{label}
          </a>
        ))}
      </nav>
    </>
  );
}
