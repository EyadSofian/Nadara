import type { PriceNote } from "./types";

/**
 * English translations and audience classification for every `notes_ar` entry in
 * data/prices.json. Arabic text is matched verbatim (enforced by tests) so the
 * canonical JSON is never edited. "internal" notes are editor instructions from the
 * transcription and are shown in the admin only, never to visitors.
 */
export const NOTE_ANNOTATIONS: Record<string, PriceNote[]> = {
  filler: [
    {
      ar: "الاستخدامات في الإعلان: الشفايف، الخدود، الجولين، تجويف العيون.",
      en: "Uses listed in the advertisement: lips, cheeks, jawline, under-eye hollows.",
      audience: "public",
    },
    {
      ar: "مدة الفيلر المعلنة من 7 شهور حتى سنة؛ ليست ضمانًا للنتيجة.",
      en: "Advertised filler duration is 7 months to one year; this is not a guarantee of results.",
      audience: "public",
    },
    {
      ar: "اسألي على خصم 2 سرنجة فيلر متشابهة أو مختلفة؛ القيمة غير محددة.",
      en: "Ask about the discount on two filler syringes (same or different); the amount is not specified.",
      audience: "public",
    },
  ],
  "laser-packages": [
    {
      ar: "الجهازان المذكوران: Quanta Duetto وElement. الفرع غير محدد في الصورة.",
      en: "Devices named: Quanta Duetto and Element. The branch is not specified on the poster.",
      audience: "public",
    },
  ],
  fractional: [
    {
      ar: "خصم 10% إضافي لكِ ولصاحبتك عند الحجز معًا حسب الإعلان.",
      en: "The advertisement mentions an extra 10% discount when booking together with a friend. Confirm with the clinic; not applied automatically.",
      audience: "public",
    },
  ],
  "skin-booster": [
    {
      ar: "راجع التهجئة التجارية للعنبر مع الإدارة.",
      en: "Confirm the commercial spelling of “Anber/Amber” with management.",
      audience: "internal",
    },
  ],
  hair: [
    {
      ar: "مسميات الإعلان فقط، يجب اعتماد طبيعة المنتجات والإجراءات طبيًا قبل النشر.",
      en: "Advertisement labels only; product and procedure descriptions require medical approval before publishing.",
      audience: "internal",
    },
  ],
  "cold-peel": [
    {
      ar: "خصم 15% على منطقتين أو أي جلستين ليكِ ولصاحبتك حسب الإعلان.",
      en: "The advertisement mentions 15% off two areas or any two sessions for you and a friend. Confirm with the clinic; not applied automatically.",
      audience: "public",
    },
  ],
  dermapen: [
    {
      ar: "تحدد الجلسة المناسبة وفقًا للحالة بعد فحص الطبيب المختص.",
      en: "The appropriate session is determined by the specialist after examination.",
      audience: "public",
    },
  ],
  "stretch-marks": [
    {
      ar: "تحدد نوع الجلسة بعد فحص طبيبة الجلدية المتخصصة.",
      en: "The session type is determined after examination by the dermatologist.",
      audience: "public",
    },
  ],
  "dark-circles": [
    {
      ar: "تحديد نوع الجلسة بعد الفحص. ورد تكرار الجلسة كل أسبوعين وفق بروتوكول العلاج؛ لا يعرض كإرشاد عام.",
      en: "Session type is determined after examination. The poster mentions sessions every two weeks per treatment protocol; not to be shown as general guidance.",
      audience: "internal",
    },
  ],
  "chin-meso": [
    {
      ar: "عنوان عمود النوع في التصميم مكتوب نوع التقشير بالخطأ؛ الخدمة حقن ميزوثيرابي.",
      en: "The poster's column heading mistakenly reads “peel type”; the service is mesotherapy injections.",
      audience: "internal",
    },
  ],
  threads: [
    {
      ar: "يوجد خصم خاص على الـ4 خيوط فيما يليها: الصياغة غير واضحة، اطلب تأكيد الإدارة؛ لا تحسب خصمًا.",
      en: "The poster mentions a special discount after 4 threads; wording is unclear. Ask management to confirm; do not calculate a discount.",
      audience: "internal",
    },
  ],
  body: [
    {
      ar: "تحديد الجلسات حسب الحالة وما يناسب مع فحص InBody.",
      en: "Sessions are determined per case, together with an InBody assessment.",
      audience: "public",
    },
  ],
};

/**
 * Public display names. The supplied English names include transcription remarks
 * (e.g. "(confirm brand spelling)") that are kept in the canonical data and shown
 * in the admin, but replaced with a clean label for visitors.
 */
export const PUBLIC_NAME_EN: Record<string, string> = {
  "skin-booster-02": "Anber Saffron",
  "hair-01": "Stem cells",
  "chin-meso-01": "Fusion",
};

export const DURATION_NOTE_EN: Record<string, string> = {
  "حسب المنطقة": "depending on the area",
};

/** Branch availability transcribed from posters. Only laser-pulses names a branch. */
export const EDITOR_FLAGS: Record<string, string> = {
  "skin-booster-02": "Brand spelling to confirm (poster: Anber/Amber Saffron).",
  "hair-01": "Advertised label; confirm product description medically.",
  "chin-meso-01": "Brand spelling to confirm (poster: فيوجين).",
};
