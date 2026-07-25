/**
 * opportunities.ts — featured investment opportunities.
 * A curated shortlist surfaced on the homepage. The full pipeline
 * will later be served from the Investor Dashboard module.
 * Image paths point to real files under /public/images/opportunities.
 */

export type Opportunity = {
  slug: string;
  name: string;
  location: string;
  useClass: string;
  status: 'Open' | 'Structuring' | 'Fully Subscribed';
  targetYield: string;
  holdPeriod: string;
  minimum: string;
  summary: string;
  image: string;
};

export const opportunities: Opportunity[] = [
  {
    slug: 'masaki-mixed-use',
    name: 'Masaki Waterfront Mixed-Use',
    location: 'Masaki, Dar es Salaam',
    useClass: 'Commercial · Residential',
    status: 'Open',
    targetYield: '18.5%',
    holdPeriod: '5 yrs',
    minimum: 'TZS 250M',
    summary:
      'Repositioning of a prime peninsula asset into a Grade-A mixed-use address on the Msasani waterfront.',
    image: '/images/opportunities/masaki.svg',
  },
  {
    slug: 'bagamoyo-logistics',
    name: 'Bagamoyo Corridor Logistics Park',
    location: 'Bagamoyo Road, Dar es Salaam',
    useClass: 'Industrial · Logistics',
    status: 'Structuring',
    targetYield: '21.0%',
    holdPeriod: '7 yrs',
    minimum: 'TZS 500M',
    summary:
      'Institutional logistics platform positioned on Tanzania’s fastest-appreciating industrial corridor.',
    image: '/images/opportunities/bagamoyo.svg',
  },
  {
    slug: 'dodoma-govt-district',
    name: 'Dodoma Capital District Residences',
    location: 'Dodoma',
    useClass: 'Residential',
    status: 'Open',
    targetYield: '16.2%',
    holdPeriod: '6 yrs',
    minimum: 'TZS 150M',
    summary:
      'Managed residential portfolio serving sustained demand from the relocated national capital.',
    image: '/images/opportunities/dodoma.svg',
  },
];
