import { CalendarHeart, Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { Branch } from "@/lib/data/types";
import { ExternalLink } from "@/components/ui/primitives";
import { PreferredToggle } from "./preferred-toggle";

export function BranchCard({ b, headingLevel = "h3", detailed = false }: { b: Branch; headingLevel?: "h2" | "h3"; detailed?: boolean }) {
  const t = useTranslations("branches");
  const tc = useTranslations("common");
  const ar = useLocale() === "ar";
  const H = headingLevel;
  const name = ar ? b.nameAr : b.nameEn;
  return (
    <article className="glass glass-sheen flex h-full flex-col rounded-[var(--radius-panel)] p-6 sm:p-8" aria-labelledby={`branch-${b.id}`}>
      <div className="flex items-start justify-between gap-3">
        <H id={`branch-${b.id}`} className="text-xl font-semibold text-plum sm:text-2xl">
          {detailed ? name : <Link href={`/branches/${b.id}`} className="underline-offset-4 hover:underline">{name}</Link>}
        </H>
        <PreferredToggle id={b.id} />
      </div>
      <p className="mt-4 flex gap-2 text-ink/80">
        <MapPin className="mt-1 size-5 shrink-0 text-pink-600" aria-hidden="true" />
        <span>
          <span className="sr-only">{t("address")}: </span>
          {ar ? b.addressAr : b.addressEn}
        </span>
      </p>
      <p className="mt-3 flex gap-2 text-sm text-muted">
        <Clock className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
        {(ar ? b.hoursAr : b.hoursEn) ?? tc("hoursPending")}
      </p>
      <div className="mt-6 grid gap-2 sm:grid-cols-2">
        <a href={`tel:${b.tel}`} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-plum px-4 font-semibold text-white hover:bg-burgundy">
          <Phone className="size-4" aria-hidden="true" />
          <span>{t("mobile")}</span>
          <span dir="ltr" className="tabular">{b.mobile}</span>
        </a>
        <a href={`tel:${b.landlineTel}`} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-4 font-semibold text-plum ring-1 ring-line hover:ring-plum/40">
          <Phone className="size-4" aria-hidden="true" />
          <span>{t("landline")}</span>
          <span dir="ltr" className="tabular">{b.landline}</span>
        </a>
        {b.whatsappUrl && (
          <ExternalLink href={b.whatsappUrl} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-4 font-semibold text-plum ring-1 ring-line hover:ring-plum/40" srNote={tc("newWindow")}>
            <MessageCircle className="size-4" aria-hidden="true" />
            {tc("whatsapp")}
          </ExternalLink>
        )}
        <ExternalLink href={b.mapsSearchUrl} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-4 font-semibold text-plum ring-1 ring-line hover:ring-plum/40" srNote={tc("openMapNote")}>
          <MapPin className="size-4" aria-hidden="true" />
          {tc("map")}
        </ExternalLink>
      </div>
      <Link href={{ pathname: "/booking", query: { branch: b.id } }} className="mt-5 inline-flex min-h-11 items-center gap-2 self-start font-semibold text-pink-600 underline-offset-4 hover:underline">
        <CalendarHeart className="size-4" aria-hidden="true" />
        {t("bookHere")}
      </Link>
    </article>
  );
}
