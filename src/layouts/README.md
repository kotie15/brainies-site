# src/layouts/

| File | Purpose |
|------|---------|
| `Base.astro` | The HTML shell every page wraps with. Sets `<head>` (charset, viewport, title/description, Open Graph, theme-color), loads Google Fonts (Inclusive Sans + Fraunces) and global CSS, renders a skip-link, and exposes the page via `<slot/>`. Accepts `title` and `description` props (defaults from `data/site.js`). |

Add a new layout here only if a page needs a fundamentally different shell. Most pages should use `Base.astro`.
