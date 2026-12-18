# Portfolio — Yenaganti Vamshi Krishna

Static site, no build step.

```
index.html        page structure and text
css/style.css     all styling (dark theme, layout, responsive rules)
js/main.js        projects + skills data, animations (GSAP, Lenis), cursor, terminal, counters
js/hero3d.js      interactive 3D particle wave in the hero (Three.js)
assets/vamshi.jpg portrait
```

Libraries load from CDNs: GSAP 3.12.5 + ScrollTrigger, Lenis 1.1.13, Three.js r128, devicon icons, Google Fonts (Syne, Manrope, JetBrains Mono).

## Run locally
Open a terminal in this folder and run `python -m http.server 5173`, then visit http://localhost:5173.

## Deploy on Vercel
1. Push this folder to its own GitHub repo.
2. vercel.com → **Add New → Project** → import the repo → Framework preset **Other** → **Deploy**.
3. Optional: **Settings → Domains** to pick a name like `vamshi-krishna.vercel.app`.

Or from the CLI inside this folder: `npm i -g vercel` then `vercel --prod`.

## Editing
- Projects: `projects` array in `js/main.js` (name, text, points, tags, live/code links).
- Skills: `skills` array in `js/main.js`.
- Terminal lines: `termLines` in `js/main.js`. Rotating titles: `roles` in `js/main.js`.
- Everything else (hero, about, experience, coding stats, contact) is in `index.html`.
- Résumé link (Google Drive) appears 3 times in `index.html`; update all if it changes.
