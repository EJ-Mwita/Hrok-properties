/**
 * caseStudies.ts — real proof of The HROK Method™.
 *
 * These are decision engagements, not construction jobs: in each case
 * the value HROK created was identifying the highest-value strategy
 * for the asset. MIKOCHENI B is the flagship proof of concept.
 * Image paths reference real files under /public/images/case-studies.
 */

export type CaseStudy = {
  slug: string;
  title: string;
  location: string;
  discipline: string;
  year: string;
  flagship?: boolean;
  /** The decision HROK reached — the product the client paid for. */
  recommendation: string;
  headline: string;
  challenge: string;
  approach: string;
  outcome: string;
  metrics: { value: string; label: string }[];
  image: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: 'mikocheni-b',
    title: 'Mikocheni B',
    location: 'Mikocheni, Dar es Salaam',
    discipline: 'Highest & Best Use',
    year: '2024',
    flagship: true,
    recommendation: 'Reposition to a higher-performing use',
    headline: 'Proof that a property’s current use is rarely its highest-value use.',
    challenge:
      'A stable, occupied asset generating ordinary returns — and, on the surface, no reason to change anything.',
    approach:
      'AXVORI tested the asset against every viable use. The analysis showed the existing configuration was leaving material value unrealised, and identified a higher-performing strategy grounded in real demand.',
    outcome:
      'HROK’s recommended repositioning materially increased the asset’s rental potential and long-term value — the flagship demonstration of the HROK Method in practice.',
    metrics: [
      { value: 'Reposition', label: 'HBU decision' },
      { value: 'Higher', label: 'Rental potential' },
      { value: 'Flagship', label: 'Asset optimisation' },
    ],
    image: '/images/case-studies/mikocheni-b.svg',
  },
  {
    slug: 'diana-hostel',
    title: 'Diana — Commercial Future',
    location: 'Dar es Salaam',
    discipline: 'Property Decision Intelligence',
    year: '2024',
    recommendation: 'Hostel conversion',
    headline: 'A property owner needed the optimal commercial future for her asset.',
    challenge:
      'The client held a property with commercial potential but no clear, evidence-based view of its strongest economic use.',
    approach:
      'HROK diagnosed demand, feasibility and competing uses. The evidence pointed decisively toward a hostel — not because we build hostels, but because it was the strongest economic use.',
    outcome:
      'A defensible, data-backed commercial strategy the client could act on with confidence.',
    metrics: [
      { value: 'Hostel', label: 'Recommended use' },
      { value: 'Commercial', label: 'Asset future' },
      { value: 'Evidence-led', label: 'Basis of decision' },
    ],
    image: '/images/case-studies/diana-hostel.svg',
  },
  {
    slug: 'angela-boutique',
    title: 'Angela — Repositioning',
    location: 'Dar es Salaam',
    discipline: 'Property Decision Intelligence',
    year: '2024',
    recommendation: 'Boutique hospitality',
    headline: 'A client sought greater value from an underperforming property.',
    challenge:
      'A capable asset generating below its potential, with no clear strategy to lift its economic performance.',
    approach:
      'HROK analysed the asset against premium-leisure demand and recommended repositioning it as a boutique vacation destination targeting the honeymoon and premium leisure markets.',
    outcome:
      'The value created was the strategy itself — a clear, higher-yielding market position for the asset.',
    metrics: [
      { value: 'Boutique', label: 'Repositioning' },
      { value: 'Leisure', label: 'Target market' },
      { value: 'Premium', label: 'Segment' },
    ],
    image: '/images/case-studies/angela-boutique.svg',
  },
];
