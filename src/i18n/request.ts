import { getRequestConfig } from "next-intl/server";
import { locale as rootLocale } from "next/root-params";
import { routing, isLocale } from "./routing";

export default getRequestConfig(async ({ locale }) => {
  let resolved = locale;
  if (!resolved) {
    const fromRoute = await rootLocale();
    resolved = isLocale(fromRoute) ? fromRoute : routing.defaultLocale;
  }
  if (!isLocale(resolved)) resolved = routing.defaultLocale;
  return {
    locale: resolved,
    messages: (await import(`../../messages/${resolved}.json`)).default,
    timeZone: "Africa/Cairo",
  };
});
