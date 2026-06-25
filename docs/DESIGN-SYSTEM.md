# Brainies — Design System

> The authoritative look. Values here are mirrored 1:1 in [`src/styles/tokens.css`](../src/styles/tokens.css) as CSS variables. **Change values in `tokens.css`; keep this doc in sync.** Components must reference tokens, never raw hex.

## Colors

### Raw brand palette
| Token | Hex | Role |
|-------|-----|------|
| `--color-maroon` | `#660004` | Primary text, headings, secondary-button text/border, dark bands |
| `--color-cream` | `#FFFAF0` | Page background |
| `--color-white` | `#FFFFFF` | Cards / surfaces, CTA text (conditional) |
| `--color-peach` | `#F4D0B0` | Secondary surfaces, section bands, pills |
| `--color-orange` | `#FDAE4E` | Accent / primary CTA fill |

### Semantic tokens (what components use)
`--bg-page` (cream) · `--bg-surface` (white) · `--bg-band` (peach) · `--text-primary` (maroon) · `--text-muted` (maroon 70%) · `--accent` (orange) · `--text-on-accent` (**maroon**) · `--border-subtle` (maroon 12%) · `--focus-ring` (maroon).

### ⚠️ Contrast rule (locked)
White on orange `#FDAE4E` fails WCAG (~1.9:1). **Primary CTA text is maroon on orange** (`--text-on-accent: maroon`, ~7:1, passes AA). Do not switch CTA text to white without re-checking contrast.

## Typography
| Role | Font | Weights | Stack |
|------|------|---------|-------|
| Headings | **GT Alpina Standard** | 400 / 500 / 700 (+ italic) | `"GT Alpina", "Fraunces", Georgia, serif` |
| Body | **Inclusive Sans** | 400 / 500 / 700 | `"Inclusive Sans", system-ui, sans-serif` |

- **Font license:** GT Alpina is installed as **Trial** (`public/fonts/*-Trial.otf`, gitignored). Trial = local mockups only. Before public deploy: buy a GT Alpina web license **or** rely on the Fraunces fallback (already loaded via Google Fonts). The fallback chain makes this a one-token change.
- Body = Inclusive Sans + Fraunces are loaded via `<link>` in `Base.astro` (production-safe, free).

**Type scale:** `--text-xs 12` · `sm 14` · `base 16` · `lg 18` · `xl 24` · `2xl 32` · `3xl 48` · `hero clamp(40→64)`.
**Line-height:** body 1.6, headings 1.15. **Measure:** ~65ch.
**Weights:** headings 700, body 400, labels/medium 500.

## Spacing, shape, elevation
- **Spacing (4px base):** 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 (`--space-1`…`--space-24`).
- **Section rhythm:** `--section-y = clamp(64px, 9vw, 96px)`.
- **Radius:** 8px (buttons/cards), 6px (inputs/secondary).
- **Shadow:** `--shadow-card: 0 1px 3px rgba(102,0,4,.08)`; hover variant slightly deeper.
- **Container:** max 1200px; gutter `clamp(16px, 5vw, 48px)`.

## Buttons
- **Primary:** orange fill, maroon text, 8px radius, no shadow, min-height 44px. Hover darkens 12% toward maroon; active nudges 1px.
- **Secondary:** transparent fill, maroon text + 1px maroon border, 6px radius.

## Motion
- Micro-interactions `--dur 240ms` / `--dur-fast 180ms`, easing `cubic-bezier(0.16,1,0.3,1)`.
- Section reveal via scroll-driven `animation-timeline: view()`, with `@supports` + `prefers-reduced-motion` fallbacks that show content immediately.
- Animate transform/opacity only.

## Responsive
Breakpoints: **375 / 768 / 1024 / 1440**. Mobile-first. No horizontal scroll. The comparison table collapses to stacked cards ≤720px.

## Accessibility (AA, non-negotiable)
Contrast ≥ 4.5:1 body / 3:1 large · visible focus rings · skip link · sequential headings (one `<h1>` = hero) · alt text · `aria-label` on icon-only controls · native `<details>` for FAQ (keyboard) · reduced-motion respected · form labels + semantic inputs.

## Icons
Inline SVG only (Lucide-style paths), consistent stroke (1.75–2px). **No emoji as icons.**
