import { defineConfig } from 'astro/config';
import { fileURLToPath } from 'node:url';

/**
 * HROK Properties v2 — Astro configuration.
 *
 * output: 'static' — the marketing platform is pre-rendered to static
 * HTML for maximum performance and SEO. Future authenticated modules
 * (Investor Dashboard, CRM, Syndication Portal) attach as scoped
 * 'server' islands via an adapter without changing how the marketing
 * site renders.
 *
 * Path aliases keep imports clean and refactor-safe as the codebase
 * grows toward an enterprise platform.
 */
export default defineConfig({
  site: 'https://hrokproperties.com',
  output: 'static',
  trailingSlash: 'never',
  build: {
    format: 'directory',
    inlineStylesheets: 'auto',
  },
  compressHTML: true,
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'viewport',
  },
  vite: {
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
        '@components': fileURLToPath(new URL('./src/components', import.meta.url)),
        '@layouts': fileURLToPath(new URL('./src/layouts', import.meta.url)),
        '@styles': fileURLToPath(new URL('./src/styles', import.meta.url)),
        '@data': fileURLToPath(new URL('./src/data', import.meta.url)),
        '@lib': fileURLToPath(new URL('./src/lib', import.meta.url)),
        '@utils': fileURLToPath(new URL('./src/utils', import.meta.url)),
      },
    },
  },
});
