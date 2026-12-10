# Editor guide

There is no admin panel. Content lives in JSON files in this repository. Every edit follows the same steps:

1. Edit the file.
2. Run `npm test` to catch broken data.
3. Commit, which makes Vercel build a preview.
4. Check the preview, then promote it.

Arabic is the primary language. Every visible string has an Arabic and an English version. Write Arabic in the feminine form of address (the site already does this) and use Latin digits.

## Where things live

| What | File |
| --- | --- |
| Prices (17 groups / 74 rows) | `data/prices.json` (canonical). Keep `data/prices.csv` in sync: a test compares them. |
| Price notes shown to visitors, English item names | `src/lib/data/price-annotations.ts` |
| Specialties, branches, partners, events, doctors, testimonials | `data/clinic-content.json` |
| Interface copy (headings, buttons, FAQ) | `messages/ar.json` and `messages/en.json`. Both must have the same keys; a test enforces this. |
| Technology / devices | `src/content/technology.ts` |
| Concern finder on the home page | `src/content/concerns.ts` |
| Anniversary photo captions | `src/content/gallery.ts` |
| Privacy and terms (draft) | `src/content/legal.ts`. Update `LEGAL_UPDATED` when you change them. |
| Images | `public/images/...`. Record where each image came from and its permission in `docs/ASSET_AUDIT.md`. |

## Prices

Each row in `data/prices.json` → `groups[].items[]` has `prices_egp` values for the group's `columns`, for example `before` / `offer`, or `session` / `package_4`.

- **Unknown price:** use `null`. The site shows "Not listed" and never invents a number.
- **Starting-at price:** set `"price_kind": "starting_at"`.
- **Price range:** set `"price_kind": "range"` with `range_min_egp` and `range_max_egp`.
- **Package columns** (`package_*`, `full_course`) are totals. The site labels them "Package total".
- **Branch-only group:** a group sold at one branch only gets that branch's id in `branch_id` (`"mashaya"` or `"station"`). Use `null` when the source does not say.
- **New group or row:**
  1. Use a new unique `id`.
  2. Map the group to a specialty in `data/clinic-content.json` → `specialties[].price_group_ids`.
  3. Update `group_count` / `row_count` and the counts asserted in `tests/unit/data.test.ts`.

### Publishing a group as a live offer

All groups are currently **pending**: the posters we received are undated. The site shows them as reference prices, with the note "Confirm with the branch". To show a group as a live offer, with the "before" price struck through, add these three fields to the group:

```json
"approval_status": "published",
"valid_from": "2027-01-01",
"valid_until": "2027-01-31"
```

`valid_until` is required. Undated offers are never shown as live. Dates are checked against Cairo time **when the site is built**, so redeploy when an offer starts or ends. You can also schedule a daily redeploy with a Vercel Deploy Hook.

### Source notes

Notes in `notes_ar` that should appear on the site need a matching entry in `NOTE_ANNOTATIONS` (`price-annotations.ts`) with `audience: "public"` and an English translation. Notes without a match stay internal and are never shown.

## Doctors

The doctors page shows a respectful empty state until real records exist. To publish a clinician, add an object to `doctors` in `data/clinic-content.json` with these fields:

- `slug`;
- `nameAr` / `nameEn`;
- `titleAr` / `titleEn`;
- `specialtyIds` (for example `["laser"]`);
- `branchIds`;
- `bioAr` / `bioEn`;
- `credentialsAr` / `credentialsEn`;
- `photo` (a path under `/images/doctors/` or `null`);
- `scheduleAr` / `scheduleEn` (or `null`);
- `"verified": true` and `"status": "published"`.

The names in `doctor_candidates` are unverified leads, not staff records. Use only information and photos the clinic has approved. Do not use AI-generated portraits, scraped profiles or invented credentials. Each published doctor gets a page at `/doctors/<id>`.

## Testimonials

This version shows no testimonials. The two summaries in `data/clinic-content.json` are quotes relayed by the anniversary page, and they are `display_approved: false`. Showing real, consented testimonials needs a small code change: a section that reads `getApprovedTestimonials()`.

## Branches and WhatsApp

Branch addresses and phone numbers are in `data/clinic-content.json` → `branches`. All WhatsApp buttons go to one number, set in `NEXT_PUBLIC_WHATSAPP_NUMBER` (Vercel → Settings → Environment Variables, then redeploy). The opening message is in `src/lib/whatsapp.ts`. Opening hours and map coordinates are intentionally absent until the clinic confirms them. Do not add them from third-party directories.

## Partners

Partners appear as text names. To show a logo:

1. Get written permission.
2. Add the file under `public/images/partners/`.
3. Set `logo` and `"logo_permission_confirmed": true` on the partner.

## Checklist before every publish

```bash
npm run validate
```

This runs lint, type check, unit tests, the build and the Playwright smoke tests. Then check the Vercel preview on a phone in both languages.
