# Test report

Run on 2026-12-10 in a Linux container: Node 22, Chromium 1243 (Playwright 1.63), against `next build && next start`.

| Check | Command | Result |
| --- | --- | --- |
| Lint | `npm run lint` | 0 problems |
| Types | `npm run typecheck` | 0 errors (strict) |
| Unit and data | `npm test` | **34 / 34 passed** |
| Production build | `npm run build` | 48 static pages, plus `robots.txt`, `sitemap.xml` and icons |
| Smoke (E2E) | `npm run test:e2e` | **117 passed, 3 skipped by design** (mobile-only and keyboard-only tests), 0 failed |

## What the unit tests cover (`tests/unit`)

- **Price data:**
  - exactly 17 groups and 74 rows; unique ids; every row has every column of its group;
  - exact spot values, including nulls, ranges and starting-at prices;
  - row-by-row equality with `data/prices.csv`;
  - only `laser-pulses` is limited to the station branch;
  - every group is pending; all 14 source notes are annotated; each group maps to a specialty.
- **Status rule:** a group is live only if it is `published` **and** inside its `valid_from` / `valid_until` window. Undated groups are never live.
- **Content rules:**
  - 7 specialties and 2 branches;
  - 7 anniversary partners, with Fusion as an additional participant;
  - no published doctors or testimonials;
  - every referenced image exists;
  - the Arabic and English message files have identical keys.
- **Booking:**
  - validation: branch required; date between today and +60 days (Cairo time);
  - the WhatsApp text contains only service, branch and preferred time;
  - `wa.me` link encoding.
- **Prices:** EGP formatting in both locales; filters (tab, Arabic search ignoring diacritics, unit type, branch, max price).

## What the smoke tests cover (`tests/e2e/smoke.spec.ts`)

Viewports: mobile 390×844 (touch), tablet 768×1024, desktop 1440×900.

- **All 15 routes × 2 locales:** HTTP 200; correct `lang` / `dir`; exactly one `h1`; **no horizontal overflow**; **no broken images** (lazy images forced to load); **no console errors**.
- **Redirects and errors:** `/` redirects to `/ar`; unknown routes and unknown doctor slugs return 404 in both locales.
- **Keyboard:** the skip link is the first focusable element.
- **Language switch:** keeps the route and the query string (`/en/offers?specialty=laser` → `/ar/offers?specialty=laser`).
- **Offers page:**
  - shows 17 groups / 74 rows;
  - "Not listed" appears for null prices;
  - the package filter shows the package-total note;
  - the starting-at filter shows "From EGP …";
  - an empty search shows the empty state; reset works;
  - Arabic search works.
- **Partners:** the anniversary filter shows 7 partners; the marquee pause button toggles.
- **Booking:** submitting with no branch shows the error summary. A valid submission shows the hand-off panel with a `tel:` link and a `https://wa.me/<number>?text=` link. No query string is added to the page URL, so no personal data goes into URLs.
- **Mobile menu:** opens and closes with Escape.
- **Reduced motion:** no content is left hidden by reveal animations.

## Lighthouse 12 (actual scores)

These runs used a production-stage build served locally. Mobile is Lighthouse's default emulation (Moto G Power, simulated slow 4G, 4× CPU throttle); desktop uses `--preset=desktop`.

| Page | Device | Perf | A11y | Best practices | SEO | LCP | CLS | TBT |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `/ar` | mobile | 82 | 100 | 100 | 100 | 3.9 s | 0 | 278 ms |
| `/ar` | desktop | 99 | 100 | 100 | 100 | 0.9 s | 0 | 54 ms |
| `/en` | mobile | 81 | 100 | 100 | 100 | 3.8 s | 0 | 335 ms |
| `/en` | desktop | 100 | 100 | 100 | 100 | 0.8 s | 0 | 27 ms |
| `/ar/offers` | mobile | 91 | 100 | 100 | 100 | 2.6 s | 0 | 282 ms |
| `/ar/offers` | desktop | 100 | 100 | 100 | 100 | 0.7 s | 0 | 6 ms |
| `/en/partners` | mobile | 89 | 100 | 100 | 100 | 3.7 s | 0 | 124 ms |
| `/en/partners` | desktop | 100 | 100 | 100 | 100 | 0.7 s | 0 | 14 ms |
| `/en/booking` | mobile | 91 | 100 | 100 | 100 | 3.1 s | 0 | 165 ms |
| `/en/booking` | desktop | 100 | 100 | 100 | 100 | 0.7 s | 0 | 11 ms |

Notes:

- **Preview builds score 61 for SEO** (`NEXT_PUBLIC_SITE_STAGE=preview`, the default). This is intentional: `noindex` and the `robots.txt` disallow fail Lighthouse's "is crawlable" audit.
- **Fixed during QA:**
  - The route-level `loading.tsx` streamed a skeleton into the static HTML and shifted the footer. CLS was 0.47 on home; removing the file brought it to 0, and home mobile Performance rose from 60 to 82.
  - 12 px text at 60% white had a contrast ratio of 4.32:1; it is now 80% white.
  - Gallery alt text duplicated the visible captions; images are now `alt=""` with a `figcaption`.
  - The language switcher's accessible name didn't include its visible label; it now does.
- **Known follow-up:** on mobile home, the LCP is the hero image (already `fetchpriority="high"`), which needs about 1.5 s to download on simulated slow 4G, plus hydration delay. Options: a lighter mobile hero crop or a lower image quality, after the clinic picks final imagery.
- Lighthouse was run locally, not against a Vercel deployment. Real-network numbers on Vercel's CDN still need checking on the preview.

## Screenshots (`docs/screenshots`)

Captured at device scale factor 2 (the full-page capture is at 1×):

- desktop: `desktop-ar-home`, `desktop-en-home`, `desktop-en-offers`, `desktop-ar-partners`, `desktop-ar-service-laser`
- mobile: `mobile-ar-home`, `mobile-en-home`, `mobile-ar-offers`, `mobile-ar-booking`
- tablet: `tablet-en-branches`
- full page: `full-desktop-ar-home.jpg`
