/**
 * links.js — base-aware href resolver.
 * GitHub Pages serves the site under a sub-path (import.meta.env.BASE_URL,
 * e.g. "/brainies-site/"). Internal <a href> strings are NOT auto-prefixed by
 * Astro, so wrap them with href() to avoid 404s on Pages.
 *
 *   href("#shop")    -> "/brainies-site/#shop"   (home + anchor)
 *   href("/contact") -> "/brainies-site/contact"
 *   href("https://…")-> unchanged (external)
 */
const BASE = import.meta.env.BASE_URL; // always ends with "/"

export function href(h) {
  if (!h) return h;
  if (/^https?:\/\//.test(h) || h.startsWith("mailto:")) return h; // external
  if (h.startsWith("#")) return `${BASE}${h}`;
  if (h.startsWith("/")) return `${BASE.replace(/\/$/, "")}${h}`;
  return h;
}
