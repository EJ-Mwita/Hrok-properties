/**
 * caseStudies.ts — verified, completed HROK projects only.
 *
 * CONTENT GOVERNANCE: only completed and verifiable projects may appear
 * on the public website. Placeholder / in-progress engagements are not
 * published here. The component architecture is data-driven, so a
 * future completed project is added simply by appending an entry.
 */

/** One figure in the institutional commercial dashboard. */
export type DashboardFigure = {
  label: string;
  value: string;
  note?: string;
  emphasis?: boolean;
};

export type DashboardGroup = {
  heading: string;
  figures: DashboardFigure[];
};

/** A named section of the full institutional report. */
export type ReportSection = {
  heading: string;
  body: string[];
};

/**
 * Curated Project Evidence — a small, supporting set (not a gallery),
 * structured as the asset's investment transformation per Executive
 * Management: an "Original Asset" group and an "Optimised Asset" group,
 * each mixing photograph(s) and a walkthrough video. `supplied: false`
 * renders a labelled placeholder so the layout is stable until a
 * verified asset is provided at the same path. No room-by-room
 * comparison is implied where evidence does not exist.
 */
export type EvidencePhoto = {
  kind: 'photo';
  caption: string;
  src: string;
  alt: string;
  supplied: boolean;
};
export type EvidenceVideo = {
  kind: 'video';
  caption: string;
  src: string;
  supplied: boolean;
};
export type EvidenceItem = EvidencePhoto | EvidenceVideo;
export type EvidenceGroup = {
  label: string;
  note?: string;
  items: EvidenceItem[];
};
export type ProjectEvidence = {
  groups: EvidenceGroup[];
};

/**
 * Attributed voices on the project — Founder Perspective and Client
 * Testimonial. The portrait and the quote each carry a `supplied` flag;
 * where false, a labelled placeholder renders so the layout is stable
 * until the authenticated asset / text is provided. No quote is ever
 * fabricated — placeholder copy only until supplied.
 */
export type Portrait = { src: string; alt: string; supplied: boolean };
export type Quote = { text: string; attribution: string; role?: string; supplied: boolean };
export type VoiceVideo = { src: string; caption: string; supplied: boolean };
export type FounderPerspective = { portrait: Portrait; quote: Quote; walkthrough?: VoiceVideo };
export type ClientTestimonial = { portrait: Portrait; quote: Quote };

export type CaseStudy = {
  slug: string;
  title: string;
  client?: string;
  clientNote?: string;
  location: string;
  developer?: string;
  discipline: string;
  year: string;
  status: string;
  flagship?: boolean;
  /** The decision HROK reached — the product the client paid for. */
  recommendation: string;
  headline: string;
  /** Short teaser fields (used by the homepage Proof card). */
  challenge: string;
  approach: string;
  outcome: string;
  metrics: { value: string; label: string }[];
  image: string;
  /** Full institutional report (present on flagship projects). */
  report?: ReportSection[];
  dashboard?: DashboardGroup[];
  evidence?: ProjectEvidence;
  founderPerspective?: FounderPerspective;
  testimonial?: ClientTestimonial;
};

