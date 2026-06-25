# Brainies — Product Requirements Document (PRD)

> **Product:** Marketing website for Brainies (SuperSaffron Daily Gummies)
> **Goal of this doc:** Specify the rebuild precisely enough that the new site is a near-exact replica of the live page at https://mybrainies.com/ — same structure, story, and warm wellness look — but as a fast static site deployable on GitHub Pages.
> **Authored with:** the `ui-ux-pro-max` UI/UX design skill (pattern, UX rules, type/color guidance) layered over the brand's authoritative visual identity.
> **Source of truth for "what exists today":** [brainies-site-context.md](../brainies-site-context.md)
> **Last updated:** 2026-06-24

---

## 1. Decisions locked (from kickoff)

| Decision | Choice | Notes |
|----------|--------|-------|
| Tech stack | **Astro** (static output) | Component-per-section, near-zero JS, trivial GitHub Pages deploy |
| Buy / CTA behavior | **Stubbed for now** | Buttons are styled and present but non-functional; primary CTA scrolls to the buy box. Easy to later point at a real checkout |
| Build scope (first pass) | **Full homepage** | All ~15 sections + a simple contact page |
| Hosting | **GitHub Pages** | Static `dist/` output via GitHub Actions |
| Design intelligence | **ui-ux-pro-max** skill (installed globally) | Pattern: *Scroll-Triggered Storytelling*; full UX/accessibility rule set applied |

---

## 2. Product overview

### 2.1 What it is
A single-product, direct-to-consumer (DTC) **long-form sales page**. The homepage carries the entire pitch from hero to FAQ to reviews. There is one supporting **contact page**. Functionally: one landing page + one contact page — not a multi-page site.

**The page is the product.** Long-form storytelling from problem → science → proof is the whole conversion engine. This is the single most load-bearing principle in this document.

### 2.2 The product being sold
- **Name:** SuperSaffron Daily Gummies
- **Price:** $79.00 USD
- **Offers:** 30-day supply or 90-day supply · one-time or subscribe · quantity discount ("Buy 2 Save 5%")
- **Guarantee:** 30-day guarantee
- **Status:** Pre-order; shipping starts May 25th
- **Core promise:** Calm and clarity for high-pressure people. Tagline: *"Calm for People who Can't Afford to Slow Down."*
- **Mechanism:** Two Affron gummies a day → less stress, sharper focus, brighter mood, no crash, no capsules.
- **Hero ingredient:** Affron, a clinical-grade saffron extract (28 mg daily dose).

### 2.3 Goals
1. Recreate the live page's structure, copy intent, and warm premium feel almost exactly.
2. Ship a fast, accessible, responsive static site that scores well on Core Web Vitals.
3. Make the codebase easy for a non-engineer to edit (centralized content, documented folders).
4. Deploy cleanly to GitHub Pages.

### 2.4 Non-goals (this phase)
- No live cart, checkout, subscriptions, or accounts (those were native Shopify features).
- No CMS. Content lives in editable data/markdown files in the repo.
- No JudgeMe or third-party review widget integration — reviews are rendered from static data.
- No search, no login.

### 2.5 Success criteria
- Visual + structural parity with the live page on desktop and mobile (side-by-side believable as "the same brand, rebuilt").
- Lighthouse: Performance ≥ 95, Accessibility ≥ 95, Best Practices ≥ 95 on the homepage.
- WCAG 2.1 AA: text contrast ≥ 4.5:1, visible focus states, full keyboard nav, reduced-motion respected.
- No horizontal scroll at 375 px; readable at 375 / 768 / 1024 / 1440.
- A non-technical editor can change headline/price/FAQ copy without touching component code.

---

## 3. Audience & positioning

- **Who:** Overwhelmed but capable, high-pressure adults (founders, professionals, creatives, parents) who want calm and focus without sedation or jitters.
- **Mindset:** Skeptical of supplement hype; persuaded by clear science + proof.
- **Positioning:** Calm-but-capable. Anti-hype ("The Antidote to Brain Supplement Hype"). Benefit-led headlines, science-backed body.
- **What earns the $79:** the science + proof stack — Affron, PubMed backing, Dr. Paria endorsement, 4.9★ reviews, comparison table.

---

## 4. Brand voice (authoritative)

- Calm, grounded, reassuring. Speaks to overwhelmed but capable people.
- Science-backed but plain-spoken. Clinical ingredients explained in everyday language ("GABA is your brain's natural off switch for racing thoughts").
- Anti-hype. Confident without shouting.
- Benefit-led in headlines (calm, focus, brighter mood), science underneath.
- Light, human, low-jargon.

