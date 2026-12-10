import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { NextIntlClientProvider } from "next-intl";
import { getTranslations } from "next-intl/server";
import { locale as rootLocale } from "next/root-params";
import { alexandriaArabic, alexandriaLatin, manrope } from "../fonts";
import { dirFor, isLocale, locales } from "@/i18n/routing";
import { siteConfig } from "@/lib/site-config";
import "../globals.css";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: "#53123F",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export async function generateMetadata(): Promise<Metadata> {
  const locale = await rootLocale();
  const t = await getTranslations({ locale, namespace: "meta" });
  return {
    metadataBase: new URL(siteConfig.siteUrl),
    title: { default: t("defaultTitle"), template: t("titleTemplate") },
    description: t("defaultDescription"),
    applicationName: t("siteName"),
    robots: siteConfig.isPreview ? { index: false, follow: false } : { index: true, follow: true },
    openGraph: {
      siteName: t("siteName"),
      locale: locale === "ar" ? "ar_EG" : "en_US",
      type: "website",
    },
    formatDetection: { telephone: false },
  };
}

export default async function LocaleLayout({ children }: LayoutProps<"/[locale]">) {
  const locale = await rootLocale();
  if (!isLocale(locale)) notFound();
  return (
    <html
      lang={locale}
      dir={dirFor(locale)}
      className={`${alexandriaArabic.variable} ${alexandriaLatin.variable} ${manrope.variable} antialiased`}
    >
      <body className="min-h-dvh">
        <NextIntlClientProvider>{children}</NextIntlClientProvider>
      </body>
    </html>
  );
}
