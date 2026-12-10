# Launch checklist and missing content

Public release requires **clinic approval** of everything below. Until then, the site runs with `NEXT_PUBLIC_SITE_STAGE=preview`: it is `noindex`, `robots.txt` disallows crawling, and a preview banner shows.

Never deploy over `https://nadara-12-years.vercel.app/`. That URL is the anniversary site.

## Blocking: needs clinic input

- [ ] **Price approval and dates.** Confirm all 17 groups / 74 rows. For each live offer, supply `valid_from` / `valid_until` and set `approval_status: "published"` (see `EDITOR_GUIDE.md`). Today every group is shown as a pending reference price.
- [ ] **Product spellings.** Confirm:
  - "Anber Saffron" (skin booster, `skin-booster-02`; the poster spelling varies);
  - "Fusion" (chin meso, `chin-meso-01`; poster: فيوجين);
  - the "Stem cells" hair label (`hair-01`; needs a medical description).
- [ ] **Medical copy.** Approve the specialty, service, technology and FAQ copy in both languages, and the medical disclaimer.
- [ ] **Doctor roster.** Supply verified names, titles, credentials, specialties, branches and approved photos. Today the doctors page shows an empty state. Candidate names found online (for example in `doctor_candidates`) are **unverified** and not published.
- [ ] **Opening hours** for each branch. Not shown today; the site says "please contact the branch".
- [ ] **Map pins and coordinates.** Not shown today; the "Open in maps" link searches the published address.
- [ ] **WhatsApp.** Confirm that both branch mobile numbers are active on WhatsApp. If not, set `NEXT_PUBLIC_WHATSAPP_BRANCHES` to the confirmed branch ids, or to an empty string.
- [ ] **Official vector logo** (SVG or PDF). It replaces the raster logo taken from the anniversary site.
- [ ] **Photo permissions.** Confirm reuse of the 8 anniversary photos. Supply real premises and device photos (original high-res, including CO2 fractional and InBody).
- [ ] **Partner logos.** Get written permission from each partner before showing its logo. Names stay text-only until then.
- [ ] **Name transliteration.** Confirm "Dr. Asmaa Abdel Mawla" in English.
- [ ] **Legal review** of the privacy policy and terms of use (`src/content/legal.ts`; both are drafts).
- [ ] **Testimonials.** Only consented and approved ones can be shown; none are shown today.
- [ ] **Facebook.** The page could not be read from the build environment. Check the page link in the footer, and check it for content updates.

## Technical go-live steps (after approval)

- [ ] Choose the production domain. Set `NEXT_PUBLIC_SITE_URL` to it and `NEXT_PUBLIC_SITE_STAGE=production` in the Vercel **Production** environment only.
- [ ] Optional: set `NEXT_PUBLIC_GA_ID`. Analytics then load only after the visitor gives consent.
- [ ] Run `npm run validate` on the release commit.
- [ ] Check `/robots.txt`, `/sitemap.xml`, the canonical and hreflang tags, and the JSON-LD (use the Rich Results Test).
- [ ] Submit the sitemap in Google Search Console.
- [ ] Test on a real phone in both languages: menus, the price filters, the booking hand-off (call and WhatsApp), and the language switch.
