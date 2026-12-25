// Work: on desktop the section pins and the project cards travel sideways
// as you scroll; on phones it falls back to a vertical stack.
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { projects, projectAnchor, type Project } from "../data/profile";

const shot = (p: Project) => (
  <img src={p.image} alt={p.imageAlt ?? `Screenshot of ${p.name}`} loading="lazy" decoding="async" width={1600} height={1000} />
);

export default function Work() {
  const ref = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
      const el = track.current!;
      const dist = () => el.scrollWidth - window.innerWidth + 64;
      gsap.to(el, {
        x: () => -dist(),
        ease: "none",
        scrollTrigger: {
          id: "work-track", // the hero's proof links look this up to reach a card
          trigger: ref.current,
          start: "top top",
          end: () => "+=" + dist(),
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });
      gsap.to(".work-progress i", {
        scaleX: 1, ease: "none",
        scrollTrigger: { trigger: ref.current, start: "top top", end: () => "+=" + dist(), scrub: true },
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section className="section work" id="work" ref={ref}>
      <div className="wrap work-head">
        <div className="sec-head">
          <p className="eyebrow mono">Selected work</p>
          <h2 className="sec-title">Mission <em>log.</em></h2>
        </div>
        <div className="work-progress" aria-hidden="true"><i /></div>
      </div>

      <div className="work-track" ref={track}>
        {projects.map((p, i) => (
          <div className="project" key={p.code} id={projectAnchor(p.code)}>
            {p.image && (
              <figure className="shot">
                {p.demo ? (
                  <a href={p.demo} target="_blank" rel="noopener" aria-label={`Open live demo of ${p.name}`}>
                    {shot(p)}
                    <span className="shot-demo mono">Open live demo ↗</span>
                  </a>
                ) : shot(p)}
              </figure>
            )}
            <article className="card" data-hover>
              <div className="card-top mono">
                <span>{String(i + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}</span>
                <span className="card-status">{p.status}</span>
              </div>
              <div className="card-main">
                <div className="card-code">{p.code}</div>
                <h3>{p.name}</h3>
                <p className="card-kind mono">{p.kind}</p>
                <p className="card-sum">{p.summary}</p>
              </div>
              <ul className="card-points">
                {p.points.map((pt) => <li key={pt}>{pt}</li>)}
              </ul>
              <div className="card-foot">
                {p.team && <span className="mono">{p.team}</span>}
                <span className="card-links">
                  {p.demo && (
                    <a className="card-link card-demo mono" href={p.demo} target="_blank" rel="noopener" aria-label={`Live demo of ${p.name}`}>
                      Live demo ↗
                    </a>
                  )}
                  {p.link && (
                    <a className="card-link mono" href={p.link} target="_blank" rel="noopener">
                      View code ↗
                    </a>
                  )}
                </span>
              </div>
            </article>
          </div>
        ))}
      </div>
    </section>
  );
}
