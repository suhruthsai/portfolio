import { useEffect, useRef } from "react";
import type { MouseEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Portrait from "./Portrait";
import { profile, proof, projectAnchor } from "../data/profile";

function Letters({ text }: { text: string }) {
  // per-letter spans are visual only; the <h1> carries the name for screen readers
  return (
    <span aria-hidden="true">
      {text.split("").map((ch, i) => (
        <span className="ch" key={i}><span>{ch}</span></span>
      ))}
    </span>
  );
}

// On desktop the Work section scrolls sideways, so a plain #anchor can't reach the later cards:
// scroll to the point where that card has slid into view instead. Phones and reduced motion
// get a normal vertical stack (no "work-track" trigger), where the link's own #anchor works.
function goToProject(e: MouseEvent<HTMLAnchorElement>, code: string) {
  const st = ScrollTrigger.getById("work-track");
  const card = document.getElementById(projectAnchor(code));
  const track = card?.parentElement;
  if (!st || !card || !track) return;
  e.preventDefault();
  const pad = parseFloat(getComputedStyle(track).paddingLeft) || 0;
  const offset = card.getBoundingClientRect().left - track.getBoundingClientRect().left - pad;
  const span = st.end - st.start; // equals the sideways distance the track travels
  const progress = span > 0 ? Math.min(1, Math.max(0, offset / span)) : 0;
  window.scrollTo({ top: st.start + progress * span, behavior: "smooth" });
}

export default function Hero({ ready }: { ready: boolean }) {
  const ref = useRef<HTMLElement>(null);

  // intro sequence once the display font is ready (skipped for reduced motion)
  useEffect(() => {
    if (!ready || !ref.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
      tl.from(".hero-name .ch > span", { yPercent: 110, duration: 0.9, stagger: 0.03 })
        .from(".hero-kicker, .hero-role, .hero-tagline, .hero-ctas, .hero-proof li, .hero-meta > *", {
          y: 24, opacity: 0, duration: 0.7, stagger: 0.06,
        }, "-=0.8");
    }, ref);
    return () => ctx.revert();
  }, [ready]);

  return (
    <section className="hero" id="top" ref={ref}>
      <div className="hero-grid">
        <div className="hero-copy">
          <p className="hero-kicker mono"><i className="pulse" /> {profile.status}</p>
          <h1 className="hero-name" aria-label={profile.fullName}>
            <span className="line"><Letters text={profile.firstName} /></span>
            <span className="line outline"><Letters text={profile.lastName} /></span>
          </h1>
          <p className="hero-role">{profile.role}</p>
          <p className="hero-tagline">{profile.tagline}</p>
          <div className="hero-ctas">
            <a className="btn btn-solid" href="#work">See my work</a>
            {profile.links.resume ? (
              <a className="btn" href={profile.links.resume} target="_blank" rel="noopener">Résumé ↗</a>
            ) : (
              <a className="btn" href="#contact">Get in touch</a>
            )}
          </div>
          <ul className="hero-proof" aria-label="Highlights">
            {proof.map((p) => (
              <li key={p.code}>
                <a href={`#${projectAnchor(p.code)}`} onClick={(e) => goToProject(e, p.code)}>
                  <span className="proof-value">{p.value}</span>
                  <span className="proof-label">{p.label}</span>
                  <span className="proof-name mono">{p.name} <span aria-hidden="true">→</span></span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="hero-stage">
          <Portrait src={profile.photo} ready={ready} alt={`Portrait of ${profile.fullName}`} />
        </div>
      </div>

      <div className="hero-meta mono">
        <span>17.39°N 78.49°E</span>
        <span>{profile.location}</span>
        <span>B.Tech IT · 2027</span>
        <a href="#about" className="scroll-cue">Scroll <i /></a>
      </div>
    </section>
  );
}
