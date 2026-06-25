/**
 * reviews.js — testimonials (§11) + written reviews (§14). From the live site.
 *
 * ⚠️ NOTE: the live site's §11 testimonials (below) are clearly leftover template
 * copy from a different brand — they mention "Guras/Gúras", "greens", "berries",
 * "shaker bottle". Transcribed faithfully here to match the live page, but these
 * should be REPLACED with real Brainies reviews before launch. The §14 written
 * reviews are genuine and on-brand.
 */

// §11 Social proof
export const socialSummary = { average: "4.9", count: "10,000+" };
export const socialHeading = "Join 10,000+ Busy Minds Brightening Their Mood";

export const testimonials = [
  {
    title: "10/10 would recommend. The convenience and taste can't be matched!",
    quote:
      "Plus not having to clean a shaker bottle or extra dishes for stuff in powder form is absolutely excellent.",
    name: "Dustin O.",
  },
  {
    title: "These gummies are shockingly delicious.",
    quote:
      "I hate subscriptions because I feel like they're a rip, so I canceled it before the gummies even arrived. We quickly decided to resubscribe because we love them so much! A bonus is my kids love them too!",
    name: "Katie S.",
  },
  {
    title: "A delicious adventure for your taste buds.",
    quote:
      "These gummy bites are more than just a treat, they're a flavorful escape. With a burst of mouthwatering flavors, every bite is an invitation to a tasteful journey.",
    name: "Kevin M.",
  },
];

// §14 Written reviews (JudgeMe) — genuine, on-brand
export const reviewsSummary = { average: "5.0", count: "21" };

export const reviews = [
  {
    rating: 5,
    title: "Consistency pays off",
    body: "The first week I didn't notice much. By week two I started feeling less reactive. Week three and my sleep was better and mornings were easier. The key is actually taking them every day, which is easy because they taste like a treat. Stick with it.",
    name: "Jennifer L.",
    date: "05/04/2026",
  },
  {
    rating: 5,
    title: "Simple, effective, tastes great",
    body: "Not much to say beyond the title. Does what it claims, pleasant to take, good flavor. Will keep buying.",
    name: "Josh N.",
    date: "05/03/2026",
  },
  {
    rating: 5,
    title: "Perfect for working from home chaos",
    body: "Working from home means my work stress and home stress bleed together constantly. These help me draw a line. I take one in the morning and I hold it together better when the day goes sideways. The gummy format is way more convenient than capsules.",
    name: "Ashley R.",
    date: "05/02/2026",
  },
  {
    rating: 5,
    title: "30-day guarantee gave me confidence to try",
    body: "Saw the guarantee and figured I had nothing to lose. Three weeks in and I haven't needed it. Stress is down, mood is more consistent, sleep improved slightly. These are now in my daily rotation.",
    name: "Alex W.",
    date: "05/01/2026",
  },
  {
    rating: 5,
    title: "No grogginess, just calm",
    body: "I was nervous these would make me sleepy during the day but that's not what happens at all. It's more like the background tension I carry around just drops a little. I'm alert, just not wound up.",
    name: "Megan D.",
    date: "05/01/2026",
  },
];
