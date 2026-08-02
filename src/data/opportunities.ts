/**
 * opportunities.ts — Indicative Mandates.
 *
 * Per Executive Decision 001: this section illustrates the TYPES of
 * property opportunities HROK assesses or sources. It carries NO target
 * yields, projected returns or numerical investment-performance figures,
 * and implies no expected returns or investment offer. Only completed
 * projects (see caseStudies.ts) may display realised financial outcomes.
 * Image paths point to real files under /public/images/opportunities.
 */

export type Opportunity = {
  slug: string;
  name: string;
  location: string;
  useClass: string;
  summary: string;
  image: string;
};

export const opportunities: Opportunity[] = [
  {
    slug: 'masaki-mixed-use',
    name: 'Masaki Waterfront Mixed-Use',
    location: 'Masaki, Dar es Salaam',
    useClass: 'Commercial · Residential',
    summary:
      'Repositioning of a peninsula asset to a mixed-use configuration, assessed through the HROK Decision Framework™.',
    image: '/images/opportunities/masaki.svg',
  },
  {
    slug: 'bagamoyo-logistics',
    name: 'Bagamoyo Corridor Logistics Park',
    location: 'Bagamoyo Road, Dar es Salaam',
    useClass: 'Industrial · Logistics',
    summary:
      'A logistics platform on an established industrial corridor, under assessment and due diligence.',
    image: '/images/opportunities/bagamoyo.svg',
  },
  {
    slug: 'dodoma-govt-district',
    name: 'Dodoma Capital District Residences',
    location: 'Dodoma',
    useClass: 'Residential',
    summary:
      'A managed residential portfolio addressing accommodation demand in the national capital.',
    image: '/images/opportunities/dodoma.svg',
  },
];
