# Nadara Clinic — Website implementation kit

حزمة تنفيذ للمطور / Coding Agent، وليست موقعًا جاهزًا منشورًا. ابدأ بملف `CODING_AGENT_PROMPT.md`، ثم `docs/IMPLEMENTATION_SPEC.md`.

## What is included
- `data/prices.json`: 17 groups / 74 line items, original currencies and pricing units, nulls for missing figures, notes and source poster per group.
- `data/prices.csv`: UTF-8 with BOM, editable in Excel, same rows.
- `data/clinic-content.json`: bilingual site copy, seven specialties, two branches, seven documented celebration partners, Fusion participation, events, review summaries and doctor verification flags.
- `data/asset-manifest.json` and `sources.json`: asset provenance, direct anniversary assets, missing materials and sources.
- `assets/original-price-posters/`: all 17 originals; authoritative source for price transcription.
- `assets/devices/`: seven equipment crops from original designs; not official packshots.
- `assets/brand/`: provisional logo crop and transparency extraction (replace with approved original).
- `assets/ai/`: standalone desktop/mobile hero images and small AI editorial crops from concept board; small images are placeholders.
- `assets/design-references/`: two desktop/mobile visual concept boards, not a factual source or finished UI.

## Launch blockers / decisions
Direct Facebook access and binary downloads from anniversary site were unavailable. The text of the anniversary site was read; its original asset links are recorded for retrieval by the agent. The clinic must approve current prices, promotions, official logo, doctor roster/photos, partner logo permissions, real clinic images, WhatsApp activation, maps pins and opening hours. Source poster dates are unknown. Never fabricate. Unverified items must remain hidden or clearly marked; show price list in preview as reference, not as confirmed current offer. No deployment or Vercel account access is included; the coding agent must deploy using the user's authorized project/CLI session and report the verified URL. Do not publish a public production release without approval of public-facing claims, privacy/legal content and medical descriptions. Site can be built and deployed as protected preview first.
