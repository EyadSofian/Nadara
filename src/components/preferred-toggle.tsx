"use client";

import { Star } from "lucide-react";
import { useTranslations } from "next-intl";
import { setPreferredBranch, usePreferredBranch } from "@/lib/preferred-branch";

export function PreferredToggle({ id }: { id: string }) {
  const t = useTranslations("branches");
  const preferred = usePreferredBranch();
  const active = preferred === id;
  return (
    <button
      type="button"
      onClick={() => setPreferredBranch(id)}
      aria-pressed={active}
      title={t("preferredSaved")}
      className="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-full px-3 text-xs font-semibold text-muted ring-1 ring-line transition-colors hover:text-plum aria-pressed:bg-plum aria-pressed:text-white aria-pressed:ring-plum"
    >
      <Star className={`size-3.5 ${active ? "fill-current" : ""}`} aria-hidden="true" />
      {active ? t("preferred") : t("setPreferred")}
    </button>
  );
}
