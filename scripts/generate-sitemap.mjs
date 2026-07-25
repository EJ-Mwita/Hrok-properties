#!/usr/bin/env node
/**
 * generate-sitemap.mjs — walks the real build output (dist/) and
 * writes dist/sitemap.xml, one <url> per generated page. Dependency-
 * free and path-safe: uses fileURLToPath (NOT URL.pathname) so it
 * works even when the project path contains spaces.
 *
 * Runs via the `postbuild` npm script, after Astro emits dist/.
 */
import { readdirSync, statSync, writeFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join, relative, sep, dirname } from 'node:path';

const SITE_URL = 'https://hrokproperties.com';
const rootDir = dirname(dirname(fileURLToPath(import.meta.url)));
const distDir = join(rootDir, 'dist');

if (!existsSync(distDir)) {
  console.warn('generate-sitemap: dist/ not found — run the build first. Skipping.');
  process.exit(0);
}

function findPages(dir, files = []) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) {
      if (entry === '_astro') continue;
      findPages(full, files);
    } else if (entry === 'index.html') {
      files.push(full);
    }
  }
  return files;
}

function toUrl(file) {
  const rel = relative(distDir, file).split(sep).slice(0, -1).join('/');
  return rel ? `${SITE_URL}/${rel}` : SITE_URL;
}

const urls = findPages(distDir)
  .map(toUrl)
  .filter((u) => !u.includes('/404'))
  .sort();

const today = new Date().toISOString().split('T')[0];
const xml =
  `<?xml version="1.0" encoding="UTF-8"?>\n` +
  `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  urls.map((u) => `  <url><loc>${u}</loc><lastmod>${today}</lastmod></url>`).join('\n') +
  `\n</urlset>\n`;

writeFileSync(join(distDir, 'sitemap.xml'), xml, 'utf-8');
console.log(`generate-sitemap: wrote ${urls.length} URL(s) to dist/sitemap.xml`);
