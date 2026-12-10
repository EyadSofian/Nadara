"use client";

import { RotateCcw, Search } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useId, useMemo, useState } from "react";
import type { Branch, PriceGroup } from "@/lib/data/types";
import { filterGroups, type Unit } from "@/lib/data/filter";
import { formatEgp } from "@/lib/format";
import { PriceGroupCard } from "./price-group";

const MAX_OPTIONS = [0, 500, 1000, 2500, 5000, 10000];

export interface ExplorerTab {
  id: string;
  label: string;
}

export function OffersExplorer({ groups, branches, tabs }: { groups: PriceGroup[]; branches: Branch[]; tabs: ExplorerTab[] }) {
  const t = useTranslations("offers");
  const locale = useLocale() as "ar" | "en";
  const ar = locale === "ar";
  const ids = { q: useId(), unit: useId(), branch: useId(), max: useId() };
  const [tab, setTab] = useState("all");
  const [q, setQ] = useState("");
  const [unit, setUnit] = useState<Unit>("all");
  const [branch, setBranch] = useState("all");
  const [max, setMax] = useState(0);
  const [focusGroup, setFocusGroup] = useState<string | null>(null);

  // Initialise from the URL (shareable filters, deep links from service pages).
  useEffect(() => {
    const sp = new URLSearchParams(window.location.search);
    const spec = sp.get("specialty");
    const grp = sp.get("group");
    /* eslint-disable react-hooks/set-state-in-effect -- one-time sync from URL after hydration */
    if (spec && tabs.some((x) => x.id === spec)) setTab(spec);
    if (sp.get("q")) setQ(sp.get("q")!.slice(0, 60));
    if (grp && groups.some((g) => g.id === grp)) setFocusGroup(grp);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, [groups, tabs]);

  useEffect(() => {
    if (!focusGroup) return;
    const el = document.querySelector<HTMLElement>(`[data-group="${focusGroup}"]`);
    if (el) {
      el.scrollIntoView({ block: "start", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
      el.setAttribute("tabindex", "-1");
      el.focus({ preventScroll: true });
    }
  }, [focusGroup]);

  useEffect(() => {
    const sp = new URLSearchParams();
    if (tab !== "all") sp.set("specialty", tab);
    if (q) sp.set("q", q);
    const qs = sp.toString();
    window.history.replaceState(window.history.state, "", `${window.location.pathname}${qs ? `?${qs}` : ""}`);
  }, [tab, q]);

  const results = useMemo(() => filterGroups(groups, { tab, q, unit, branch, max }), [groups, tab, q, unit, branch, max]);
  const rowCount = results.reduce((n, r) => n + r.items.length, 0);
  const knownBranchIds = Array.from(new Set(groups.map((g) => g.branchId).filter((x): x is string => !!x)));
  const dirty = tab !== "all" || q || unit !== "all" || branch !== "all" || max > 0;
  const reset = () => {
    setTab("all");
    setQ("");
    setUnit("all");
    setBranch("all");
    setMax(0);
  };
  const selectCls = "min-h-11 w-full rounded-full border border-line bg-white px-4 text-sm text-ink focus:border-pink-600 focus:outline-none";

  return (
    <div>
      <div className="glass glass-sheen z-30 lg:sticky lg:top-[calc(var(--header-h)+1.25rem)] rounded-[1.75rem] p-4 sm:p-5">
        <div role="group" aria-label={t("tabsLabel")} className="no-scrollbar -mx-1 flex gap-1.5 overflow-x-auto px-1 pb-1">
          {tabs.map((x) => (
            <button
              key={x.id}
              type="button"
              aria-pressed={tab === x.id}
              aria-controls="offers-results"
              onClick={() => setTab(x.id)}
              className="min-h-11 shrink-0 whitespace-nowrap rounded-full px-4 text-sm font-semibold text-plum ring-1 ring-line transition-colors hover:bg-blush aria-pressed:bg-plum aria-pressed:text-white aria-pressed:ring-plum"
            >
              {x.label}
            </button>
          ))}
        </div>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr_auto]">
          <div className="relative sm:col-span-2 lg:col-span-1">
            <label htmlFor={ids.q} className="sr-only">
              {t("searchLabel")}
            </label>
            <Search className="pointer-events-none absolute top-1/2 start-4 size-4 -translate-y-1/2 text-muted" aria-hidden="true" />
            <input id={ids.q} type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("searchPlaceholder")} className={`${selectCls} ps-10`} />
          </div>
          <div>
            <label htmlFor={ids.unit} className="sr-only">
              {t("unitLabel")}
            </label>
            <select id={ids.unit} value={unit} onChange={(e) => setUnit(e.target.value as Unit)} className={selectCls}>
              <option value="all">{t("unitLabel")}: {t("unitAll")}</option>
              <option value="session">{t("unitSession")}</option>
              <option value="package">{t("unitPackage")}</option>
              <option value="starting">{t("unitStarting")}</option>
            </select>
          </div>
          <div>
            <label htmlFor={ids.branch} className="sr-only">
              {t("branchLabel")}
            </label>
            <select id={ids.branch} value={branch} onChange={(e) => setBranch(e.target.value)} className={selectCls}>
              <option value="all">{t("branchLabel")}: {ar ? "الكل" : "All"}</option>
              {knownBranchIds.map((id) => {
                const b = branches.find((x) => x.id === id);
                return (
                  <option key={id} value={id}>
                    {b ? (ar ? b.nameAr : b.nameEn) : id}
                  </option>
                );
              })}
              <option value="unspecified">{t("branchUnknown")}</option>
            </select>
          </div>
          <div>
            <label htmlFor={ids.max} className="sr-only">
              {t("maxLabel")}
            </label>
            <select id={ids.max} value={max} onChange={(e) => setMax(Number(e.target.value))} className={selectCls}>
              {MAX_OPTIONS.map((m) => (
                <option key={m} value={m}>
                  {m === 0 ? `${t("maxLabel")}: ${t("maxAny")}` : `≤ ${formatEgp(m, locale)}`}
                </option>
              ))}
            </select>
          </div>
          <button type="button" onClick={reset} disabled={!dirty} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-4 text-sm font-semibold text-plum ring-1 ring-line hover:bg-blush disabled:opacity-40">
            <RotateCcw className="size-4" aria-hidden="true" />
            {t("reset")}
          </button>
        </div>
      </div>

      <p className="mt-6 text-sm font-medium text-muted" role="status" aria-live="polite" data-testid="offers-count">
        {t("results", { groups: results.length, rows: rowCount })}
      </p>

      <div id="offers-results" className="mt-4 space-y-6">
        {results.length === 0 ? (
          <div className="rounded-3xl bg-white p-10 text-center ring-1 ring-line">
            <p className="text-muted">{t("noResults")}</p>
            <button type="button" onClick={reset} className="mt-4 min-h-11 rounded-full bg-plum px-5 text-sm font-semibold text-white">
              {t("reset")}
            </button>
          </div>
        ) : (
          results.map(({ group, items }) => <PriceGroupCard key={group.id} group={group} items={items} branches={branches} headingLevel="h2" />)
        )}
      </div>
    </div>
  );
}
