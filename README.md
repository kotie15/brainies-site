# Brainies website

Static **Astro** marketing site for Brainies (SuperSaffron Daily Gummies) — a rebuild of https://mybrainies.com/ for **GitHub Pages**.

**New here? Read [CLAUDE.md](CLAUDE.md)** — it's the routing map for the whole repo. The build spec is in [docs/PRD.md](docs/PRD.md).

## Quick start
```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # → dist/
npm run preview
```

## Structure (short version)
- `src/pages/` — `/` (homepage) and `/contact`
- `src/components/` — the 15 homepage sections + `ui/` primitives
- `src/data/` — all editable copy/content
- `src/styles/` — `tokens.css` (design system), `global.css`, `fonts.css`
- `docs/` — PRD, design system, brand voice
- `.github/workflows/deploy.yml` — CI to GitHub Pages

## Status
Milestone **M1** complete: full 15-section homepage skeleton with real layout + design tokens and **placeholder** copy/images. Next: M3 pulls real copy/images from the live site.

## Before deploying
1. Set `site` + `base` in `astro.config.mjs` (repo vs custom domain).
2. Repo **Settings → Pages → Source = GitHub Actions**.
3. **Fonts:** secure a GT Alpina web license or confirm the Fraunces fallback — do **not** ship the trial fonts (they're gitignored). See [docs/DESIGN-SYSTEM.md](docs/DESIGN-SYSTEM.md).
