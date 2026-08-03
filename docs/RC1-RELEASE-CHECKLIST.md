# HROK Properties — Release Candidate 1 (RC1)
## Operational Release Checklist

> **Directive:** CTO Directive 026. Operational only — no product/UI/architecture
> changes. **Deployment is gated on Founder + CTO approval** (§2).
> **Status:** RC1 prepared, awaiting sign-off. **Not deployed.**
>
> Owners: **F** Founder · **C** CTO · **E** Engineering · **L** Legal · **B** Business/Exec
> Mark each item `[ ]` → `[x]` with initials + date. Do not deploy while any
> **P0 blocker** is open.

---

## 1. Production Blockers (must be closed — P0)

| # | Blocker | Owner | Status |
|---|---|---|---|
| 1.1 | **Indicative Mandates decision** — confirm the 3 opportunity cards are real mandates, or replace/remove the target-yield figures (disclaimer present but a credit committee still weighs them). | B/C | ☐ |
| 1.2 | **Legal sign-off** on Privacy Policy + Terms of Use (see §3). | L | ☐ |
| 1.3 | **Client consent** to publish the Mary Rhobi name, figures, photos and videos. | L/B | ☐ |
| 1.4 | **Analytics ID** provided → `PUBLIC_PLAUSIBLE_DOMAIN` set in Vercel. | E | ☐ |
| 1.5 | **Contact form endpoint** created (Formspree/serverless) → `PUBLIC_FORMSPREE_ID` / `PUBLIC_CONTACT_ENDPOINT` set. | E | ☐ |
| 1.6 | **Corporate mailboxes** (`invest@`, `capital@`) live + email-auth DNS (MX/SPF/DKIM/DMARC). | E/B | ☐ |
| 1.7 | **Verified contact + social** — emails, phone/WhatsApp `+255 754 640 371`, LinkedIn/Instagram URLs confirmed correct in `site.ts`. | B | ☐ |
| 1.8 | **Production domain** `hrokproperties.com` secured; Vercel project connected; `.co.tz` redirect decided. | E/B | ☐ |
| 1.9 | **Commit-author verification** — release commit authored by the verified Vercel team identity (`Ej_Mwita <pro@EJMwita.local>`); unverified authors are **blocked by Vercel** (known issue). | E | ☐ |
| 1.10 | No placeholder/illustrative assets remain misrepresented as verified (evidence integrity per Reporting Standard §5). | E/B | ☐ |

## 2. Executive Sign-offs

| # | Sign-off | Owner | Status |
|---|---|---|---|
| 2.1 | Positioning & content frozen (Property Decision Intelligence; HROK Method™; Decision Framework™). | F | ☐ |
| 2.2 | Mary Rhobi report approved as Institutional Reporting Standard v1.0. | F/C | ☐ **(granted)** |
| 2.3 | Indicative Mandates resolution approved (per 1.1). | F/B | ☐ |
| 2.4 | Investor Relations page content approved. | F/B | ☐ |
| 2.5 | **Final Go / No-Go for production deploy.** | **F + C** | ☐ |

## 3. Legal Sign-off

| # | Item | Owner | Status |
|---|---|---|---|
| 3.1 | Privacy Policy reviewed & approved by counsel (`/legal/privacy-policy`). | L | ☐ |
| 3.2 | Terms of Use reviewed & approved (`/legal/terms-of-use`). | L | ☐ |
| 3.3 | "No investment advice / not an offer or solicitation" disclaimers confirmed (Terms + Indicative Mandates). | L | ☐ |
| 3.4 | Data-protection compliance (Tanzania DPA / GDPR for diaspora/UK visitors); cookieless analytics confirmed (no consent banner required). | L | ☐ |
| 3.5 | Case-study figures & claims substantiated and permitted for publication. | L | ☐ |
| 3.6 | Trademark usage (™ HROK Method / HROK Decision Framework) verified. | L | ☐ |

## 4. Infrastructure Readiness

| # | Item | Owner | Status |
|---|---|---|---|
| 4.1 | Vercel project created; framework **Astro**; build `astro build`; output `dist`; Node ≥ 20. | E | ☐ |
| 4.2 | Production branch set; auto-deploy on push confirmed. | E | ☐ |
| 4.3 | All env vars set in Vercel (Production scope): `PUBLIC_PLAUSIBLE_DOMAIN`, `PUBLIC_FORMSPREE_ID`/`PUBLIC_CONTACT_ENDPOINT`. | E | ☐ |
| 4.4 | Domain DNS (A/CNAME) → Vercel; `www` + apex configured; auto-SSL issued. | E | ☐ |
| 4.5 | Email DNS (MX/SPF/DKIM/DMARC) verified (separate from site DNS). | E | ☐ |
| 4.6 | `site` (astro.config), `robots.txt` Sitemap URL, and canonical base all = production domain. | E | ☐ |
| 4.7 | Cache headers (`vercel.json`) applied to `_astro`, images, videos (immutable, 1yr). | E | ☐ |

