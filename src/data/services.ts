/**
 * services.ts — the seven integrated capabilities.
 * Add, remove or reorder services by editing this array only.
 */

export type Service = {
  index: string;
  title: string;
  summary: string;
  points: string[];
};

export const services: Service[] = [
  {
    index: '01',
    title: 'Property Intelligence',
    summary:
      'Instant, AI-assisted valuation across every land-use classification, calibrated to official Ministry of Lands reference pricing.',
    points: ['AXVORI valuation engine', 'MoL 2023 calibrated', 'All 9 land-use classes'],
  },
  {
    index: '02',
    title: 'Investment Advisory',
    summary:
      'Superior capital decisions built on market research, feasibility studies and rigorous highest-and-best-use analysis.',
    points: ['Feasibility studies', 'Market research', 'Highest-and-best-use'],
  },
  {
    index: '03',
    title: 'Development Advisory',
    summary:
      'Transforming underperforming assets through investment memoranda, financial modelling and institutional-grade due diligence.',
    points: ['Investment memoranda', 'Financial modelling', 'Due diligence'],
  },
  {
    index: '04',
    title: 'Implementation Management',
    summary:
      'Disciplined execution of redevelopment and renovation strategy — scoped, always, to the returns it generates.',
    points: ['Project delivery', 'Cost control', 'Returns-scoped'],
  },
  {
    index: '05',
    title: 'Asset Management',
    summary:
      'Maximising long-term performance through active, data-driven portfolio oversight and continuous optimisation.',
    points: ['Portfolio oversight', 'Performance analytics', 'Continuous optimisation'],
  },
  {
    index: '06',
    title: 'Hospitality Asset Management',
    summary:
      'Occupancy, revenue and guest experience optimised across hospitality-classified property and mixed-use estates.',
    points: ['Revenue management', 'Occupancy strategy', 'Guest experience'],
  },
  {
    index: '07',
    title: 'Investment Solutions',
    summary:
      'Connecting institutional and private capital with high-performing opportunities across the Tanzanian property market.',
    points: ['Capital raising', 'Syndication', 'Deal structuring'],
  },
];
