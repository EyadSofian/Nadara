"use client";

import { Phone } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { setPreferredBranch, usePreferredBranch } from "@/lib/preferred-branch";
import type { Branch } from "@/lib/data/types";

/** Utility-bar branch selector: shows the chosen branch's phone; preference stays on-device. */
export function BranchQuick({ branches }: { branches: Branch[] }) {
  const t = useTranslations("common");
  const locale = useLocale();
  const preferred = usePreferredBranch();
  const branch = branches.find((b) => b.id === preferred) ?? branches[0];
  return (
    <div className="flex items-center gap-3">
      <label className="sr-only" htmlFor="utility-branch">
        {t("selectBranch")}
      </label>
      <select
        id="utility-branch"
        value={branch.id}
        onChange={(e) => setPreferredBranch(e.target.value)}
        className="min-h-9 cursor-pointer rounded-full border border-white/25 bg-white/10 px-3 text-sm text-white [&>option]:text-ink"
      >
        {branches.map((b) => (
          <option key={b.id} value={b.id}>
            {locale === "ar" ? b.nameAr : b.nameEn}
          </option>
        ))}
      </select>
      <a href={`tel:${branch.tel}`} className="inline-flex min-h-9 items-center gap-1.5 rounded-full px-2 text-sm font-semibold text-white hover:text-champagne">
        <Phone className="size-3.5" aria-hidden="true" />
        <span dir="ltr">{branch.mobile}</span>
        <span className="sr-only">
          {t("call")} {locale === "ar" ? branch.nameAr : branch.nameEn}
        </span>
      </a>
    </div>
  );
}
