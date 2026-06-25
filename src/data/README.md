# src/data/

**All editable copy and content lives here** — plain JS objects/arrays, no markup. Edit these to change wording without touching components.

| File | Feeds | Holds |
|------|-------|-------|
| `site.js` | global + Hero/Header/Footer/Closing | brand, price, nav, CTA, announcement, hero copy, flavors, guarantee, SEO defaults |
| `benefits.js` | `Benefits.astro` (§4) | 4 benefit blocks (icon + title + blurb) |
| `ingredients.js` | `Ingredients.astro` (§7) | 4 ingredients (name + nickname + explainer) |
| `faq.js` | `FAQ.astro` (§13) | 8 Q&A items |
| `reviews.js` | `SocialProof.astro` (§11) + `Reviews.astro` (§14) | rating summary, testimonials, written reviews |
| `comparison.js` | `Comparison.astro` (§10) | columns + feature rows (true/false grid) |

## Notes
- Copy here is **on-brand placeholder** (M1). It will be replaced with the **real wording scraped from mybrainies.com** in M3.
- Keep the **anti-hype, calm** voice — see [docs/BRAND-VOICE.md](../../docs/BRAND-VOICE.md).
- `icon` fields use Lucide-style names mapped to inline SVG inside the component.
- Names/quotes in `reviews.js` are placeholders — swap for **approved real reviews** before launch.
