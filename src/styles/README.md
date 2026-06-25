# src/styles/

Global styling. Component-specific styles live in each `.astro` file's `<style>` block; this folder is the shared foundation.

| File | Purpose |
|------|---------|
| `tokens.css` | **Design system in code** — all CSS variables (colors, type, spacing, radius, shadow, motion). The single source of truth for values; mirrors [docs/DESIGN-SYSTEM.md](../../docs/DESIGN-SYSTEM.md). |
| `global.css` | Resets, base element styles (body/headings/links), reduced-motion rules, and layout helpers (`.container`, `.section`, `.eyebrow`, `.skip-link`, `.visually-hidden`). Imports `tokens.css`. |

Fonts: GT Alpina's `@font-face` is injected (base-aware) in `Base.astro` because the trial files live under the GitHub Pages sub-path; body fonts (Inclusive Sans + Fraunces) load via `<link>` in `Base.astro`.

**Rule:** change a value once in `tokens.css` and it propagates everywhere. Never hardcode hex/px in components.
