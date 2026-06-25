# public/

Static assets served as-is at the site root (not processed by the build).

| Folder | Purpose |
|--------|---------|
| `fonts/` | GT Alpina **trial** font files — local dev only. See `fonts/README.md`. |

## Where did images go?
Site imagery lives in **`src/assets/images/`**, not here. Those are imported through Astro's `astro:assets` `<Image>` component so they're auto-converted to responsive **WebP** at build time (much smaller, no layout shift). Only put a file in `public/` if it must be served unprocessed at a fixed URL (e.g. `favicon`, `robots.txt`).
