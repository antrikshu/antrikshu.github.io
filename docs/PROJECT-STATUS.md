## Last updated
21 Aug 2026 — Cursor

## Done
- Live restyle pushed `d1f5fec` → https://antrikshu.github.io (GitHub Pages deploy on main)
- Cream / charcoal / burnt-orange cosmic look: grain, orbit rings, sun-circle portrait, pill CTAs
- Antriksh copy mapped in: hero pitch, about + stats, 4 services, skill bars + Playwright columns, 3 jobs as featured work, school, hire contact, orange CTA, footer
- Playwright `npm run test:skills` green (3) and in the repo
- Hero drop-in slot: `src/assets/hero/hero-hammer.{webm,gif,mp4}` inside the sun circle
- New ChatGPT portraits in use: orange sun (`bg-sun.jpg`) in the hero, B&W front (`bg-front.jpg`) in About, city-sunglasses (`bg-city.jpg`) in Skills
- Whole-page watermark at **5% opacity** (fixed background) — not the old `bg-portrait.png`
- Root AWS/Java study PDFs and `.docx` gitignored (resume in `public/` stays)

## In progress
- Ludo.ai hammer animation needs an exported GIF / WebM / GLB from their account (screenshot only)

## Next
- Confirm Pages after this deploy
- Drop the Ludo export into `src/assets/hero/` as `hero-hammer.webm` (preferred) or `.gif` / `.mp4`, then rebuild
- If they send a `.glb`, wire Three.js — do not fake a 3D hammer

## Decisions
- One look: cream paper + charcoal voids + terracotta. No light/dark toggle
- Skills is the only Playwright tool list
- No fake testimonials, no fake 3D knight, no Aligarh, no IAM tabs
- Study copies in this folder are not site assets
