/**
 * method.ts — The HROK Method™.
 *
 * HROK is not a collection of property services; it is one integrated
 * methodology for determining and realising the highest-value decision
 * for a property. Editing a stage here updates the homepage Method
 * section — the spine of the entire proposition.
 */

export type MethodStage = {
  index: string;
  name: string;
  tagline: string;
  summary: string;
  /** The proprietary engine that powers this stage, if any. */
  poweredBy?: 'AXVORI' | 'MSHEE';
  /** A supporting label for the item list (e.g. "We analyse"). */
  itemsLabel?: string;
  items?: string[];
  /** An optional evidence note reinforcing the analytical posture. */
  note?: string;
};

export const method: MethodStage[] = [
  {
    index: '01',
    name: 'Discover',
    tagline: 'Source the opportunity',
    summary:
      'We originate assets others overlook — distressed, underperforming and mispriced property where a better decision can unlock latent value.',
    itemsLabel: 'We source',
    items: ['Distressed assets', 'Underperforming assets', 'Overlooked assets'],
  },
  {
    index: '02',
    name: 'Diagnose',
    tagline: 'Understand the asset',
    summary:
      'Every asset is examined against the only question that matters: what is its Highest & Best Use? The analysis is rigorous, quantified and evidence-led.',
    poweredBy: 'AXVORI',
    itemsLabel: 'We analyse',
    items: [
      'Highest & Best Use',
      'Market demand',
      'Financial feasibility',
      'Development potential',
      'Rental potential',
      'Investment risk',
    ],
  },
  {
    index: '03',
    name: 'Decide',
    tagline: 'Recommend the highest-value strategy',
    summary:
      'We recommend the single strategy that maximises economic value — and no more than the evidence supports.',
    itemsLabel: 'Possible recommendations',
    items: [
      'Retain',
      'Redevelop',
      'Hostel conversion',
      'Boutique hospitality',
      'Property flip',
      'Mixed-use development',
      'Commercial conversion',
      'Additional rental units',
      'Joint venture',
      'Lease optimisation',
      'Land banking',
      'Sale',
    ],
    note:
      'Sometimes the recommendation is to change nothing — because the current use is already the Highest & Best Use. Our loyalty is to the evidence, not to construction.',
  },
  {
    index: '04',
    name: 'Deliver',
    tagline: 'Execute the strategy',
    summary:
      'Once a strategy is agreed, HROK executes it end-to-end through a vetted network of specialists — accountable to the returns the decision promised.',
    itemsLabel: 'Our network',
    items: ['Architects', 'Engineers', 'Lenders', 'Contractors', 'Legal'],
  },
  {
    index: '05',
    name: 'Drive Performance',
    tagline: 'Compound the value',
    summary:
      'The decision is not the end. We monitor the asset over its life, managing performance the way a fund manages capital.',
    poweredBy: 'MSHEE',
    itemsLabel: 'We track',
    items: ['Revenue', 'Occupancy', 'Yield', 'ROI', 'Cash flow', 'Portfolio performance'],
  },
];
