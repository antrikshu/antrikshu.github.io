## Last updated
18 Dec 2026 — Claude Code

## Done
- Live restyle pushed `d1f5fec` → https://antrikshu.github.io (GitHub Pages deploy on main)
- Cream / charcoal / burnt-orange cosmic look: grain, orbit rings, sun-circle portrait, pill CTAs
- New ChatGPT portraits in use: orange sun (`bg-sun.jpg`) in the hero, B&W front (`bg-front.jpg`) in About, city-sunglasses (`bg-city.jpg`) in Skills
- Whole-page watermark at **5% opacity** (fixed background) — not the old `bg-portrait.png`
- Root AWS/Java study PDFs and `.docx` gitignored (resume in `public/` stays)
- **Repositioned to IAM.** Title, hero, intro, hiring line, process, skill bars, skill groups, services, learning track and `index.html` title + meta description all moved from "Cloud Support" to AWS IAM / identity and access management
- **QA + Playwright track dropped from the site.** The `playwright` data object is now `iam` (Identities / Policies / Access); the third skill group is "Identity & access"; no Playwright, Selenium, Java, TestNG or RestAssured anywhere in `src/` or `index.html`
- Hero line is now "The access queue / was always the job." — the support-floor-to-identity bridge
- `npm run test:skills` green (5), including a new test that fails if any dropped QA term reappears on the page

## In progress
- Ludo.ai hammer animation needs an exported GIF / WebM / GLB from their account (screenshot only)

## Next
- Confirm Pages after this deploy
- Drop the Ludo export into `src/assets/hero/` as `hero-hammer.webm` (preferred) or `.gif` / `.mp4`, then rebuild
- If they send a `.glb`, wire Three.js — do not fake a 3D hammer
- Resume PDF in `public/` still says Cloud Support; it needs the same IAM pass
- Skill-bar percentages are self-assessed — Antriksh to confirm "Access troubleshooting 80" and "AWS IAM 55" read honestly

## Decisions
- One look: cream paper + charcoal voids + terracotta. No light/dark toggle
- Skills is the only tool list, and it is IAM now; QA is answer-if-asked in interview, not site copy
- No fake testimonials, no fake 3D knight, no Aligarh, no IAM tabs (restructured the existing groups instead)
- Playwright stays as the test runner. That is build tooling, not an advertised skill
- No AWS certification claimed anywhere; capstone stays labelled a study build
- Study copies in this folder are not site assets
