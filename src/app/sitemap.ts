import type { MetadataRoute } from "next";
import { getBranches, getDoctors, getSpecialties } from "@/lib/data/clinic";
import { siteConfig } from "@/lib/site-config";

const STATIC = ["/", "/about", "/services", "/offers", "/technology", "/doctors", "/partners", "/branches", "/booking", "/faq", "/privacy", "/terms"];

/** Published, verified routes only (no drafts, no unverified clinicians). */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...STATIC,
    ...getSpecialties().map((s) => `/services/${s.id}`),
    ...getBranches().map((b) => `/branches/${b.id}`),
    ...getDoctors().map((d) => `/doctors/${d.slug}`),
  ];
  const url = (l: string, p: string) => `${siteConfig.siteUrl}/${l}${p === "/" ? "" : p}`;
  return paths.flatMap((p) =>
    (["ar", "en"] as const).map((l) => ({
      url: url(l, p),
      changeFrequency: "monthly" as const,
      priority: p === "/" ? 1 : 0.7,
      alternates: { languages: { ar: url("ar", p), en: url("en", p), "x-default": url("ar", p) } },
    })),
  );
}