## 5. Security Verification

| # | Item | Owner | Status |
|---|---|---|---|
| 5.1 | HTTPS enforced; **HSTS** header present (`Strict-Transport-Security`). | E | ☐ |
| 5.2 | Security headers live: `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`. | E | ☐ |
| 5.3 | No secrets in the repo; `.env` gitignored; only `.env.example` committed. | E | ☐ |
| 5.4 | `npm audit` reviewed — no high/critical vulnerabilities affecting the shipped static output. | E | ☐ |
| 5.5 | Third-party scripts limited to analytics (cookieless) + Google Fonts; no unexpected external calls. | E | ☐ |
| 5.6 | Contact-form spam protection enabled at the endpoint (Formspree honeypot/reCAPTCHA or equivalent). | E | ☐ |
| 5.7 | Form does not expose PII in URLs; POST only; endpoint over HTTPS. | E | ☐ |

## 6. Deployment Verification (on the RC1 preview/prod URL)

| # | Item | Owner | Status |
|---|---|---|---|
| 6.1 | Vercel build succeeds (incl. `postbuild` sitemap) with **0 errors**. | E | ☐ |
| 6.2 | All routes return 200: `/`, `/case-studies`, `/investor-relations`, `/legal/privacy-policy`, `/legal/terms-of-use`; `/404` renders. | E | ☐ |
| 6.3 | `sitemap.xml` (5 URLs) + `robots.txt` reachable and correct on the live domain. | E | ☐ |
| 6.4 | Canonical, OG (raster PNG), Twitter, JSON-LD correct on live domain; social-preview spot-checked. | E | ☐ |
| 6.5 | Case-study **videos play** (before/after, faststart) and **photos load**; evidence labels correct. | E | ☐ |
| 6.6 | **Contact form** submits to the live endpoint and an enquiry is received. | E/B | ☐ |
| 6.7 | **Analytics** registers a test pageview. | E | ☐ |
| 6.8 | Responsive check (mobile/tablet/desktop) + keyboard/skip-link + no console errors. | E | ☐ |
| 6.9 | Lighthouse (mobile) — Performance/SEO/Best-Practices/Accessibility spot-check acceptable. | E | ☐ |

## 7. Post-Launch Monitoring

| # | Item | Owner | Status |
|---|---|---|---|
| 7.1 | Uptime/availability monitor on the production URL (alerting configured). | E | ☐ |
| 7.2 | Analytics dashboard live; traffic sane in first 24–48h. | E/B | ☐ |
| 7.3 | Contact-form submissions confirmed arriving in the corporate inbox. | B | ☐ |
| 7.4 | Vercel build/runtime logs watched for errors post-deploy. | E | ☐ |
| 7.5 | Google Search Console: property verified, `sitemap.xml` submitted, indexing monitored. | E | ☐ |
| 7.6 | Core Web Vitals watched (field data) for the first week. | E | ☐ |
| 7.7 | Broken-link + 404 scan of the live site. | E | ☐ |

## 8. Rollback Plan

| # | Action | Owner |
|---|---|---|
| 8.1 | **Instant rollback:** in Vercel → Deployments, *Promote to Production* the previous known-good deployment (no rebuild). Primary mechanism. | E |
| 8.2 | **Code rollback:** `git revert` the release commit (or reset the production branch to the prior tag) and push. | E |
| 8.3 | **Tag the pre-release state** (e.g., `pre-rc1`) so there is a labelled restore point before promotion. | E |
| 8.4 | **DNS caution:** keep DNS TTLs low during cutover so domain changes can be reverted quickly. | E |
| 8.5 | **Branch safety:** keep the current production content intact until RC1 is verified live; do not delete the prior deployment. | E |
| 8.6 | **Rollback triggers (any):** site down > 5 min · broken case-study media · form failing · legal/factual error surfaced · security header regression. | F/C/E |
| 8.7 | **Comms:** notify Founder + CTO on any rollback with cause and ETA to fix. | E |

---

### Deployment authorisation

Deployment of HROK Properties RC1 to production is authorised **only** when all
**P0 blockers (§1)** are closed and the following have signed:

- Founder: ______________________  Date: __________
- CTO: __________________________  Date: __________
- Legal (for §3): ________________  Date: __________

_No deployment before this authorisation is complete._
