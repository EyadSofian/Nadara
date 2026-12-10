"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import type { Partner, PartnerCategory } from "@/lib/data/types";
import { PartnerCard } from "./partner-card";

type Filter = "all" | PartnerCategory;

/** Filter tabs over documented partner roles only. */
export function PartnerFilter({ partners }: { partners: Partner[] }) {
  const t = useTranslations("partners");
  const [filter, setFilter] = useState<Filter>("all");
  const opts: { id: Filter; label: string }[] = [
    { id: "all", label: t("all") },
    { id: "anniversary", label: t("anniversary") },
    { id: "healthy-day", label: t("healthyDay") },
    { id: "contributions", label: t("contributions") },
  ];
  const list = filter === "all" ? partners : partners.filter((p) => p.categories.includes(filter));
  return (
    <div>
      <div role="group" aria-label={t("filterLabel")} className="flex flex-wrap gap-2">
        {opts.map((o) => (
          <button
            key={o.id}
            type="button"
            aria-pressed={filter === o.id}
            onClick={() => setFilter(o.id)}
            className="min-h-11 rounded-full px-4 text-sm font-semibold text-plum ring-1 ring-line transition-colors hover:bg-blush aria-pressed:bg-plum aria-pressed:text-white aria-pressed:ring-plum"
          >
            {o.label}
          </button>
        ))}
      </div>
      <p className="mt-4 text-sm text-muted" role="status" aria-live="polite" data-testid="partners-count">
        {t("count", { count: list.length })}
      </p>
      <ul className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((p) => (
          <li key={p.id} data-partner={p.id}>
            <PartnerCard p={p} headingLevel="h3" />
          </li>
        ))}
      </ul>
    </div>
  );
}
