# Source and asset audit

Audited on 2026-12-10. Every served image is listed below with its origin and its permission status. The rules applied:

- Nothing comes from personal social profiles.
- No AI-generated person is presented as staff or as a patient.
- There are no invented clinic photos.

## Served images (`public/images`)

| File | Origin | Status / rule applied |
| --- | --- | --- |
| `brand/nadara-logo-dark.webp`, `brand/nadara-logo-light.webp` | Clinic logo published on the user-supplied anniversary site (`nadara-12-years.vercel.app`, `_next/static/media/nadara-logo.*.png`). The dark version has white strokes recoloured to plum for light backgrounds. | Raster stand-in. **Replace with the official vector logo** before launch. |
| `src/app/icon.png`, `src/app/apple-icon.png` | Cropped from the same logo (face + N mark) | Same as above |
| `hero/hero-desktop.webp`, `hero/hero-mobile.webp` | AI-generated illustrations supplied in the implementation kit (`assets/ai/`) | Disclosed on the image: "AI-generated illustrative image; not a patient or the clinic's premises." Also disclosed in the footer. Never captioned as a real person or as the real clinic. |
| `specialties/*.webp` (6: laser, aesthetics, skin, hair, nutrition, plastic-surgery) | AI-generated still-life illustrations made and supplied by the site owner (products, textures, instruments; no people) | Every image is labelled "AI illustration" where it appears (specialty cards, concern finder, service pages). Dermatology has no image yet and keeps the gradient artwork. |
| `devices/*.webp` (7) | Crops of device photos from the user-supplied price posters (kit `assets/devices/`) | Equipment reference thumbnails only, not official photos. Request original high-res images. CO2 fractional and InBody have no image. |
| `gallery/*.webp` (8) | Photos published on the anniversary site (`_next/static/media/`): clinic sign, reception decor, team mural, Biomedica balloons and gifts, Era.Med gift bags, gift bags, CEFIX sign | Authentic event photos, published by the clinic's own anniversary site. Alt text and captions are taken from that site. No people are identifiable in close-up. **Confirm reuse permission** for the main website. |
| `og.jpg` | Composed from the brand colours and logo | Same logo caveat |

Kit files deliberately **not** used:

- `assets/ai/*` service and room concepts: these could imply the real premises.
- `assets/brand/logo-provisional*`: lower quality than the published logo.
- Design mock-ups: they contain invented names, numbers and reviews.

## Audit-only material (never served)

- `source-assets/original-price-posters/*.png` (17 posters): these are the source for `data/prices.json` and are only for cross-checking. They are excluded from deployment by `.vercelignore`.
- `source-assets/initial-desktop-mobile.png` and `source-assets/liquid-glass-concept.png`: these set the visual direction only.

## Text sources (`data/sources.json`)

| Source | Used for |
| --- | --- |
| User-supplied price posters | All 17 price groups and 74 rows, device names, promotional notes |
| Anniversary site (user-supplied) | Specialties, branches, the 7 anniversary partners plus Fusion, the event timeline, the special appreciation, gallery captions |
| findglocal directory (third-party repost) | Branch addresses and phone numbers, cross-checked against the anniversary site |
| Facebook page (user-supplied) | Not reachable from the build environment, so nothing is taken from it |

## Partners

All partner names are rendered as text, with no logos (`logo_permission_confirmed: false` for all). Dr. Asmaa Abdel Mawla appears only under "Special appreciation", as an event contributor, never as staff. The English transliteration of her name needs confirmation.
