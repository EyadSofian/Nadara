"use client";

import { Languages } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";

/** Switches language, preserving the current route, query string and hash. */
export function LocaleSwitch({ className = "" }: { className?: string }) {
  const t = useTranslations("common");
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const other = locale === "ar" ? "en" : "ar";
  return (
    <a
      href={`/${other}${pathname === "/" ? "" : pathname}`}
      hrefLang={other}
      lang={other}
      aria-label={`${t("language")} — ${t("languageLabel")}`}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey) return;
        e.preventDefault();
        router.replace(`${pathname}${window.location.search}${window.location.hash}`, { locale: other, scroll: false });
      }}
      className={`inline-flex min-h-11 items-center gap-1.5 rounded-full px-3 text-sm font-semibold text-plum transition-colors hover:bg-blush ${className}`}
    >
      <Languages className="size-4" aria-hidden="true" />
      {t("language")}
    </a>
  );
}
