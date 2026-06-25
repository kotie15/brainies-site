# Brainies — Site Context (Handoff for Claude Code)

> Purpose: This file describes the existing Brainies website so you (Claude Code) understand it before we plan or build a replacement. This is understanding only. No design plan and no build instructions live here.

---

## 1. Source

- Live URL: https://mybrainies.com/
- Current platform: Shopify
- Brand: Brainies (in-house brand)
- Status: Pre-order, shipping starts May 25th

---

## 2. What this site is

A single-product DTC store built as one long-form sales page. The homepage carries the entire pitch from hero to FAQ. The product page itself is a stripped-down buy box. There is a basic contact page. So functionally this is one landing page plus a contact page, not a multi-page site.

One product only:
- Name: SuperSaffron Daily Gummies
- Price: $79.00 USD
- Offers: 30-day supply or 90-day supply. One-time or subscribe. Quantity discount shown ("Buy 2 Save 5%")
- Guarantee: 30-day guarantee

---

## 3. Pages and routes

| Page | Route | Notes |
|------|-------|-------|
| Home (sales page) | `/` | The full pitch. This is the main page |
| Product | `/products/supersaffron-daily-gummies` | Bare buy box only, no long content |
| Contact | `/pages/contact` | Simple contact page |
| Collections (all) | `/collections/all` | Default Shopify catalog, holds the one product |
| Account / login | `/account` | Standard Shopify auth |

Header nav links mostly jump to anchor sections on the homepage (Shop, Benefits, FAQ) plus Contact. There is also a "Saffron Therapy" nav label pointing back to home.

---

## 4. Product positioning

- Core promise: calm and clarity for high-pressure people. Tagline: "Calm for People who Can't Afford to Slow Down."
- Mechanism: two Affron gummies a day. Less stress, sharper focus, brighter mood, without the crash, capsules, or hassle.
- Hero ingredient: Affron, a clinical-grade saffron extract (28mg daily dose).
- Format advantage: gummy, daytime friendly, no jitters or crash, easy daily habit. Positioned against messy calm powders and generic focus capsules.

---

## 5. Homepage section order (top to bottom)

1. Announcement bar: pre-order notice
2. Header / nav: logo, Shop, Benefits, FAQ, Contact, search, cart, account
3. Hero: headline, subhead, "Pre-Order Now" CTA, 30-day guarantee note, product pouch image, 4.9 star rating
4. Benefits row (4 blocks): Cognitive Function, Stress Reduction, Mood Elevation, Sharp Focus
5. Formula / how it works: Saffron + L-Theanine + GABA, long-term resilience (Phosphatidylserine), the "bonus" of natural focus
6. Product buy box: image gallery, quantity (30 vs 90 day), offer select, add to cart, plus "what it helps with" and flavor notes (Peach, Mango, Saffron)
7. Ingredient deep dive (4 ingredients): Saffron (Affron), L-Theanine, GABA, Phosphatidylserine. Each has a label, a short nickname, and an explainer
8. "Why Affron" science block: clinical-grade claims, 28mg standard, PubMed backing, clean label promise
9. Expert endorsement: Dr. Paria, naturopathic doctor, photo and bio
10. Comparison table: Brainies (gummies) vs calm powders vs focus capsules across format, taste, no crash, daily habit, portability
11. Social proof: "Join 10,000+ busy minds," testimonial cards, video thumbnails
12. Closing CTA: "A Clear Mind Starts With a Calm One" + Pre-Order Now
13. FAQ: what it helps with, sleepiness, time to work, daily use, coffee, subscription, shipping, guarantee
14. Customer reviews block: 4.9 average, written reviews (JudgeMe)
15. Footer: logo, nav repeat, copyright "© 2026 Brainies"

---

## 6. Brand voice

- Calm, grounded, reassuring. Speaks to overwhelmed but capable people.
- Science-backed but plain spoken. Explains clinical ingredients in everyday language ("GABA is your brain's natural off switch for racing thoughts").
- Anti-hype positioning. One section is literally titled "The Antidote to Brain Supplement Hype."
- Benefit-led, not ingredient-led in the headlines. Leads with the feeling (calm, focus, brighter mood), then backs it with the science.
- Light, human, low-jargon. Confident without shouting.

---

## 7. Visual identity

Captured from the live site. Use these as the source of truth for the look.

**Colors**
- Primary / brand text: deep maroon `#660004`
- Background: warm cream `#FFFAF0` (white in places)
- Secondary: peach `#F4D0B0`
- Accent / CTA: orange `#FDAE4E`
- CTA text: white `#FFFFFF`

**Type**
- Headings: GT Alpina (serif)
- Body: Inclusive Sans (sans-serif)
- Review stars: JudgeMe star font (third-party widget, not core type)

**Buttons**
- Primary: orange fill `#FDAE4E`, white text, ~8px radius, no shadow
- Secondary: transparent fill, maroon `#660004` text and border, ~6px radius

**Spacing / shape**
- Base spacing unit: 4px
- Border radius: roughly 6 to 8px
- Overall feel: warm, soft, premium but approachable wellness. Light color scheme.

---

## 8. Key image assets (current CDN URLs)

- Logo: `https://mybrainies.com/cdn/shop/files/Layer_1.png`
- Hero pouch mockup: `https://mybrainies.com/cdn/shop/files/2-Pouch_Mockup_1.png`
- Product gallery: `https://mybrainies.com/cdn/shop/files/1.png` through `10.png`
- "Why Affron" image: `.../ee1bc87ee81233e53d00fd0a6d721d8d6369f14b.png`
- Dr. Paria endorsement image: `.../a1d79c179742b27b4dddf4978622f3114125aad8.png`

These are reference assets only. Replace or re-source as needed during the build.

---

## 9. Tech notes

- Built on Shopify with a custom theme (sections like `productonhome`, `fourblocks`, `customfaq`).
- Reviews powered by JudgeMe.
- Checkout, subscriptions, and accounts are native Shopify features.
- Important for rebuild context: the replacement is planned as a static site deployed on GitHub Pages, so live cart, checkout, and subscription logic will NOT carry over as-is. The new build is a marketing landing page. Any "buy" action will need to either link out to a checkout or be stubbed for now.

---

## 10. What matters most if we rebuild

(Understanding, not a plan. These are the load-bearing parts of the site.)

- The page is the product. Long-form storytelling from problem to science to proof is the whole conversion engine.
- Pre-order / CTA is the primary action and repeats down the page.
- The calm-but-capable positioning and anti-hype tone should drive every design and copy choice.
- The science and proof stack (Affron, PubMed, Dr. Paria, reviews) is what earns the $79 price.
- Warm, soft wellness aesthetic. Maroon, cream, peach, orange. Serif headers over clean sans body.
