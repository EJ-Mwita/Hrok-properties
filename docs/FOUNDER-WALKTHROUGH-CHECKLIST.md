# HROK Properties — Founder Walkthrough Checklist (RC1)

**Status:** RC1 frozen — awaiting Founder approval
**Build:** clean · 8 pages · `astro check` 0 errors / 0 warnings / 1 hint
**Not deployed, not committed, not tagged, not published.**

---

## 1. Executive Summary

HROK Properties v2 is complete as a Release Candidate (RC1). The public site presents
the firm as a **Property Decision Intelligence & Owner's Advisory** practice, built on
the HROK Method™ and HROK Decision Framework™ (AXVORI → Highest & Best Use ← MSHEE),
with a single flagship, fully-evidenced case study (Mary Rhobi).

Executive Decisions ED-001 through ED-008 have been applied exactly as approved.
The canonical corporate descriptor is now consistent across metadata, homepage,
footer, logo, About, and all SEO/OG/structured-data surfaces. The build is clean
and every RC1 acceptance check passes.

The site is technically deployable. Remaining items before go-live are **operational,
not engineering** — legal counsel sign-off, environment configuration, and Founder
approval. Those are listed in §5–§7.

---

## 2. Pages Included in RC1

| # | Route | Purpose | Indexed |
|---|-------|---------|---------|
| 1 | `/` | Homepage — Hero, About, The Method, AXVORI, MSHEE, Decision Framework, Case study, Indicative Mandates, Syndication, Contact | Yes |
| 2 | `/case-studies` | Case Studies index (Mary Rhobi flagship) | Yes |
| 3 | `/investor-relations` | Investor Relations | Yes |
| 4 | `/governance` | Governance & institutional standards statement | Yes |
| 5 | `/legal/privacy-policy` | Privacy Policy (template — pending counsel) | Yes |
| 6 | `/legal/terms-of-use` | Terms of Use (template — pending counsel) | Yes |
| 7 | `/reports/angela` | Report #001 (Angela) — internal working draft | **No — noindex/nofollow, excluded from sitemap, unlinked** |
| 8 | `/404` | Not-found page | No |

**Sitemap:** 6 indexed URLs (excludes 404 and the noindex Angela report).

---

## 3. Executive Decisions Implemented (ED-001 → ED-008)

| ED | Decision | Implementation | Status |
|----|----------|----------------|--------|
| **ED-001** | Reframe Opportunities as **Indicative Mandates** | Removed status badges + yield/hold/minimum stats; added non-offer disclaimer; CTA → Investor Relations. `Opportunity` type reduced accordingly. | ✅ Applied |
| **ED-002** | Reposition **AXVORI** to current capability | AXVORI = Land & Valuation Intelligence (MoL 2023/2024 indicative values, HBU decision support); speculative features moved to a roadmap note. MSHEE / Decision Framework copy aligned. | ✅ Applied |
| **ED-003** | Publish a **Governance** statement | `/governance` page (philosophy, ethics, evidence-first, confidentiality, data integrity, reporting standards). | ✅ Applied |
| **ED-004** | Canonical descriptor **"Property Decision Intelligence & Owner's Advisory"** | Applied to `site.tagline`, `site.description` (SEO/OG/JSON-LD), Hero eyebrow + identity line, Logo sub, Footer statement, About "Discipline" fact. Legacy "property performance" removed (0 remaining). No other copy changed. | ✅ Applied |
| **ED-005** | RC1 launches **without Insights / Media** | Verified: no Insights/Media pages, nav items, or placeholder references exist. Nothing to remove. | ✅ Verified |
| **ED-006** | Governance **stays out of primary nav** | Not in primary nav. Discoverability improved within the existing footer hierarchy — added to the footer **Company** column (also retained in the footer legal-links row) and reachable via the About/Governance context. | ✅ Applied |
| **ED-007** | Maintain `/reports/angela` restricted | noindex/nofollow, excluded from sitemap, unlinked (0 inbound references). Maintained as-is — no further action. | ✅ Verified |
| **ED-008** | Rebuild, verify, freeze RC1, produce this checklist | Build clean; QA passed; RC1 frozen; checklist produced. | ✅ Complete |

