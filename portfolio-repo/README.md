# Suhruth Sai — Portfolio

Personal portfolio of **K. Suhruth Sai**, AI/ML engineer (B.Tech IT, MVSR Engineering College, 2023–2027).

Built with **React + TypeScript + Three.js + GSAP** on Vite.

**Live site:** https://suhruthsai.vercel.app

## Features
- **"Digital twin of me" hero**: a scanner line splits the portrait. One side is the real photo, the other a live dot-matrix twin with a glowing edge wireframe, and the line follows the cursor or a finger drag. On load, about 20,000 particles assemble the twin before the scanner sweeps it into the real photo. Clicking (or Enter/Space) rebuilds it. Replace `src/assets/portrait.webp` to change the photo.
- **No loading screen:** the page shows as soon as the display font is in (at most 0.7 s); the portrait's particle assembly is the intro.
- **Targeting-reticle custom cursor** that locks onto links and buttons (desktop only).
- **Scroll-scrubbed About statement**, where words light up as you scroll.
- **"What I do" panels** that expand on hover or tap.
- **Pinned horizontal project showcase** on desktop, falling back to a vertical stack on phones. Each project shows a
  screenshot from `public/shots/` (16:10, 1600×1000 WebP) beside its card.
- **Flight-path journey timeline** that draws itself as you scroll.
- Respects `prefers-reduced-motion`. Fully responsive.
- Link previews: `public/og-image.png` (1200×630) and `public/favicon.svg`. The URLs in `index.html`, `public/robots.txt`
  and `public/sitemap.xml` assume the site lives at `suhruthsai.vercel.app`, so update them if you move it.
- Résumé: `public/Suhruth_Sai_AI_ML_Engineer_Resume.pdf`. Replace the file (same name) to update it everywhere.

## Edit your details
All content lives in **`src/data/profile.ts`**: name, links, the hero's proof row, About stats, projects, services and timeline.
Each `proof` item links to a project card by its `code`, so keep the code in sync if you rename a project.
Empty values (such as `resume`) are hidden automatically.

A project with a `demo` URL gets a **Live demo** button on its card and on its screenshot.

Each project has a one-line `summary` and 3–4 `points`. Keep each point to about 150 characters: on desktop the
Work section is pinned to the screen, and longer cards stop fitting on 1280×720 laptops.

## Run locally
```bash
npm install
npm run dev        # http://localhost:5173 (this computer only)
npm run dev:lan    # also reachable from your phone on the same Wi-Fi; stop it when done
npm run build      # production build in dist/ (what Vercel serves)
npm run build:docs # optional: the whole site as one HTML file in docs/, for offline previews
```

## Deploy (Vercel)

The live site is a Vercel project. If it is connected to this GitHub repo, every push to `main` redeploys it
automatically. If it isn't, open the project on vercel.com → **Settings → Git** and connect the repo, with
**Root Directory** set to `portfolio-repo` (Vercel detects Vite: build `npm run build`, output `dist`).

## Credits
Design and code are original. The general idea of a 3D-avatar portfolio was inspired by
[Moncy Yohannan's portfolio](https://github.com/MoncyDev/Portfolio-Website). No code or assets from it are used.
