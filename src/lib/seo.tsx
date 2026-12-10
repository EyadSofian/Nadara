import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { locale as rootLocale } from "next/root-params";
import { CLINIC, getBranches } from "./data/clinic";
import { siteConfig } from "./site-config";

type L = "ar" | "en";

export const absoluteUrl = (path: string) => `${siteConfig.siteUrl}${path}`;

/** Localized metadata with canonical + hreflang alternates for a locale-less path. */
export async function pageMetadata({ path, title, description, noindex }: { path: string; title?: string; description?: string; noindex?: boolean }): Promise<Metadata> {
  const locale = (await rootLocale()) as L;
  const t = await getTranslations({ locale, namespace: "meta" });
  const suffix = path === "/" ? "" : path;
  const url = `/${locale}${suffix}`;
  return {
    title: title ?? { absolute: t("defaultTitle") },
    description: description ?? t("defaultDescription"),
    alternates: {
      canonical: url,
      languages: { ar: `/ar${suffix}`, en: `/en${suffix}`, "x-default": `/ar${suffix}` },
    },
    openGraph: {
      url,
      title: title ? `${title} | ${t("siteName")}` : t("defaultTitle"),
      description: description ?? t("defaultDescription"),
      siteName: t("siteName"),
      locale: locale === "ar" ? "ar_EG" : "en_US",
      alternateLocale: locale === "ar" ? ["en_US"] : ["ar_EG"],
      type: "website",
      images: [{ url: "/images/og.jpg", width: 1200, height: 630, alt: t("siteName") }],
    },
    ...(noindex || siteConfig.isPreview ? { robots: { index: false, follow: false } } : {}),
  };
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

/**
 * MedicalClinic with publicly listed, non-inferred fields only:
 * no ratings, geo-coordinates, opening hours or price claims.
 */
export function clinicJsonLd(locale: L) {
  const ar = locale === "ar";
  return {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    "@id": `${siteConfig.siteUrl}/#clinic`,
    name: ar ? CLINIC.brand.name_ar : CLINIC.brand.name_en,
    alternateName: ar ? CLINIC.brand.name_en : CLINIC.brand.name_ar,
    url: absoluteUrl(`/${locale}`),
    logo: absoluteUrl("/images/brand/nadara-logo-dark.webp"),
    sameAs: [CLINIC.brand.social.facebook.split("?")[0], CLINIC.brand.social.instagram],
    medicalSpecialty: ["Dermatology", "PlasticSurgery"],
    areaServed: { "@type": "City", name: ar ? "المنصورة" : "Mansoura" },
    department: getBranches().map((b) => ({
      "@type": "MedicalClinic",
      name: `${ar ? CLINIC.brand.name_ar : CLINIC.brand.name_en} — ${ar ? b.nameAr : b.nameEn}`,
      telephone: b.tel,
      address: {
        "@type": "PostalAddress",
        streetAddress: ar ? b.addressAr : b.addressEn,
        addressLocality: ar ? "المنصورة" : "Mansoura",
        addressCountry: "EG",
      },
    })),
  };
}

export function breadcrumbJsonLd(locale: L, items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: absoluteUrl(`/${locale}${it.path === "/" ? "" : it.path}`),
    })),
  };
}

export function faqJsonLd(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((it) => ({ "@type": "Question", name: it.q, acceptedAnswer: { "@type": "Answer", text: it.a } })),
  };
}