**Copy do/don't**
- DO: short declarative sentences; concrete sensory benefit; honest hedging ("most people feel it within…").
- DON'T: exclamation-heavy hype, miracle claims, fear-mongering, jargon walls.

> Full voice guidance lives in `docs/BRAND-VOICE.md` and is mirrored into `src/components/_COMPONENTS.md` for build-time reference.

---

## 5. Visual identity / design system

The live site's identity is the source of truth. The `ui-ux-pro-max` skill confirmed the direction (warm, serif-over-sans, scroll-storytelling) and supplied the UX guardrails; brand values below **override** any generic palette the skill suggested.

### 5.1 Color tokens
| Token | Value | Role |
|-------|-------|------|
| `--color-maroon` | `#660004` | Primary brand text, headings, secondary button text/border |
| `--color-cream` | `#FFFAF0` | Page background |
| `--color-white` | `#FFFFFF` | Card/surface background, CTA text |
| `--color-peach` | `#F4D0B0` | Secondary surfaces, section banding, soft fills |
| `--color-orange` | `#FDAE4E` | Accent / primary CTA fill |
| `--color-cta-text` | `#FFFFFF` | Text on primary CTA |

**Contrast notes (must verify in build):**
- Maroon `#660004` on cream `#FFFAF0` → ~13:1 ✓ (body + headings safe).
- White text on orange `#FDAE4E` may **fail** 4.5:1 for normal text. **Rule:** primary CTA text uses maroon `#660004` on orange, OR white only at large/bold (≥ 24px/700) sizes — verify each instance. Document the chosen approach in `DESIGN-SYSTEM.md`.

### 5.2 Typography
| Role | Live site | Build plan | Notes |
|------|-----------|-----------|-------|
| Headings | GT Alpina (serif) | **GT Alpina Standard** for local design; **production license TBD** | User has GT Alpina **Trial** files installed (`~/Library/Fonts/GT-Alpina-*-Trial.otf`). Trial = mockups only, **NOT licensed for public deploy**. Use locally to match exactly; before launch either (a) buy a GT Alpina web license to self-host, or (b) swap to **Fraunces** (free Google Fonts variable serif, closest match). See §18 Q1. |
| Body | Inclusive Sans (sans) | **Inclusive Sans** (Google Fonts — free) | Exact match; available free, production-safe |

> **Font fallback strategy in code:** define the heading stack so it degrades cleanly — `font-family: "GT Alpina", "Fraunces", Georgia, serif;` — so switching the production font is a one-line token change, not a refactor.

- Type scale: `12 · 14 · 16 · 18 · 24 · 32 · 48 · 64` (clamp for fluid hero).
- Body 16px min on mobile, line-height 1.5–1.75, measure 60–75 chars desktop / 35–60 mobile.
- Weight hierarchy: headings 600–700, body 400, labels 500.
- `font-display: swap`; preload only the critical heading weight.

### 5.3 Spacing, shape, effects
- Base spacing unit **4px**; section rhythm tiers `16 / 24 / 32 / 48 / 64`.
- Border radius **6–8px** (cards, inputs, buttons).
- Elevation: one soft shadow token for cards (`0 1px 3px rgba(102,0,4,.08)`); avoid random shadow values.
- Overall feel: warm, soft, premium-but-approachable wellness. Light scheme only (no dark mode this phase).

### 5.4 Buttons
- **Primary:** orange `#FDAE4E` fill, ~8px radius, no shadow, text per contrast rule in 5.1. Hover: subtle darken + 150–300ms transition. `cursor: pointer`. Min height 44px.
- **Secondary:** transparent fill, maroon `#660004` text + 1px maroon border, ~6px radius.
- All interactive elements: visible focus ring (2–4px), pressed feedback, no layout shift on state change.

### 5.5 Icons & imagery
- SVG icons only (Lucide/Heroicons) — **never emoji as icons**.
- Consistent icon family, stroke, and size tokens.
- Images: WebP/AVIF, explicit width/height or aspect-ratio (avoid CLS), lazy-load below the fold, eager-load hero.

---

## 6. Information architecture & routes

| Page | Route | Purpose |
|------|-------|---------|
| Home (sales page) | `/` | The full pitch — primary page |
| Contact | `/contact` | Simple contact page |

Header nav links are **anchor jumps** to homepage sections (Shop, Benefits, FAQ) plus Contact, mirroring the live site. "Saffron Therapy" label links to home.

**Anchors:** `#shop` (buy box), `#benefits`, `#how-it-works`, `#ingredients`, `#science`, `#reviews`, `#faq`.

Dropped vs. live site (out of scope, no static equivalent): `/products/*`, `/collections/all`, `/account`. Any "buy" affordance is stubbed and scrolls to `#shop`.

