/**
 * site.ts — global brand + contact + navigation configuration.
 * Editing anything here updates the whole site (nav, footer, SEO,
 * contact blocks). This is the single source of truth for brand data.
 */

export const site = {
  name: 'HROK Properties',
  legalName: 'HROK Properties Limited',
  tagline: 'Property Decision Intelligence & Owner’s Advisory',
  domain: 'hrokproperties.com',
  url: 'https://hrokproperties.com',
  description:
    'HROK Properties is a Property Decision Intelligence & Owner’s Advisory firm. We help owners and investors discover the highest-value strategy for every real estate asset — through evidence-based analysis and disciplined execution.',
  locale: 'en',
  foundingYear: 2024,
  headquarters: 'Dar es Salaam, Tanzania',
} as const;

export const contact = {
  general: 'invest@hrokproperties.com',
  investors: 'capital@hrokproperties.com',
  phoneDisplay: '+255 754 640 371',
  phoneHref: 'tel:+255754640371',
  whatsapp: 'https://wa.me/255754640371',
} as const;

export const social = {
  linkedin: 'https://www.linkedin.com/company/hrokproperties',
  instagram: 'https://instagram.com/hrokproperties',
} as const;

/** Holding-company link — HROK Properties operates within the HROK ecosystem. */
export const parentHoldings = {
  label: 'HROK Holdings',
  url: 'https://hrokholdings.com',
} as const;

export type NavLink = { label: string; href: string };

export const primaryNav: NavLink[] = [
  { label: 'About', href: '/#about' },
  { label: 'The Method', href: '/#method' },
  { label: 'AXVORI', href: '/#axvori' },
  { label: 'MSHEE', href: '/#mshee' },
  { label: 'Case Studies', href: '/case-studies' },
  { label: 'Investors', href: '/investor-relations' },
];

export const footerNav: { heading: string; links: NavLink[] }[] = [
  {
    heading: 'Company',
    links: [
      { label: 'About', href: '/#about' },
      { label: 'Why HROK', href: '/#why' },
      { label: 'Case Studies', href: '/case-studies' },
      { label: 'Investor Relations', href: '/investor-relations' },
      { label: 'Governance', href: '/governance' },
    ],
  },
  {
    heading: 'The Method',
    links: [
      { label: 'The HROK Method', href: '/#method' },
      { label: 'AXVORI Intelligence', href: '/#axvori' },
      { label: 'MSHEE Performance', href: '/#mshee' },
      { label: 'Syndication', href: '/#syndication' },
    ],
  },
  {
    heading: 'Engage',
    links: [
      { label: 'Investor Relations', href: '/investor-relations' },
      { label: 'Live Mandates', href: '/#opportunities' },
      { label: 'Contact', href: '/#contact' },
    ],
  },
];
