import { CalendarDays } from "lucide-react";
import Image from "next/image";
import { useLocale } from "next-intl";
import type { Partner } from "@/lib/data/types";

/** Typographic name card (logos shown only once permission is confirmed). */
export function PartnerCard({ p, headingLevel = "h3" }: { p: Partner; headingLevel?: "h2" | "h3" }) {
  const ar = useLocale() === "ar";
  const H = headingLevel;
  const date = ar ? p.dateAr : p.dateEn;
  return (
    <article className="flex h-full flex-col rounded-3xl bg-white p-6 ring-1 ring-line transition-shadow hover:shadow-soft">
      {date && (
        <p className="inline-flex items-center gap-1.5 self-start rounded-full bg-blush px-3 py-1 text-xs font-semibold text-burgundy">
          <CalendarDays className="size-3.5" aria-hidden="true" />
          {date}
        </p>
      )}
      {p.logo && (
        <Image src={p.logo} alt="" width={160} height={64} className="mt-4 h-12 w-auto object-contain" />
      )}
      <H className="mt-4 text-xl font-semibold tracking-tight text-plum" lang="en" dir="ltr" style={{ textAlign: ar ? "right" : "left" }}>
        {p.name}
      </H>
      <p className="mt-2 text-sm text-muted">{ar ? p.descriptionAr : p.descriptionEn}</p>
    </article>
  );
}
