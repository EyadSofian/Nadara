import { Clock, FileText, MapPin } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { formatEgp, formatNumber } from "@/lib/format";
import { PACKAGE_COLUMNS, type Branch, type PriceColumn, type PriceGroup, type PriceItem } from "@/lib/data/types";
import { Pill } from "@/components/ui/primitives";

type L = "ar" | "en";

function PriceValue({ item, col, group, locale }: { item: PriceItem; col: PriceColumn; group: PriceGroup; locale: L }) {
  const t = useTranslations("offers");
  const value = item.prices[col];

  // Range rows (e.g. body HIFU): show the range once, in the first column.
  if (item.kind === "range") {
    if (col === group.columns[0] && item.rangeMin != null && item.rangeMax != null) {
      return <span className="font-semibold text-plum">{t("range", { min: formatEgp(item.rangeMin, locale), max: formatEgp(item.rangeMax, locale) })}</span>;
    }
    if (value == null) return <span className="text-sm text-muted">{t("notAvailable")}</span>;
  }
  if (value == null) return <span className="text-sm text-muted">{t("notAvailable")}</span>;

  const formatted = formatEgp(value, locale);
  if (item.kind === "starting_at" && (col === "offer" || col === "single")) {
    return <span className="font-semibold text-plum">{t("startingAt", { price: formatted })}</span>;
  }
  // Strike-through only for an approved (published) before/offer pair.
  if (col === "before" && group.status === "published" && item.prices.offer != null) {
    return (
      <del className="text-muted decoration-pink/60">
        <span className="sr-only">{t("col.before")}: </span>
        {formatted}
      </del>
    );
  }
  const emphasis = col === "offer" || (!group.columns.includes("offer") && col === group.columns[0]);
  return <span className={emphasis ? "font-semibold text-plum" : "text-ink"}>{formatted}</span>;
}

function ItemMeta({ item, locale }: { item: PriceItem; locale: L }) {
  const t = useTranslations("offers");
  if (item.durationMinutes == null) return null;
  const note = locale === "ar" ? item.durationNoteAr : (item.durationNoteEn ?? item.durationNoteAr);
  return (
    <span className="mt-1 inline-flex items-center gap-1 text-xs text-muted">
      <Clock className="size-3.5" aria-hidden="true" />
      {t("duration", { minutes: formatNumber(item.durationMinutes, locale) })}
      {note ? ` ${t("durationNote", { note })}` : ""}
    </span>
  );
}

export function PriceGroupCard({
  group,
  branches,
  headingLevel = "h3",
  compact = false,
  items,
}: {
  group: PriceGroup;
  branches: Branch[];
  headingLevel?: "h2" | "h3";
  compact?: boolean;
  /** Optional filtered subset of rows to render. */
  items?: PriceItem[];
}) {
  const t = useTranslations("offers");
  const locale = useLocale() as L;
  const ar = locale === "ar";
  const rows = items ?? group.items;
  const branch = group.branchId ? branches.find((b) => b.id === group.branchId) : null;
  const H = headingLevel;
  const publicNotes = group.notes.filter((n) => n.audience === "public");
  const hasPackage = group.columns.some((c) => PACKAGE_COLUMNS.includes(c));
  const headingId = `pg-${group.id}`;

  return (
    <article aria-labelledby={headingId} className="overflow-hidden rounded-[var(--radius-panel)] bg-white shadow-hair ring-1 ring-line" data-group={group.id}>
      <header className="flex flex-wrap items-start justify-between gap-3 border-b border-line bg-gradient-to-br from-blush/70 to-white px-5 py-4 sm:px-6">
        <div>
          <H id={headingId} className="text-lg font-semibold text-plum sm:text-xl">
            {ar ? group.nameAr : group.nameEn}
          </H>
          <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-muted">
            <MapPin className="size-3.5" aria-hidden="true" />
            {branch ? t("branchOnly", { branch: ar ? branch.nameAr : branch.nameEn }) : t("branchUnknown")}
          </p>
        </div>
        <Pill tone={group.status === "published" ? "plum" : "champagne"}>{group.status === "published" ? t("statusPublished") : t("statusPending")}</Pill>
      </header>

      {/* Desktop / tablet: table */}
      <div className="hidden overflow-x-auto md:block">
        <table className="tabular w-full text-start text-[0.9375rem]">
          <caption className="sr-only">{ar ? group.nameAr : group.nameEn}</caption>
          <thead>
            <tr className="text-xs text-muted">
              <th scope="col" className="px-6 py-3 text-start font-semibold">
                {t("item")}
              </th>
              {group.columns.map((c) => (
                <th key={c} scope="col" className="px-4 py-3 text-start font-semibold">
                  {t(`col.${c}`)}
                  {PACKAGE_COLUMNS.includes(c) && (
                    <span aria-hidden="true" className="text-pink-600">
                      *
                    </span>
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((it) => (
              <tr key={it.id} className="border-t border-line/70 align-top" data-row={it.id}>
                <th scope="row" className="px-6 py-3 text-start font-medium text-ink">
                  <span className="block">{ar ? it.nameAr : it.nameEn}</span>
                  <ItemMeta item={it} locale={locale} />
                </th>
                {group.columns.map((c) => (
                  <td key={c} className="whitespace-nowrap px-4 py-3">
                    <PriceValue item={it} col={c} group={group} locale={locale} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile: stacked cards */}
      <ul className="divide-y divide-line/70 md:hidden">
        {rows.map((it) => (
          <li key={it.id} className="px-5 py-4" data-row-mobile={it.id}>
            <p className="font-medium text-ink">{ar ? it.nameAr : it.nameEn}</p>
            <ItemMeta item={it} locale={locale} />
            <dl className="mt-2 grid grid-cols-2 gap-x-4 gap-y-2">
              {group.columns.map((c) => (
                <div key={c} className="min-w-0">
                  <dt className="text-xs text-muted">
                    {t(`col.${c}`)}
                    {PACKAGE_COLUMNS.includes(c) && (
                      <span aria-hidden="true" className="text-pink-600">
                        *
                      </span>
                    )}
                  </dt>
                  <dd className="tabular mt-0.5 break-words">
                    <PriceValue item={it} col={c} group={group} locale={locale} />
                  </dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ul>

      {!compact && (hasPackage || publicNotes.length > 0) && (
        <footer className="space-y-2 border-t border-line bg-ivory/60 px-5 py-4 text-sm text-muted sm:px-6">
          {hasPackage && (
            <p>
              <span className="text-pink-600" aria-hidden="true">
                *{" "}
              </span>
              {t("packageTotal")}
            </p>
          )}
          {publicNotes.length > 0 && (
            <div>
              <p className="inline-flex items-center gap-1.5 font-semibold text-plum">
                <FileText className="size-4" aria-hidden="true" />
                {t("notes")}
              </p>
              <ul className="mt-1 list-disc space-y-1 ps-5">
                {publicNotes.map((n) => (
                  <li key={n.ar}>{ar ? spaceArabicWaw(n.ar) : n.en}</li>
                ))}
              </ul>
            </div>
          )}
        </footer>
      )}
    </article>
  );
}

/** Source notes glue "و" to Latin brand names ("وElement"), which breaks bidi rendering. Display-only fix. */
function spaceArabicWaw(text: string) {
  return text.replace(/(^|\s)و(?=[A-Za-z])/g, "$1و ");
}
