/**
 * caseStudies.ts — transformation projects for the dedicated
 * Case Studies page. Each entry is self-contained and editable.
 * Image paths reference real files under /public/images/case-studies.
 */

export type CaseStudy = {
  slug: string;
  title: string;
  location: string;
  discipline: string;
  year: string;
  headline: string;
  challenge: string;
  approach: string;
  outcome: string;
  metrics: { value: string; label: string }[];
  image: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: 'oyster-bay-reposition',
    title: 'Oyster Bay Villa Repositioning',
    location: 'Oyster Bay, Dar es Salaam',
    discipline: 'Asset Optimisation',
    year: '2024',
    headline: 'An underperforming residential villa transformed into a premium serviced-living asset.',
    challenge:
      'A well-located but tired villa generating below-market rent, with no coherent positioning or capital plan.',
    approach:
      'AXVORI benchmarking established true market value; we scoped a returns-driven refurbishment and repositioned the asset toward serviced expatriate demand.',
    outcome:
      'Net operating income lifted materially within two quarters, with the asset now trading at a premium to its sub-market.',
    metrics: [
      { value: '+140%', label: 'Rental uplift' },
      { value: '<6 mo', label: 'To stabilised income' },
      { value: '92', label: 'AXVORI confidence' },
    ],
    image: '/images/case-studies/oyster-bay.svg',
  },
  {
    slug: 'kawe-land-assembly',
    title: 'Kawe Land Assembly & Valuation',
    location: 'Kawe, Dar es Salaam',
    discipline: 'Property Intelligence',
    year: '2024',
    headline: 'Fragmented parcels consolidated into a single investment-grade development site.',
    challenge:
      'Multiple adjoining owners, inconsistent pricing expectations and no reliable valuation baseline.',
    approach:
      'We used official MoL reference pricing through AXVORI to establish defensible per-parcel values and negotiate a fair, evidence-based assembly.',
    outcome:
      'A consolidated, titled development platform delivered to the client below independent market appraisal.',
    metrics: [
      { value: '5', label: 'Parcels assembled' },
      { value: '-12%', label: 'vs. market appraisal' },
      { value: '100%', label: 'Title verified' },
    ],
    image: '/images/case-studies/kawe.svg',
  },
  {
    slug: 'mbeya-hospitality',
    title: 'Mbeya Hospitality Turnaround',
    location: 'Mbeya',
    discipline: 'Hospitality Asset Management',
    year: '2025',
    headline: 'A regional hospitality asset restored to occupancy leadership in its market.',
    challenge:
      'Chronic under-occupancy, weak revenue management and no performance reporting discipline.',
    approach:
      'We installed active revenue management, rebuilt the operating model around data, and aligned staffing to demand.',
    outcome:
      'Occupancy and RevPAR recovered to market-leading levels with transparent monthly performance reporting.',
    metrics: [
      { value: '+38pt', label: 'Occupancy gain' },
      { value: '2.1×', label: 'RevPAR growth' },
      { value: '12', label: 'Months to lead' },
    ],
    image: '/images/case-studies/mbeya.svg',
  },
];
