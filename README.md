# HROK Properties — Website

Standalone marketing + intelligence site for **HROK Properties**, a property
performance and asset optimization company (AXVORI land intelligence · MSHEE
mortgage intelligence).

This repository was extracted from the HROK Holdings monorepo as an independent
project using the **static passthrough** strategy: the entire experience is a
single self-contained document with inline CSS/JS and embedded imagery, so it is
preserved with 100% fidelity and served verbatim.

## Architecture

- **Astro** (`output: 'static'`) purely as a build/deploy wrapper.
- The whole site is [`public/index.html`](public/index.html). Astro copies
  `public/` into `dist/` byte-for-byte with **zero processing**, guaranteeing the
  design, animations, responsiveness, and functionality are identical to source.
- There is **no `src/pages/`** — `public/index.html` owns the root route `/`.
  Adding a page route would collide with it.

### External runtime dependencies (third-party CDNs)

The document loads these from the network at runtime (unchanged from source):

- Google Fonts — Cormorant Garamond, DM Sans, Space Mono
- Chart.js `4.4.1` (cdnjs)
- SheetJS / xlsx `0.18.5` (cdnjs)

> **Known, out-of-scope:** the AXVORI chat posts directly to
> `api.anthropic.com` from the browser without auth and will not function until a
> server-side proxy + API key are added. This is a **separate workstream** and is
> intentionally untouched by this extraction.

## Local development

```bash
npm install
npm run dev        # serves public/index.html at http://localhost:4321/
```

Production build + local verification of the real output:

```bash
npm run build      # writes dist/index.html (byte-for-byte copy of public/index.html)
npm run preview    # serves dist/
```

## Deployment

Target platform: **Vercel** (framework preset: Astro; build `astro build`; output
`dist`). See [`vercel.json`](vercel.json).

- **Canonical domain:** `hrokproperties.com`
- `hrokproperties.co.tz` is intended to redirect to the canonical domain at the
  platform level (configure in Vercel domains).

## Notes / open items

- The in-page contact block still displays `hrokproperties.co.tz` (email + website
  link). This is preserved as authored; update to `.com` only as a deliberate
  content decision.
- Gateway link "← Return to HROK Holdings" is hardcoded to
  `https://hrokholdings.com`.