---

## 7. Page pattern (from the skill)

**Pattern: Scroll-Triggered Storytelling** (skill recommendation; matches the live long-form page).
- Narrative arc: hook → problem → mechanism → product → proof → objection-handling → close.
- **CTA cadence:** repeat the primary CTA down the page (hero, after buy box, closing) — not just once.
- Subtle scroll-reveal on section entry (respect `prefers-reduced-motion`).
- Optional sticky mini-CTA on scroll (mobile) — nice-to-have, not required for v1.

---

## 8. Homepage section spec (top → bottom)

Each section below maps to one Astro component. Order matches the live site exactly. "Content" is intent — final copy is refined in build against brand voice.

1. **Announcement bar** — `Announcement.astro`
   - Pre-order notice (e.g. "Pre-order now — shipping starts May 25th"). Full-width, peach or maroon band, small centered text. Dismissible optional.

2. **Header / nav** — `Header.astro`
   - Logo (left), nav: Shop · Benefits · FAQ · Contact. Cart/account/search from live site are **omitted or stubbed** (static). Primary "Pre-Order" button right-aligned. Sticky on scroll with safe offset. Mobile: hamburger → simple menu.

3. **Hero** — `Hero.astro` (`#top`)
   - Headline (tagline-driven: "Calm for People who Can't Afford to Slow Down"), subhead, **Pre-Order Now** CTA (→ `#shop`), 30-day guarantee note, product pouch image, 4.9★ rating. Two-column desktop (copy left, pouch right), stacked mobile.

4. **Benefits row (4 blocks)** — `Benefits.astro` (`#benefits`)
   - Cognitive Function · Stress Reduction · Mood Elevation · Sharp Focus. Each: SVG icon + label + one-line explainer. 4-up desktop, 2-up tablet, 1-up mobile.

5. **Formula / how it works** — `Formula.astro` (`#how-it-works`)
   - Saffron + L-Theanine + GABA; long-term resilience (Phosphatidylserine); the "bonus" of natural focus. Plain-language mechanism.

6. **Product buy box** — `BuyBox.astro` (`#shop`)
   - Image gallery (thumbnails + main), quantity toggle (30 vs 90 day), offer select (one-time / subscribe), **Add to Cart (stubbed)**, "what it helps with", flavor notes (Peach, Mango, Saffron), price $79, guarantee. This is the conversion anchor; primary CTAs scroll here.

7. **Ingredient deep dive (4)** — `Ingredients.astro` (`#ingredients`)
   - Saffron (Affron), L-Theanine, GABA, Phosphatidylserine. Each: label + short nickname + everyday-language explainer.

8. **"Why Affron" science block** — `WhyAffron.astro` (`#science`)
   - Clinical-grade claims, 28 mg standard, PubMed backing, clean-label promise, supporting image. Anti-hype framing.

9. **Expert endorsement** — `Expert.astro`
   - Dr. Paria, naturopathic doctor: photo, name, credential, short quote/bio. Trust signal.

10. **Comparison table** — `Comparison.astro`
    - Brainies (gummies) vs calm powders vs focus capsules across: format, taste, no-crash, daily habit, portability. Brainies column highlighted. Responsive → stacked cards on mobile (no horizontal scroll).

11. **Social proof** — `SocialProof.astro`
    - "Join 10,000+ busy minds," testimonial cards (photo + name + role + quote), video thumbnails (static images linking out or lightbox-stub).

12. **Closing CTA** — `ClosingCTA.astro`
    - "A Clear Mind Starts With a Calm One" + Pre-Order Now (→ `#shop`). Warm full-width band.

13. **FAQ** — `FAQ.astro` (`#faq`)
    - Accordion: what it helps with, sleepiness, time to work, daily use, coffee, subscription, shipping, guarantee. Accessible disclosure (keyboard + aria-expanded).

14. **Customer reviews** — `Reviews.astro` (`#reviews`)
    - 4.9 average, written review cards (static data; was JudgeMe). Star rating rendered as SVG.

15. **Footer** — `Footer.astro`
    - Logo, nav repeat, copyright "© 2026 Brainies", legal links.

---

## 9. Contact page spec — `pages/contact.astro`
- Simple, on-brand: heading, short reassuring blurb, contact form (name, email, message).
- Form is **stubbed** (no backend) — either `mailto:` or a clearly-marked non-submitting form, matching the stubbed-CTA decision. Visible labels, inline validation, helper text, accessible errors.

---

## 10. Component inventory