const maryRhobi: CaseStudy = {
  slug: 'mary-rhobi-residence',
  title: 'Mary Rhobi Residence Optimisation Project',
  client: 'Mary Rhobi',
  clientNote: 'UK Diaspora Property Owner',
  location: 'Mikocheni B, Dar es Salaam',
  developer: 'HROK Properties',
  discipline: 'Asset Optimisation',
  year: '2024',
  status: 'Completed',
  flagship: true,
  recommendation: 'Reposition to a premium, professionally-managed rental asset',
  headline:
    'A diaspora-owned residence transformed from an underperforming asset into a premium income-producing property.',
  // --- Teaser (homepage Proof card) ---
  challenge:
    'A UK-based owner held a Mikocheni B residence earning TZS 500,000 a month — far below its potential, with no active management and a configuration mismatched to real demand.',
  approach:
    'HROK assessed the asset through the HROK Decision Framework™ and established that its existing use was not its Highest & Best Use.',
  outcome:
    'Repositioned and professionally managed, the residence now earns TZS 4,000,000 a month at an open market value of TZS 650,000,000 — TZS 380,000,000 of value created.',
  metrics: [
    { value: '140.7%', label: 'ROI' },
    { value: '17.8%', label: 'Gross yield' },
    { value: '8×', label: 'Rental uplift' },
  ],
  image: '/images/case-studies/mary-rhobi/optimised-exterior.jpg',
  // --- Full institutional report ---
  report: [
    {
      heading: 'Executive Summary',
      body: [
        'HROK Properties optimised a residential asset in Mikocheni B, Dar es Salaam, on behalf of Mary Rhobi, a UK-based diaspora property owner. Applying the HROK Decision Framework™, HROK established that the property’s existing use materially underperformed its potential, and recommended a repositioning to a premium, professionally-managed rental use.',
        'Against total capital of TZS 270,000,000, the completed project delivered an open market value of TZS 650,000,000 — TZS 380,000,000 of value created — while lifting monthly rental income eightfold, from TZS 500,000 to TZS 4,000,000. The asset now returns a 17.8% gross yield and a 140.7% return on investment.',
      ],
    },
    {
      heading: 'The Challenge',
      body: [
        'The owner held a well-located Mikocheni B residence that was earning only TZS 500,000 per month — a fraction of what comparable, well-configured assets in the sub-market command.',
        'Remote, cross-border ownership meant no active management and no evidence-based view of the asset’s best use. The property was being evaluated for what it was, not for what it could become.',
      ],
    },
    {
      heading: 'HROK Property Assessment',
      body: [
        'HROK conducted a full assessment of the asset — title and condition, physical potential, local tenant demand, and comparable rents — quantified through AXVORI and calibrated to official Ministry of Lands reference pricing.',
        'The assessment confirmed strong, under-served demand for premium managed residential accommodation in the immediate sub-market, and identified clear physical scope to reconfigure the residence to meet it.',
      ],
    },
    {
      heading: 'Highest & Best Use Analysis',
      body: [
        'Each viable use was tested against the four-part standard of the HROK Decision Framework™: legally permissible, physically possible, financially feasible, and maximally productive.',
        'The existing use was legally permissible and physically stable, but failed the “maximally productive” test — it left substantial income and value unrealised. A repositioned premium rental configuration cleared all four tests and produced the strongest risk-adjusted return.',
      ],
    },
    {
      heading: 'HROK Recommendation',
      body: [
        'HROK recommended repositioning the residence into a premium, professionally-managed rental asset, with a scoped renovation of TZS 90,000,000 justified strictly by the income and value it would generate.',
        'The recommendation was driven by evidence, not construction: the works were sized to the return, not the reverse.',
      ],
    },
    {
      heading: 'Implementation',
      body: [
        'HROK delivered the project end-to-end as developer, through its vetted network of architects, engineers and contractors, to an institutional standard and a disciplined scope.',
        'Total capital deployed was TZS 270,000,000 — TZS 180,000,000 in acquisition and TZS 90,000,000 in renovation — after which the asset was placed under active, professional management.',
      ],
    },
    {
      heading: 'Investment Outcome',
      body: [
        'The completed asset lets at TZS 4,000,000 per month — an eightfold increase — generating TZS 48,000,000 in annual rental income.',
        'Its open market value reached TZS 650,000,000, TZS 380,000,000 above total capital deployed, at a 17.8% gross yield and a 140.7% return on investment — the economics set out in the commercial dashboard above.',
      ],
    },
  ],
  dashboard: [
    {
      heading: 'Capital Deployed',
      figures: [
        { label: 'Purchase Price', value: 'TZS 180,000,000' },
        { label: 'Renovation Investment', value: 'TZS 90,000,000' },
        { label: 'Total Capital', value: 'TZS 270,000,000', emphasis: true },
      ],
    },
    {
      heading: 'Value',
      figures: [
        { label: 'Open Market Value', value: 'TZS 650,000,000' },
        { label: 'Value Created', value: 'TZS 380,000,000', emphasis: true, note: 'over total capital' },
      ],
    },
    {
      heading: 'Rental Income',
      figures: [
        { label: 'Rental — Before', value: 'TZS 500,000', note: 'per month' },
        { label: 'Rental — After', value: 'TZS 4,000,000', note: 'per month', emphasis: true },
        { label: 'Annual Rental', value: 'TZS 48,000,000' },
      ],
    },
    {
      heading: 'Returns',
      figures: [
        { label: 'Gross Yield', value: '17.8%', emphasis: true },
        { label: 'Return on Investment', value: '140.7%', emphasis: true },
      ],
    },
  ],
  // Project Evidence — structured per Executive Management as the asset's
  // investment transformation (not a room-by-room comparison). Original
  // Asset: before exterior photograph + before exterior walkthrough.
  // Optimised Asset: completed exterior photograph + completed interior
  // photograph + after walkthrough. Verified assets supplied by HROK
  // Properties and placed at the paths below.
  evidence: {
    groups: [
      {
        label: 'Before',
        note: 'The residence as acquired, prior to transformation.',
        items: [
          {
            kind: 'photo',
            caption: 'Before exterior photograph',
            src: '/images/case-studies/mary-rhobi/original-exterior.jpg',
            alt: 'The Mary Rhobi residence exterior in its original condition, before optimisation',
            // Official Original Asset still — the sharpest exterior frame from
            // the verified before walkthrough (authorised by Executive Mgmt);
            // web-optimised only, no enhancement.
            supplied: true,
          },
          {
            kind: 'video',
            caption: 'Before exterior walkthrough',
            src: '/videos/mary-rhobi/before-walkthrough.mp4',
            supplied: true,
          },
        ],
      },
      {
        label: 'Construction / Transformation',
        note: 'The residence mid-transformation, during structural works.',
        items: [
          {
            kind: 'photo',
            caption: 'Structural works underway',
            src: '/images/case-studies/mary-rhobi/construction-01.jpg',
            alt: 'The Mikocheni B residence during transformation, with new blockwork being raised',
            supplied: true,
          },
          {
            kind: 'photo',
            caption: 'Reconfiguration in progress',
            src: '/images/case-studies/mary-rhobi/construction-02.jpg',
            alt: 'Renovation works in progress at the Mikocheni B residence, a new opening being formed',
            supplied: true,
          },
          {
            kind: 'video',
            caption: 'Transformation-phase walkthrough',
            src: '/videos/mary-rhobi/construction-walkthrough.mp4',
            supplied: true,
          },
        ],
      },
      {
        label: 'Final Result',
        note: 'The completed, repositioned asset.',
        items: [
          {
            kind: 'photo',
            caption: 'Completed exterior photograph',
            src: '/images/case-studies/mary-rhobi/optimised-exterior.jpg',
            alt: 'The Mary Rhobi residence exterior on completion, after optimisation',
            supplied: true,
          },
          {
            kind: 'photo',
            caption: 'Completed kitchen',
            src: '/images/case-studies/mary-rhobi/optimised-interior.jpg',
            alt: 'The completed, professionally finished kitchen of the Mikocheni B residence',
            supplied: true,
          },
          {
            kind: 'photo',
            caption: 'Completed living space',
            src: '/images/case-studies/mary-rhobi/optimised-living.jpg',
            alt: 'A furnished, completed apartment living room in the optimised Mikocheni B residence',
            supplied: true,
          },
          {
            kind: 'video',
            caption: 'After walkthrough',
            src: '/videos/mary-rhobi/after-walkthrough.mp4',
            supplied: true,
          },
        ],
      },
    ],
  },
  // Founder Perspective — portrait and quote to be supplied and attributed
  // by HROK. No quote is fabricated; a labelled placeholder renders until
  // the authenticated portrait and words are provided.
  founderPerspective: {
    portrait: {
      src: '/images/case-studies/mary-rhobi/founder-portrait.jpg',
      alt: 'Emmanuel Mwita, HROK co-founder, on site during the Mikocheni B transformation',
      supplied: true,
    },
    quote: {
      text: '',
      attribution: 'Emmanuel Mwita',
      role: 'Co-Founder & Executive Director, HROK',
      supplied: false,
    },
    walkthrough: {
      src: '/videos/mary-rhobi/founder-walkthrough.mp4',
      caption: 'Founder walkthrough of the completed asset',
      supplied: true,
    },
  },
  // Client Testimonial — the client is the known Mary Rhobi; the testimonial
  // words and client photograph are to be supplied. Placeholder until then.
  testimonial: {
    portrait: {
      src: '/images/case-studies/mary-rhobi/client-portrait.jpg',
      alt: 'Mary Rhobi, HROK Properties client',
      supplied: false,
    },
    quote: {
      text: '',
      attribution: 'Mary Rhobi',
      role: 'UK Diaspora Property Owner',
      supplied: false,
    },
  },
};

export const caseStudies: CaseStudy[] = [maryRhobi];
