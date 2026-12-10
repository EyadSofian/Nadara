"use client";

import { Search, X } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useId, useMemo, useState } from "react";
import { Link } from "@/i18n/navigation";
import { CONCERNS } from "@/content/concerns";
import Image from "next/image";
import { SPECIALTY_ICONS, SPECIALTY_IMAGES } from "@/content/specialty-meta";

export interface FinderData {
  specialties: { id: string; nameAr: string; nameEn: string; descriptionAr: string; descriptionEn: string; keywords: string[] }[];
  groups: { id: string; specialtyId: string; nameAr: string; nameEn: string; items: { nameAr: string; nameEn: string }[] }[];
}

const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[ً-ٰٟ]/g, "") // Arabic diacritics
    .replace(/[أإآ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي")
    .trim();

/** Browsing aid: filter specialties by concern chips and free-text search. Never prescriptive. */
export function ConcernFinder({ data }: { data: FinderData }) {
  const t = useTranslations("concerns");
  const th = useTranslations("home");
  const tc = useTranslations("common");
  const locale = useLocale();
  const ar = locale === "ar";
  const [concern, setConcern] = useState<string>("all");
  const [q, setQ] = useState("");
  const inputId = useId();

  const results = useMemo(() => {
    const c = CONCERNS.find((x) => x.id === concern);
    const nq = norm(q);
    return data.specialties
      .map((s) => {
        const groups = data.groups.filter((g) => g.specialtyId === s.id && (!c || (c.groupIds as readonly string[]).includes(g.id)));
        const matchedGroups = nq
          ? groups.filter((g) => norm(`${g.nameAr} ${g.nameEn} ${g.items.map((i) => `${i.nameAr} ${i.nameEn}`).join(" ")}`).includes(nq))
          : groups;
        const specMatch = !nq || norm(`${s.nameAr} ${s.nameEn} ${s.descriptionAr} ${s.descriptionEn} ${s.keywords.join(" ")}`).includes(nq);
        const inConcern = !c || (c.specialtyIds as readonly string[]).includes(s.id);
        if (!inConcern) return null;
        if (!specMatch && matchedGroups.length === 0) return null;
        return { s, groups: specMatch && !nq ? groups : matchedGroups };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);
  }, [concern, q, data]);

  return (
    <div className="rounded-[var(--radius-panel)] bg-white p-5 shadow-soft ring-1 ring-line sm:p-8">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="relative w-full lg:max-w-md">
          <label htmlFor={inputId} className="mb-2 block text-sm font-semibold text-plum">
            {t("searchLabel")}
          </label>
          <Search className="pointer-events-none absolute bottom-3.5 start-4 size-5 text-muted" aria-hidden="true" />
          <input
            id={inputId}
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={t("searchPlaceholder")}
            className="min-h-12 w-full rounded-full border border-line bg-ivory ps-12 pe-11 text-base text-ink placeholder:text-muted/80 focus:border-pink-600 focus:bg-white focus:outline-none"
          />
          {q && (
            <button type="button" onClick={() => setQ("")} className="absolute bottom-1.5 end-1.5 grid size-9 place-items-center rounded-full text-muted hover:bg-blush" aria-label={t("clear")}>
              <X className="size-4" aria-hidden="true" />
            </button>
          )}
        </div>
        <div role="group" aria-label={th("concernsTitle")} className="flex flex-wrap gap-2">
          {[{ id: "all", messageKey: "all" as const }, ...CONCERNS].map((c) => (
            <button
              key={c.id}
              type="button"
              aria-pressed={concern === c.id}
              onClick={() => setConcern(c.id)}
              className="min-h-11 rounded-full px-4 text-sm font-semibold ring-1 ring-line transition-colors hover:bg-blush aria-pressed:bg-plum aria-pressed:text-white aria-pressed:ring-plum"
            >
              {t(c.messageKey)}
            </button>
          ))}
        </div>
      </div>
      <p className="sr-only" role="status" aria-live="polite">
        {t("results", { count: results.length })}
      </p>
      {results.length === 0 ? (
        <p className="mt-8 rounded-2xl bg-ivory p-6 text-center text-muted">{t("noResults")}</p>
      ) : (
        <ul className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {results.map(({ s, groups }) => {
            const Icon = SPECIALTY_ICONS[s.id];
            const img = SPECIALTY_IMAGES[s.id];
            return (
              <li key={s.id} className="flex flex-col rounded-3xl bg-ivory/70 p-5 ring-1 ring-line">
                {img && (
                  <div className="relative -mx-2 -mt-2 mb-4 h-36 overflow-hidden rounded-2xl bg-blush">
                    <Image src={img} alt="" fill sizes="(min-width: 1280px) 400px, (min-width: 768px) 50vw, 100vw" className="object-cover" />
                    <span className="absolute bottom-2.5 end-2.5 rounded-full bg-white/85 px-2.5 py-1 text-[0.6875rem] font-medium text-ink/80 backdrop-blur">{tc("aiIllustration")}</span>
                  </div>
                )}
                <div className="flex items-center gap-3">
                  <span className="grid size-10 place-items-center rounded-xl bg-white text-burgundy ring-1 ring-line">{Icon && <Icon className="size-5" aria-hidden="true" />}</span>
                  <Link href={`/services/${s.id}`} className="font-semibold text-plum underline-offset-4 hover:underline">
                    {ar ? s.nameAr : s.nameEn}
                  </Link>
                </div>
                {groups.length > 0 && (
                  <div className="mt-3">
                    <p className="text-xs font-semibold text-muted">{t("relatedOptions")}</p>
                    <ul className="mt-2 flex flex-wrap gap-1.5">
                      {groups.map((g) => (
                        <li key={g.id}>
                          <Link href={`/offers?group=${g.id}`} className="inline-flex min-h-9 items-center rounded-full bg-white px-3 text-sm text-plum ring-1 ring-line hover:ring-pink-600">
                            {ar ? g.nameAr : g.nameEn}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
