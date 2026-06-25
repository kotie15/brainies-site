/**
 * site.js — global site content & config.
 * Copy transcribed from the live site (mybrainies.com) in M3 for a near-exact replica.
 * Edit copy here, not in components.
 */
export const site = {
  brand: "Brainies",
  product: "SuperSaffron Daily Gummies",
  price: "$79.00",
  defaultTitle: "Brainies — Calm for People Who Can't Afford to Slow Down",
  defaultDescription:
    "SuperSaffron Daily Gummies. Two Affron® gummies a day for less stress, sharper focus, and a brighter mood — without the crash, the capsules, or the hassle.",

  announcement: "Pre-order now — order shipping May 25th.",

  // CTA: stubbed for now — scrolls to the buy box. Swap href when checkout exists.
  cta: { label: "Pre-Order Now", href: "#shop" },

  nav: [
    { label: "Shop", href: "#shop" },
    { label: "Benefits", href: "#benefits" },
    { label: "FAQ", href: "#faq" },
    { label: "Contact", href: "/contact" },
    { label: "Saffron Therapy", href: "#top" },
  ],

  hero: {
    eyebrow: "Saffron Therapy",
    headline: "Calm for People who Can't Afford to Slow Down.",
    subhead:
      "Two Affron® gummies a day. Less stress, sharper focus, brighter mood — without the crash, the capsules, or the hassle.",
    guarantee: "30-day guarantee",
    rating: { score: "4.9", label: "from 10,000+ busy minds" },
  },

  // Buy box supporting content
  buyBlurb:
    "Lower the volume on stress and clear the clouds. We combined clinically backed ingredients into a daily ritual you can actually look forward to.",
  badges: ["Low Sugar", "Gluten-Free", "Non-GMO"],
  recommendedBy: "Recommended by Dr. Paria | Hormone & Stress Expert.",
  helpsWith: [
    "Anxiety & Depression",
    "ADHD & Brain Fog",
    "Insomnia & Stress-Related Weight Gain",
    "PMS & Hormonal Support",
    "Inflammation & Headaches",
  ],
  flavors: ["Peach", "Mango", "Saffron"],
  guarantee: "30-day guarantee. FAST & FREE shipping. Pause or cancel any time.",

  closing: {
    headline: "A Clear Mind Starts With a Calm One",
    sub: "Lower the volume on stress to find your focus naturally.",
  },

  footer: {
    copyright: "© 2026 Brainies. All rights reserved.",
    links: [
      { label: "Contact", href: "/contact" },
      { label: "FAQ", href: "#faq" },
    ],
  },
};
