# Nadara Clinic — website

Bilingual (Arabic RTL default, English LTR) marketing site for Nadara Clinic, Mansoura.
Visitor-facing only: there is no admin panel, database or stored form data. All content
is read at build time from `data/*.json` and `messages/*.json`.

> **Status: preview.** Prices, medical copy, images and legal text await clinic approval.
> Preview builds are `noindex` and blocked in `robots.txt`. See
> [`docs/LAUNCH_CHECKLIST.md`](docs/LAUNCH_CHECKLIST.md) before any public release.

## Stack

- Next.js 16 (App Router, all pages statically generated), React 19, strict TypeScript
- Tailwind CSS 4 (design tokens in `src/app/globals.css` → `@theme`)
- next-intl 4 (`/ar` and `/en`, `localePrefix: "always"`, `/` → `/ar`)
- Motion (services mega menu only), Radix Dialog and Accordion, lucide-react icons
- Vitest (data and logic), Playwright (smoke tests)
- Self-hosted Alexandria and Manrope variable fonts (no Google Fonts requests)

## Getting started

```bash
npm ci
```

```bash
npm run dev
```

Open http://localhost:3000. You land on `/ar`.

## Scripts

| Script | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` / `npm start` | Production build / serve it |
| `npm run lint` | ESLint |
| `npm run typecheck` | `tsc --noEmit` |
| `npm test` | Vitest: price data (17 groups / 74 rows, CSV cross-check), content rules, message key parity, WhatsApp link and filter logic |
| `npm run test:e2e` | Playwright smoke tests (needs `npm run build` first; starts `next start` on port 3100) |
| `npm run validate` | All of the above in order |

Playwright uses the installed Chromium. On a new machine, run `npx playwright install chromium` once.

## Environment variables

All variables are optional and public (`NEXT_PUBLIC_*`). There are **no secrets** in this project. See `.env.example`.

| Variable | Default | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_STAGE` | `preview` | `preview` sets `noindex` everywhere and blocks crawlers in `robots.txt`. Set it to `production` **only after clinic approval**. |
| `NEXT_PUBLIC_SITE_URL` | `http://localhost:3000` | Absolute origin for canonical URLs, hreflang, the sitemap, Open Graph and JSON-LD. |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | `201022564555` | The clinic's WhatsApp number in international format (digits only). Every contact button on the site opens a chat with it. The default is the El Mashaya mobile listed publicly; replace it with the number on the clinic's Facebook page. |
| `NEXT_PUBLIC_GA_ID` | unset | GA4 measurement id. When unset, no analytics code ships and no consent banner shows. When set, GA loads only after the visitor accepts the consent banner, and the CSP allows Google's hosts. |

## Project layout

```
data/                 canonical content (prices.json is the source of truth; prices.csv is a cross-check)
messages/{ar,en}.json UI copy
src/app/[locale]/     routes (see below), sitemap.ts, robots.ts
src/components/       layout, home, offers, partners, ui
src/content/          small typed content modules (concerns, technology, gallery, legal drafts)
src/lib/data/         typed loaders over data/*.json (prices, clinic, filtering)
src/lib/whatsapp.ts   WhatsApp chat link with a short opening message
src/proxy.ts          next-intl locale routing (Next 16 "proxy", formerly middleware)
tests/unit, tests/e2e
docs/                 editor guide, asset audit, launch checklist, deployment, test report, screenshots
source-assets/        original posters and design references: audit only, never served or deployed
```

Routes, under both `/ar` and `/en`: home, `about`, `services`, `services/[slug]` (7 specialties),
`offers`, `technology`, `doctors`, `doctors/[slug]` (verified, published clinicians only; none yet),
`partners`, `branches`, `branches/[slug]`, `faq`, `privacy`, `terms`.

## Content rules built into the code

- **Prices** render exactly what `data/prices.json` holds:
  - all 17 groups and 74 rows;
  - nulls show as "Not listed";
  - range, starting-at and package totals are labeled as such.
  A group shows as a live offer (with a strike-through "before" price) only when the clinic marks it `published` and it carries an unexpired `valid_until` date. Today every group is "pending".
- **Doctors and testimonials:** no clinician or testimonial is shown until it is verified and published in `data/clinic-content.json`. No AI portraits are used.
- **Contact:** there is no booking form. Every contact button opens a WhatsApp chat with the clinic, with a short opening line naming the service or branch the visitor was looking at. The visitor sends it from their own WhatsApp; the site stores and sends nothing.
- **Partners:** partners appear as text names until logo usage permission is confirmed.
- **Disclosure:** AI imagery is disclosed in place.

Editing content: [`docs/EDITOR_GUIDE.md`](docs/EDITOR_GUIDE.md). Deployment: [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md).
