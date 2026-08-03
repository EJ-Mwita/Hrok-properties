# HROK Institutional Reporting Standard — v1.0 (FROZEN)

> **Status:** FROZEN. Approved by Executive Management.
> **Canonical template:** the **Mary Rhobi Residence Optimisation Project**
> (`src/data/caseStudies.ts` → `maryRhobi`) is the reference implementation.
> **Rule:** every future completed HROK Asset Optimisation Report inherits this
> exact structure. No design or structural changes — content only, and only for
> factual corrections.

---

## 1. What is locked

The report **structure, order, components and data schema** are frozen. A new
report is produced by **appending a data entry** to `caseStudies.ts` — never by
editing components or layout.

**Frozen render pipeline:**
`src/pages/case-studies.astro` → `ProjectReport.astro` →
`CommercialDashboard.astro` + `ProjectEvidence.astro`.

## 2. Locked report section order

1. **Meta header** — title, Client, Location, Status, Developer
2. **Hero** — the completed (Optimised Asset) exterior photograph
3. **Executive Summary**
4. **Philosophy Statement** (fixed pull-quote)
5. **Commercial Dashboard** (early — the primary credibility asset)
6. **The Challenge**
7. **HROK Property Assessment**
8. **Highest & Best Use Analysis**
9. **HROK Recommendation**
10. **Implementation**
11. **Investment Outcome**
12. **Executive Recommendation** (highlighted panel)
13. **Project Evidence** (supporting, curated — not a gallery)

The **Commercial Dashboard, Investment Outcome and Executive Recommendation are
the primary focus.** Media exists to support, never to dominate.

## 3. Locked Project Evidence structure

Grouped by the investment transformation (no room-by-room forcing):

- **Original Asset** — before exterior photograph + before exterior walkthrough
- **Optimised Asset** — completed exterior photograph + completed interior
  photograph + after walkthrough

## 4. Data schema (the contract)

`CaseStudy` in `src/data/caseStudies.ts` — key fields: `title, client, clientNote,
location, developer, status, flagship, recommendation, headline`, teaser fields
(`challenge, approach, outcome, metrics, image`), `report[]` (the named sections),
`dashboard[]` (grouped figures), and `evidence.groups[]` (Original / Optimised,
each with photo/video items and a `supplied` flag).

## 5. Integrity rules (non-negotiable)

- **Only completed and verified projects** are published.
- **Evidence must be genuine and correctly labelled** — a "before" asset must show
  the pre-optimisation property; an "after" asset must show the completed project.
  Never present finished work as "before."
- **No room-by-room comparison** where matching evidence does not exist; a
  `supplied: false` slot renders an honest placeholder.
- **Dashboard figures are verified** and must not be altered without a factual
  correction directive.
- **Media is optimised for web only** — crop/compress. No artificial enhancement
  or alteration of content.
- **No exaggeration** anywhere in the report.

## 6. Adding a new completed project

1. Optimise the verified media (photos → web JPEG; videos → H.264 + faststart)
   into `public/images/case-studies/<slug>/` and `public/videos/<slug>/`.
2. Append a `CaseStudy` entry to `caseStudies.ts` matching the schema; set each
   evidence `supplied: true` only when the verified asset is in place.
3. Build. The report renders automatically through the frozen pipeline; the
   project also appears on the homepage Proof section and the sitemap.
4. Verify the six integrity checks (§5) before publication.

_This standard is the source of truth. If a report cannot be produced by editing
data alone, stop — the change is out of scope for v1.0._
