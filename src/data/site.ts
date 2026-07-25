/**
 * site.ts — global brand + contact + navigation configuration.
 * Editing anything here updates the whole site (nav, footer, SEO,
 * contact blocks). This is the single source of truth for brand data.
 */

export const site = {
  name: 'HROK Properties',
  legalName: 'HROK Properties Limited',
  tagline: 'Property Performance & Asset Optimisation',
  domain: 'hrokproperties.com',
  url: 'https://hrokproperties.com',
  description:
    'HROK Properties is Tanzania’s institutional property intelligence, investment and asset-optimisation company — turning real estate into measurable financial performance through evidence, not estimation.',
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
  addressLines: ['HROK Properties Limited', 'Bagamoyo Road Corridor', 'Dar es Salaam, Tanzania'],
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
  { label: 'Services', href: '/#services' },
  { label: 'Opportunities', href: '/#opportunities' },
  { label: 'AXVORI', href: '/#axvori' },
  { label: 'MSHEE', href: '/#mshee' },
  { label: 'Case Studies', href: '/case-studies' },
  { label: 'Investors', href: '/#investors' },
];

export const footerNav: { heading: string; links: NavLink[] }[] = [
  {
    heading: 'Company',
    links: [
      { label: 'About', href: '/#about' },
      { label: 'Why HROK', href: '/#why' },
      { label: 'Case Studies', href: '/case-studies' },
      { label: 'Investor Relations', href: '/#investors' },
    ],
  },
  {
    heading: 'Services',
    links: [
      { label: 'Property Intelligence', href: '/#services' },
      { label: 'Investment Advisory', href: '/#services' },
      { label: 'Asset Management', href: '/#services' },
      { label: 'Property Syndication', href: '/#syndication' },
    ],
  },
  {
    heading: 'Platform',
    links: [
      { label: 'AXVORI Intelligence', href: '/#axvori' },
      { label: 'MSHEE Mortgage', href: '/#mshee' },
      { label: 'Contact', href: '/#contact' },
    ],
  },
];
