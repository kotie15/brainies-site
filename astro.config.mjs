// @ts-check
import { defineConfig } from 'astro/config';

// ---------------------------------------------------------------------------
// GitHub Pages — project site at kotie15.github.io/brainies-site
//   site: the origin Pages serves from
//   base: the sub-path the repo is served under (must match the repo name)
//
// If you later move to a custom domain (e.g. mybrainies.com), change to:
//   site: 'https://mybrainies.com', base: '/'  (and add public/CNAME)
// ---------------------------------------------------------------------------
export default defineConfig({
  site: 'https://kotie15.github.io',
  base: '/brainies-site',
});
