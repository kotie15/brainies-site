# CLAUDE.md — Brainies site routing map

> **This is the navigation index for the whole repo.** It says where everything lives and what each piece does, so anyone (human or Claude) can route to the right file fast. Start here.

## What this project is
A static **Astro** marketing site for **Brainies** (SuperSaffron Daily Gummies) — a rebuild of the live Shopify long-form sales page at https://mybrainies.com/, deployable to **GitHub Pages**. One long homepage (15 sections) + a contact page. CTAs are **stubbed** (no checkout this phase).

Full rationale and spec: [docs/PRD.md](docs/PRD.md).

## Repo map

| Path | What it is | When to touch it |
|------|-----------|------------------|
| [brainies-site-context.md](brainies-site-context.md) | Original brand/site handoff (source of truth for "what exists today") | Read-only reference |
| [docs/PRD.md](docs/PRD.md) | **The build contract** — goals, scope, design system, 15-section spec, milestones | Before any structural change |
| [docs/DESIGN-SYSTEM.md](docs/DESIGN-SYSTEM.md) | Colors, type, spacing, buttons — mirrors `src/styles/tokens.css` | When changing the look |
| [docs/BRAND-VOICE.md](docs/BRAND-VOICE.md) | How copy should sound | When writing/editing copy |
| `src/styles/tokens.css` | **Design tokens in code** (CSS variables). Single source of truth for values | Change a color/space/font globally |
| `src/styles/global.css` | Resets + base element styles + layout helpers (`.container`, `.section`) | Global element defaults |
| `src/layouts/Base.astro` | HTML shell: `<head>`, meta, body-font `<link>`, **base-aware GT Alpina `@font-face`**, global CSS | Page-wide head/SEO, font wiring |
| `src/lib/links.js` | `href()` — base-aware link resolver so internal links work under the Pages sub-path | Internal `<a>` hrefs |
| `src/data/*.js` | **All editable copy & content** (site, benefits, ingredients, faq, reviews, comparison) | Change wording/content — no markup needed |
| `src/components/*.astro` | The 15 homepage sections, one file each (see table below) | Change a section's structure/style |
| `src/components/ui/*.astro` | Shared primitives: `Button`, `StarRating`, `Section` | Reused building blocks |
| `src/pages/index.astro` | Homepage — assembles the 15 sections in order | Reorder/add sections |
| `src/pages/contact.astro` | Contact page (stubbed form) | Contact page |
| `src/assets/images/` | Site images. Imported via `astro:assets` `<Image>` → auto-optimized to responsive **WebP** at build (16MB PNG → ~1.2MB shipped) | Add/replace imagery |
| `public/fonts/` | GT Alpina trial fonts — **gitignored, local only, not for deploy** | — |
| `astro.config.mjs` | `site`/`base` for GitHub Pages | Before deploy |
| `.github/workflows/deploy.yml` | CI → GitHub Pages | Deploy pipeline |

## The 15 homepage sections (order = conversion engine, do not reshuffle casually)
1. `Announcement` · 2. `Header` · 3. `Hero` (#top) · 4. `Benefits` (#benefits) · 5. `Formula` (#how-it-works) · 6. `BuyBox` (#shop) · 7. `Ingredients` (#ingredients) · 8. `WhyAffron` (#science) · 9. `Expert` · 10. `Comparison` · 11. `SocialProof` · 12. `ClosingCTA` · 13. `FAQ` (#faq) · 14. `Reviews` (#reviews) · 15. `Footer`

Each section maps 1:1 to `src/components/<Name>.astro`. Spec per section: [docs/PRD.md §8](docs/PRD.md).

## Commands
```bash
npm install      # once
npm run dev      # local dev at http://localhost:4321
npm run build    # static output → dist/
npm run preview  # preview the production build
```

## Conventions
- **Never hardcode colors/spacing/fonts** in components — reference tokens from `tokens.css`.
- **Copy lives in `src/data/`**, not in markup, so non-engineers can edit it.
- Each folder has a `README.md` explaining its purpose — read it before adding files.
- Status of copy/images: **placeholder** (M1). Real copy is scraped from the live site in M3.

## Key constraints / gotchas
- **Fonts:** headings use GT Alpina, but only **Trial** files are installed (local mockups only). A web license is required before public deploy, or the stack falls back to free **Fraunces**. See [docs/DESIGN-SYSTEM.md](docs/DESIGN-SYSTEM.md).
- **CTAs are stubbed** — primary CTA scrolls to `#shop`; "Add to Cart" is non-functional by design.
