/**
 * whyHrok.ts — institutional differentiators and headline metrics.
 */

export type Differentiator = {
  title: string;
  description: string;
};

export const differentiators: Differentiator[] = [
  {
    title: 'Evidence, not estimation',
    description:
      'Every recommendation is grounded in official data and proprietary intelligence — never a broker’s guess.',
  },
  {
    title: 'Proprietary technology',
    description:
      'AXVORI and MSHEE are built in-house, giving clients an analytical edge no traditional agency can match.',
  },
  {
    title: 'Institutional discipline',
    description:
      'We underwrite property the way a fund underwrites capital: rigorous, returns-first, and accountable.',
  },
  {
    title: 'National coverage',
    description:
      'Reference pricing and land intelligence mapped across all 26 regions of mainland Tanzania.',
  },
];

export type Metric = { value: string; suffix?: string; label: string };

export const metrics: Metric[] = [
  { value: '9', label: 'Land-use classifications covered' },
  { value: '26', label: 'Regions mapped nationally' },
  { value: '7', suffix: '×', label: 'Integrated capabilities' },
  { value: '2023', label: 'MoL-calibrated reference data' },
];