**Sections:** Announcement, Header, Hero, Benefits, Formula, BuyBox, Ingredients, WhyAffron, Expert, Comparison, SocialProof, ClosingCTA, FAQ, Reviews, Footer.
**Primitives (shared):** Button, StarRating, IconList/IconBlock, Accordion (FAQ), Badge/Pill, SectionWrapper (handles vertical rhythm + scroll-reveal), ResponsiveImage.

**Content data** lives in `src/data/` (e.g. `site.js`, `faq.js`, `ingredients.js`, `benefits.js`, `reviews.js`, `comparison.js`) so copy is editable without touching markup.

---

## 11. Responsive & layout rules
- Mobile-first. Breakpoints: 375 / 768 / 1024 / 1440.
- Container max-width ~1200px (`max-w-6xl`-equivalent), consistent gutters that widen on larger screens.
- No horizontal scroll at any width; comparison table degrades to cards on mobile.
- `min-h-dvh` over `100vh`; viewport meta with zoom enabled.

## 12. Accessibility (WCAG 2.1 AA — non-negotiable)
- Contrast ≥ 4.5:1 body / 3:1 large; verify CTA text on orange (see 5.1).
- Visible focus rings; tab order matches visual order; skip-link to main.
- Sequential headings (one h1 = hero; sections use h2/h3).
- Alt text on all meaningful images; icons get aria-labels or are decorative/aria-hidden.
- FAQ accordion: button semantics, `aria-expanded`, keyboard operable.
- `prefers-reduced-motion`: disable/curb scroll-reveal and parallax.
- Form: labels (not placeholder-only), errors near field with `role="alert"`.

## 13. Motion
- Micro-interactions 150–300ms, ease-out on enter; transform/opacity only (no width/height animation).
- 1–2 animated elements per view; scroll-reveal staggered 30–50ms.
- All motion interruptible and reduced-motion-aware.

## 14. Performance
- Static prerender (Astro). Inline critical CSS; defer non-critical.
- Images: WebP/AVIF, responsive `srcset`, lazy below fold, dimensions reserved.
- Self-host or `font-display: swap` fonts; preload one heading weight only.
- Target CLS < 0.1, LCP < 2.5s.

## 15. Assets
Reference CDN assets from the live site (replace/re-source as needed):
- Logo: `https://mybrainies.com/cdn/shop/files/Layer_1.png`
- Hero pouch: `https://mybrainies.com/cdn/shop/files/2-Pouch_Mockup_1.png`
- Product gallery: `https://mybrainies.com/cdn/shop/files/1.png` … `10.png`
- "Why Affron" + Dr. Paria images (hashed CDN URLs in context file).
> Download into `public/images/`, convert to WebP, and reference locally for performance + resilience. Track licensing for any swapped imagery.

## 16. Deployment (GitHub Pages)
- Build with `astro build` → `dist/`.
- GitHub Actions workflow publishes `dist/` to Pages.
- Set `site` + `base` in `astro.config.mjs` per repo type (project repo vs custom domain). See config comments.

## 17. Build order (milestones)
1. **M0 — Scaffold:** project config, folder structure, ClaudeMD routing, brand/design docs, tokens, base layout, fonts. *(in progress)*
2. **M1 — Skeleton homepage:** all 15 section components stubbed in order with real layout + tokens, placeholder copy/images.
3. **M2 — Content pass:** real copy (voice-checked) + data files + local optimized images.
4. **M3 — Polish:** scroll-reveal, hover/focus states, responsive QA, accessibility + Lighthouse pass.
5. **M4 — Deploy:** GitHub Actions → Pages; verify live.

## 18. Open questions / alignment checkpoints
1. **Font license (✅ decided — action deferred):** Build with **GT Alpina Standard locally** for an exact match; **buy a GT Alpina web license before public deploy**. Code uses `"GT Alpina", "Fraunces", Georgia, serif` so production swap is one token. ⚠️ Reminder: do not push the Trial `.otf` files to the public repo / Pages build until a web license is secured.
2. **CTA target later:** when checkout is ready, do stubbed buttons point to Shopify, a new checkout, or a waitlist? (Build leaves a single config hook.)
3. **Reviews/testimonials:** use the real names/quotes from the live site, or placeholder until you provide approved ones?
4. **Domain:** custom domain (e.g. mybrainies.com) or `username.github.io/brainies-site`? (Sets `base` path.)

### Resolved
- **Copy source:** ✅ Scrape the live site (mybrainies.com) for near-exact wording — done via Firecrawl during the content pass (M3).
- **Heading font (design phase):** ✅ Use GT Alpina Standard locally for an exact look; production license per Q1.

---

*This PRD is the contract for the build. Section 8 is the structural spine; Section 5 is the look. Changes here should be reflected in `CLAUDE.md` (routing) and the per-folder docs.*
