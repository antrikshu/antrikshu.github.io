## Last updated
21 Aug 2026 — Cursor

## Done
- Live at https://antrikshu.github.io (Pages confirmed earlier; this restyle is local until push)
- Whole site restyled to the cream / charcoal / burnt-orange cosmic look (Romy Keane reference): grain, orbit rings, sun-circle portrait, pill CTAs, alternating cream/void sections
- Antriksh copy mapped in: hero pitch, about + stats, 4 services, skill bars + Playwright columns, 3 jobs as featured work, school, hire contact, orange CTA, footer
- Playwright skills still the only tool list; `npm run test:skills` green (3)
- Hero drop-in slot still reads `src/assets/hero/hero-hammer.{webm,gif,mp4}` inside the sun circle
- Root AWS/Java study PDFs and `.docx` gitignored (resume in `public/` stays)

## In progress
- Ludo.ai hammer animation needs an exported GIF / WebM / GLB from their account (screenshot only)

## Next
- Drop the Ludo export into `src/assets/hero/` as `hero-hammer.webm` (preferred) or `.gif` / `.mp4`, then rebuild
- If they send a `.glb`, wire Three.js — do not fake a 3D hammer
- Commit + push this cosmic restyle + Playwright suite when ready

## Decisions
- One look: cream paper + charcoal voids + terracotta. No light/dark toggle
- Skills is the only Playwright tool list
- No fake testimonials, no fake 3D knight, no Aligarh, no IAM tabs
- Study copies in this folder are not site assets
