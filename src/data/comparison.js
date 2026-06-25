/**
 * comparison.js — comparison table (section 10). From live site.
 * Section heading: "The Antidote to Brain Supplement Hype".
 * Columns: Brainies vs Messy Calm Powders vs Generic Focus Pills.
 */
export const comparisonHeading = "The Antidote to Brain Supplement Hype";
export const comparisonSub =
  "Grounded, science-backed nutrition that prioritizes your peace of mind over a price tag.";

export const comparison = {
  columns: ["Brainies", "Messy Calm Powders", "Generic Focus Pills"],
  highlightColumn: 0,
  // Format row is textual; the rest are yes/no capability rows.
  formatRow: { feature: "Format", values: ["Gummies", "Powder", "Capsules"] },
  rows: [
    { feature: "Daytime friendly", values: [true, true, false] },
    { feature: "Calm without sedation", values: [true, true, false] },
    { feature: "Focus without stimulants", values: [true, false, false] },
    { feature: "No jitters or crash", values: [true, true, false] },
    { feature: "Easy daily habit", values: [true, false, true] },
    { feature: "Portable & discreet", values: [true, false, true] },
  ],
};
