# src/

All site source. Astro builds this into static HTML/CSS in `dist/`.

| Folder | Purpose |
|--------|---------|
| `pages/` | Routes. `index.astro` = homepage, `contact.astro` = `/contact`. Each file = one URL. |
| `assets/images/` | Site imagery. Import + render with `astro:assets` `<Image>` → auto WebP + responsive sizes at build. |
| `components/` | UI. The 15 homepage sections (one file each) + `ui/` shared primitives. |
| `data/` | Editable content (copy, lists). **Change wording here, not in markup.** |
| `styles/` | `tokens.css` (design system values), `global.css` (base + helpers), `fonts.css`. |
| `layouts/` | `Base.astro` — the HTML shell (head, meta, fonts) every page wraps with. |

**Golden rules:** components reference design tokens (never raw hex/px); copy lives in `data/`; section order is defined once in `pages/index.astro`.
