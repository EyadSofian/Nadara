import type { Locale } from "./data/types";

/** EGP formatting. Arabic uses Western digits, matching the clinic's own materials. */
export function formatEgp(value: number, locale: Locale) {
  const n = new Intl.NumberFormat(locale === "ar" ? "ar-EG-u-nu-latn" : "en-EG", { maximumFractionDigits: 0 }).format(value);
  return locale === "ar" ? `${n} ج.م` : `EGP ${n}`;
}

export function formatNumber(value: number, locale: Locale) {
  return new Intl.NumberFormat(locale === "ar" ? "ar-EG-u-nu-latn" : "en-EG", { maximumFractionDigits: 0 }).format(value);
}

export function formatDate(iso: string, locale: Locale) {
  const hasDay = /^\d{4}-\d{2}-\d{2}$/.test(iso);
  const d = new Date(hasDay ? `${iso}T12:00:00Z` : `${iso}-01T12:00:00Z`);
  return new Intl.DateTimeFormat(locale === "ar" ? "ar-EG-u-nu-latn" : "en-GB", {
    day: hasDay ? "numeric" : undefined,
    month: "long",
    year: "numeric",
    timeZone: "Africa/Cairo",
  }).format(d);
}

/** Pick a localized field from an object with xxxAr / xxxEn keys. */
export function pick<T extends Record<string, unknown>>(obj: T, base: string, locale: Locale): string {
  const key = `${base}${locale === "ar" ? "Ar" : "En"}`;
  return (obj[key] as string) ?? "";
}
