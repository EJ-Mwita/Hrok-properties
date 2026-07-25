/**
 * seo.ts — centralised SEO helpers. One place to shape titles,
 * canonical URLs, and JSON-LD structured data so every page is
 * consistent and search-friendly.
 */
import { site, contact, social } from '@data/site';

export interface PageSeo {
  title: string;
  description?: string;
  path?: string;
  /** Absolute or /public-relative image for social cards. */
  ogImage?: string;
  noindex?: boolean;
}

export function pageTitle(title: string, isHome = false): string {
  return isHome ? title : `${title} — ${site.name}`;
}

export function canonical(path = '/'): string {
  const clean = path === '/' ? '' : path.replace(/\/$/, '');
  return `${site.url}${clean}`;
}

export function absoluteUrl(pathOrUrl: string): string {
  if (/^https?:\/\//.test(pathOrUrl)) return pathOrUrl;
  return `${site.url}${pathOrUrl.startsWith('/') ? '' : '/'}${pathOrUrl}`;
}

/** Organisation schema — emitted site-wide for brand knowledge-panel. */
export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'RealEstateAgent',
    name: site.legalName,
    alternateName: site.name,
    url: site.url,
    description: site.description,
    email: contact.general,
    telephone: contact.phoneDisplay,
    foundingDate: String(site.foundingYear),
    areaServed: 'Tanzania',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Dar es Salaam',
      addressCountry: 'TZ',
    },
    sameAs: [social.linkedin, social.instagram],
  };
}

export function webPageSchema(seo: PageSeo) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: seo.title,
    description: seo.description ?? site.description,
    url: canonical(seo.path ?? '/'),
    isPartOf: { '@type': 'WebSite', name: site.name, url: site.url },
  };
}
