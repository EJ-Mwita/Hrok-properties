/**
 * whyHrok.ts — institutional differentiators and headline metrics,
 * framed around Property Decision Intelligence: clients pay HROK for
 * the decision, not the construction.
 */

export type Differentiator = {
  title: string;
  description: string;
};

export const differentiators: Differentiator[] = [
  {
    title: 'We sell the decision, not the works',
    description:
      'Clients hire HROK for the answer to one question — what is the highest-value use of this property? The construction is downstream of the decision.',
  },
  {
    title: 'Evidence, not estimation',
    description:
      'Every recommendation is grounded in official data and proprietary analysis. Sometimes the evidence says change nothing — and we say so.',
  },
  {
    title: 'Proprietary intelligence',
    description:
      'AXVORI determines the strategy and MSHEE finances and measures it — an analytical edge no traditional agency or contractor can match.',
  },
  {
    title: 'Institutional discipline',
    description:
      'We underwrite property the way a fund underwrites capital: rigorous, returns-first, accountable to the decision we recommended.',
  },
];

export type Metric = { value: string; suffix?: string; label: string };

export const metrics: Metric[] = [
  { value: '9', label: 'Land-use classifications analysed' },
  { value: '26', label: 'Regions mapped nationally' },
  { value: '12', label: 'Strategic outcomes evaluated' },
  { value: '2023', label: 'MoL-calibrated reference data' },
];
