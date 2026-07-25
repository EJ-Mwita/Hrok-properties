import { defineConfig } from 'astro/config';

/**
 * Astro config for HROK Properties (standalone).
 *
 * output: 'static' — the site is a single self-contained document
 * served verbatim from public/index.html. Astro copies public/ into
 * dist/ byte-for-byte with zero processing, which is exactly what
 * this "static passthrough" extraction needs: the entire HROK
 * Properties experience (design, animations, inline CSS/JS, data-URI
 * imagery, AXVORI + MSHEE tools) is preserved with 100% fidelity.
 *
 * There is deliberately NO src/pages/ — public/index.html owns the
 * root route "/". Adding a page route would collide with it.
 *
 * `site` is the canonical production domain (used for any future
 * sitemap/SEO tooling). The .co.tz domain redirects here at the
 * platform level (see vercel.json / domain configuration).
 */
export default defineConfig({
  site: 'https://hrokproperties.com',
  output: 'static',
  trailingSlash: 'never',
  build: {
    format: 'directory',
  },
  // The passthrough document is already hand-optimised; never let the
  // build touch it. (public/ files are not compressed by Astro anyway;
  // this documents the intent explicitly.)
  compressHTML: false,
});
