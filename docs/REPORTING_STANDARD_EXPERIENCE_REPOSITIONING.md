# HROK Institutional Reporting Standard — Experience Repositioning — v1.0 (FROZEN)

> **Status:** FROZEN. Approved by the CTO directive (Angela Report v1.1).
> **Canonical template:** the **Angela Property Decision Intelligence Report**
> (`src/pages/reports/angela.astro`) is the reference implementation for every
> future hospitality, resort, retreat and tourism-related report.
> **Rule:** future Experience Repositioning reports inherit this exact structure,
> design language and reasoning sequence. Content only — no design, typographic,
> spacing or component changes.

---

## 0. Where this sits in HROK's two standards

HROK maintains two permanent, parallel institutional reporting standards. Both are
HROK intellectual property.

| Standard | Canonical reference | Applies to |
| --- | --- | --- |
| **Asset Optimisation Standard** | Mary Rhobi Residence Optimisation Project (`src/data/caseStudies.ts` → `maryRhobi`, rendered via the frozen `/case-studies` pipeline) — see `INSTITUTIONAL-REPORTING-STANDARD.md` | Completed, verified income-asset optimisations |
| **Experience Repositioning Standard** | Angela Property Decision Intelligence Report (`src/pages/reports/angela.astro`) | Hospitality, resort, retreat and tourism-related repositioning |

**Positioning:** *Property Decision Intelligence* is the umbrella. *Experience
Repositioning* is one methodology within it. Report titles therefore read
"… Property Decision Intelligence Report", with the methodology named in the
eyebrow ("Report #NNN — Experience Repositioning").

## 1. What is locked

The report **structure, order, section language, components and design tokens** are
frozen. A new Experience Repositioning report is produced by **copying the Angela
page and replacing content only** — never by editing the design language, spacing
or components. It remains a standalone `/reports/<slug>` page, `noindex` until HROK
elects to publish, and is **never** moved into the frozen `/case-studies` pipeline
(which is reserved for completed, verified projects).

## 2. Locked section order

1. **Meta header** — Property Decision Intelligence eyebrow (with methodology + report number), title, subtitle, meta (Client, Location, Asset, Land Size, Status, Advisor)
2. **Report classification** — "not a renovation / architectural / valuation report"
3. **The HROK Philosophy** — leading with how people experience space; the highest-value-future question
4. **Executive Summary** — decision-making first, then the engagement brief
5. **Philosophy pull-quote** (gold)
6. **Commercial Dashboard** — projections held at "To be completed following market modelling" until modelling is done; nothing fabricated
7. **Executive Observation** — including the fixed institutional statement (see §3)
8. **Construction Quality Assessment** — defect schedule framed as *recoverable defects*
9. **HROK Property Assessment** — strengths, each with commercial rationale
10. **Market Validation** — reasoning, not statistics; includes **Observed Market Behaviour**
11. **Highest & Best Use Analysis** — first establish *why conventional residential rental is not recommended*, then two neutral Strategic Operating Models (A and B)
12. **Experience Strategy** — the value-creation matrix incl. the **Memory Created** column
13. **Competitive Advantage** — the interaction/moat statement (single gold panel)
14. **The HROK Investment Thesis** — the five-observation intellectual summary
15. **HROK Executive Recommendation** — the eight-step framework (see §4)
16. **Executive Recommendation panel** (highlighted)
17. **Final page** — closing lines + the fixed gold closing quotation (see §5)

## 3. Fixed institutional statement (Executive Observation)

> The principal issue affecting the asset is not architectural design, but execution
> quality during construction. HROK therefore distinguishes between structural
> capability and construction workmanship. While workmanship has materially reduced
> the property's commercial performance, the underlying asset remains highly capable
> of supporting alternative, higher-value operating models following rectification.

This wording is part of HROK's reporting language and is reused verbatim.

## 4. The HROK Experience Repositioning framework (eight steps)

Asset Recovery → Construction Rectification → Highest & Best Use Validation →
Operating Model Selection → Experience Design → Commercial Feasibility →
Implementation → Performance Monitoring.

## 5. Fixed closing quotation (gold pull-quote)

> "People rarely remember buildings.
> They remember how those buildings made them feel."
> — HROK Property Decision Intelligence™

## 5a. HPOS mapping (mandatory — the methodology reinforcement)

**HPOS — the HROK Method™ — is HROK's core intellectual property, and every
institutional report must reinforce it explicitly and consistently.** HPOS runs
in five sequential stages:

1. **Discover** — source/frame the opportunity
2. **Diagnose** — understand the asset (condition, strengths, market, Highest & Best Use)
3. **Decide** — recommend the highest-value strategy the evidence supports, and no more
4. **Deliver** — execute the agreed strategy end-to-end
5. **Drive Performance** — manage and compound the value over the asset's life

Every report must therefore:

- **Carry an HPOS methodology map** (rendered near the top, after the Executive
  Summary) stating that every conclusion is an output of HPOS — not opinion — and
  mapping each chapter to the HPOS stage it executes.
- **Tag every chapter with its HPOS stage** (the `report__stage-tag` element, or the
  stage prefix inside an aside's eyebrow) so the derivation is explicit on the page.
- **Order chapters so no recommendation precedes its HPOS analysis.** Discover →
  Diagnose chapters come first; Decide/Deliver/Drive-Performance outputs (Investment
  Thesis, Executive Recommendation) come last. Any early summary figure (e.g. the
  dashboard's Commercial Recommendation) must **defer** to the stage that derives it
  ("Derived at HPOS · Decide"), never assert the conclusion in advance.

## 6. Integrity rules (non-negotiable)

- **No fabricated figures.** Financial projections are held pending market modelling
  and shown as "To be completed following market modelling".
- **Market intelligence is qualitative** unless verified figures exist — reasoning,
  not invented statistics.
- **Neutrality at Highest & Best Use.** Both operating models are presented as
  viable; model selection depends on the owner and follows commercial feasibility.
- **No design drift.** Typography, spacing, tokens and components are inherited
  unchanged from the Mary Rhobi / ProjectReport language.
- **Media is genuine and correctly labelled** — never present another asset's imagery
  as the subject property's.

## 7. Producing a new Experience Repositioning report

1. Copy `src/pages/reports/angela.astro` to `src/pages/reports/<slug>.astro`.
2. Replace content only — meta, dashboard (held pending), sections, matrix, thesis.
3. Keep `noindex` until HROK elects to publish.
4. Build; verify the integrity rules in §6 before circulation.

_This standard is the source of truth for Experience Repositioning reports. If a
report cannot be produced by editing content alone, stop — the change is out of scope
for v1.0._
