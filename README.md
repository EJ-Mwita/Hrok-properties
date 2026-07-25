# HROK Properties — v2

Institutional real estate **intelligence, investment and asset-optimisation**
platform for HROK Properties Limited (Dar es Salaam, Tanzania). A clean, modular
Astro application — the long-term digital infrastructure of the business, not a
throwaway marketing page.

## Principles

- **Component-driven.** Every homepage section is its own `.astro` component with
  its own scoped CSS and (where needed) scoped JS. Reorder/add/remove sections by
  editing `src/pages/index.astro` alone.
- **Data-driven & independently editable.** Section content lives in typed modules
  under `src/data/` — edit copy, services, opportunities and case studies without
  touching markup.
- **Design tokens.** The entire visual language (colour, type, spacing, motion)
  is defined once in `src/styles/tokens.css`. Change the brand globally from one
  file.
- **Assets are real files.** No inlined images and no single giant HTML file.
  Imagery lives under `public/images/**` as separate, lazy-loaded assets.
- **Performance & SEO first.** Static output, `display=swap` fonts, lazy images,
  prefetch, canonical + Open Graph + JSON-LD structured data on every page.
- **Accessible.** Skip link, semantic landmarks, focus-visible styles, reduced-
  motion support, labelled form controls.

## Structure

```
src/
  layouts/     BaseLayout.astro         — <head>, SEO, chrome, slots
  components/  Navigation, Hero, About, CoreServices, FeaturedOpportunities,
               WhyHrok, Axvori, Mshee, Syndication, InvestorRelations,
               Contact, Footer, + primitives (Button, SectionHeader, StatBlock,
               Logo, CaseStudyCard)
  pages/       index.astro, case-studies.astro, 404.astro
  styles/      tokens.css, global.css
  data/        site, services, opportunities, whyHrok, caseStudies (typed)
  lib/         seo.ts (titles, canonical, JSON-LD)
  utils/       reveal.ts (scroll-reveal enhancement)
public/
  images/  logos/  icons/  videos/
```

## Commands

```bash
npm install
npm run dev       # local dev server
npm run build     # static build → dist/
npm run preview   # serve the build
npm run check     # type + template diagnostics
```

## Future modules (architected to plug in)

AXVORI GIS · Land valuation · Property search · Listings · CRM · Investor
Dashboard · Syndication Portal · Mortgage Calculator · Title Intelligence ·
Market Analytics. Each attaches as a route/section or a scoped `server` island
via an adapter — no rewrite of the marketing site required. The AXVORI and MSHEE
sections are the anchors for their respective product modules.

## Notes

- The previous **Before & After renovation gallery** was intentionally removed
  from the homepage; transformation projects now live on **`/case-studies`**.
- The contact form is endpoint-agnostic — wire a Formspree/custom/serverless
  endpoint in `src/components/Contact.astro`'s scoped script when ready.
- Placeholder imagery is provided as branded SVGs; replace with compressed
  photography in `public/images/**` using the same paths.
