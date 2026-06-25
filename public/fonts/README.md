# public/fonts/

GT Alpina Standard (`*-Trial.otf`) for **headings**, self-hosted for local dev.

## ⚠️ License — read before deploying
These are **trial** files from Grilli Type, licensed for mockups/testing only — **NOT for production or public web use**. They are **gitignored** (`.gitignore` excludes `*.otf`/`*.ttf` here) so they never reach the public build.

In production the heading stack falls back to **Fraunces** (free, loaded via Google Fonts in `Base.astro`), so the site still looks right without these files.

## Before public launch, pick one:
1. **Buy a GT Alpina web license** → add the licensed `.woff2` files here, update `src/styles/fonts.css` (and un-ignore them), keep the exact look.
2. **Ship Fraunces** → do nothing; the fallback already handles it.

Either way it's a one-token change — the CSS heading stack is `"GT Alpina", "Fraunces", Georgia, serif`.
