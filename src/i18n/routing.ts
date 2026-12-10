import { defineRouting } from "next-intl/routing";

export const locales = ["ar", "en"] as const;
export type AppLocale = (typeof locales)[number];

export const routing = defineRouting({
  locales,
  defaultLocale: "ar",
  localePrefix: "always",
  // Root always redirects to Arabic per spec; do not auto-switch by browser language.
  localeDetection: false,
});

export function isLocale(value: string | undefined): value is AppLocale {
  return !!value && (locales as readonly string[]).includes(value);
}

export const dirFor = (locale: AppLocale) => (locale === "ar" ? "rtl" : "ltr");
