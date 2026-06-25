# src/components/

One `.astro` file per homepage section, plus shared primitives in `ui/`. Sections render in the order set by `src/pages/index.astro` — **that order is the conversion engine** (problem → science → proof → close), so don't reshuffle without checking [PRD §8](../../docs/PRD.md).

## Section components (live-site order)
| # | File | Section | Anchor |
|---|------|---------|--------|
| 1 | `Announcement.astro` | Pre-order bar | — |
| 2 | `Header.astro` | Sticky nav + CTA | — |
| 3 | `Hero.astro` | Headline, CTA, rating, pouch | `#top` |
| 4 | `Benefits.astro` | 4 benefit blocks | `#benefits` |
| 5 | `Formula.astro` | How it works | `#how-it-works` |
| 6 | `BuyBox.astro` | Buy panel (stubbed cart) | `#shop` |
| 7 | `Ingredients.astro` | 4-ingredient deep dive | `#ingredients` |
| 8 | `WhyAffron.astro` | Science / proof | `#science` |
| 9 | `Expert.astro` | Dr. Paria endorsement | — |
| 10 | `Comparison.astro` | Comparison table → cards | — |
| 11 | `SocialProof.astro` | Testimonials + videos | — |
| 12 | `ClosingCTA.astro` | Final CTA band | — |
| 13 | `FAQ.astro` | Accordion (native details) | `#faq` |
| 14 | `Reviews.astro` | Written reviews | `#reviews` |
| 15 | `Footer.astro` | Footer | — |

## ui/ primitives
- `Button.astro` — primary (orange/maroon) / secondary (outline). Renders `<a>` or `<button>`.
- `StarRating.astro` — accessible SVG stars (replaces JudgeMe).
- `Section.astro` — vertical rhythm + optional band + scroll-reveal wrapper.

## Conventions
- Pull copy from `../data/*.js`; don't inline strings that an editor might want to change.
- Use tokens from `../styles/tokens.css` for every color/space/font.
- Keep voice on-brand (calm, anti-hype) — see [docs/BRAND-VOICE.md](../../docs/BRAND-VOICE.md).
- Inline SVG icons only — no emoji.