---

## 4. Production Verification Summary

| Check | Result |
|-------|--------|
| `npm run build` | ✅ Clean — 8 pages in ~0.7s |
| `astro check` (types) | ✅ 0 errors, 0 warnings, 1 hint |
| Legacy "property performance" in source | ✅ None (0 matches) |
| Canonical descriptor in `<title>` / meta description / og:description | ✅ Present on homepage |
| Canonical descriptor across all pages (wordmark) | ✅ 8/8 pages |
| Homepage footer links `/governance` | ✅ Yes |
| `/governance` in sitemap | ✅ Yes |
| `/reports/angela` = noindex/nofollow | ✅ `content="noindex, nofollow"` |
| `/reports/angela` excluded from sitemap | ✅ Not present |
| Logo sub-descriptor layout (no regression) | ✅ Renders on one line, no nav collision |
| Console errors (homepage) | ✅ None |
| Sitemap URL count | ✅ 6 (indexed only) |

---

## 5. Remaining Operational Blockers

These are **not** engineering defects. They are external/operational dependencies.

1. **Legal counsel sign-off** — `/legal/privacy-policy` and `/legal/terms-of-use`
   are templates and must be reviewed/approved by counsel before go-live.
2. **Environment configuration** (currently inert by design):
   - `PUBLIC_FORMSPREE_ID` / `PUBLIC_CONTACT_ENDPOINT` — contact form is dormant until set.
   - `PUBLIC_PLAUSIBLE_DOMAIN` — analytics is dormant until set.
3. **Deployment identity** — Vercel requires commits authored by a verified team
   identity or the deploy is blocked. Use the verified committer when the Founder
   authorizes deployment.
4. **Report #001 (Angela)** — an internal working draft with pending "to be completed
   following market modelling" markers. It is intentionally restricted (ED-007) and is
   **not** a launch blocker; it stays out of the public/indexed surface until finalised.

---

## 6. Pre-Deployment Checklist (perform when Founder authorizes go-live)

- [ ] Counsel-approved Privacy Policy and Terms of Use in place.
- [ ] `PUBLIC_FORMSPREE_ID` (or `PUBLIC_CONTACT_ENDPOINT`) set — contact form live and test-submitted.
- [ ] `PUBLIC_PLAUSIBLE_DOMAIN` set (if analytics desired) and firing.
- [ ] Production domain (`hrokproperties.com`) DNS + SSL configured on Vercel.
- [ ] Commit authored by the **verified** team identity (avoids Vercel deploy block).
- [ ] Post-deploy: `sitemap.xml` and `robots` reachable; Angela report confirmed noindex in production.
- [ ] Post-deploy: spot-check homepage, case study media, Governance, and IR pages on production.

---

## 7. Founder Approval Checklist

Founder to confirm before authorizing commit/tag/deploy:

- [ ] **Positioning** — "Property Decision Intelligence & Owner's Advisory" is the correct public descriptor.
- [ ] **Case study** — Mary Rhobi figures, photography, and before/after walkthrough videos are approved for publication.
- [ ] **Indicative Mandates** — non-offer framing and disclaimer are acceptable.
- [ ] **AXVORI / MSHEE** — current-capability positioning (no over-claiming) is approved.
- [ ] **Governance** statement content is approved.
- [ ] **Investor Relations** content is approved.
- [ ] **Legal** — Privacy Policy and Terms of Use will be counsel-reviewed before go-live.
- [ ] **Report #001 (Angela)** — remains restricted/unpublished for now (confirmed).
- [ ] **Authorization** — approve proceeding to commit / tag / deploy.

---

*RC1 is frozen. No commit, tag, deploy, or publish has been performed. Awaiting Founder approval.*
