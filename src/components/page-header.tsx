import { ChevronLeft, ChevronRight } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import type { ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import { breadcrumbJsonLd, JsonLd } from "@/lib/seo";
import { Container, LiquidCurve } from "@/components/ui/primitives";

export async function PageHeader({
  title,
  intro,
  eyebrow,
  crumbs,
  children,
}: {
  title: string;
  intro?: string;
  eyebrow?: string;
  crumbs: { name: string; path: string }[];
  children?: ReactNode;
}) {
  const locale = (await getLocale()) as "ar" | "en";
  const t = await getTranslations("common");
  const tn = await getTranslations("nav");
  const all = [{ name: tn("home"), path: "/" }, ...crumbs];
  const Sep = locale === "ar" ? ChevronLeft : ChevronRight;
  return (
    <header className="liquid-bg relative overflow-hidden pb-12 pt-8 sm:pb-16 sm:pt-10">
      <JsonLd data={breadcrumbJsonLd(locale, all)} />
      <Container className="relative">
        <nav aria-label={t("breadcrumb")}>
          <ol className="flex flex-wrap items-center gap-1 text-sm text-muted">
            {all.map((c, i) => (
              <li key={c.path} className="inline-flex items-center gap-1">
                {i > 0 && <Sep className="size-3.5" aria-hidden="true" />}
                {i < all.length - 1 ? (
                  <Link href={c.path} className="rounded px-1 hover:text-plum">
                    {c.name}
                  </Link>
                ) : (
                  <span aria-current="page" className="px-1 font-medium text-plum">
                    {c.name}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <div className="mt-8 max-w-3xl">
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h1 className="mt-3 text-3xl font-bold text-plum sm:text-4xl lg:text-5xl">{title}</h1>
          {intro && <p className="mt-4 text-lg text-ink/75">{intro}</p>}
        </div>
        {children}
      </Container>
      <LiquidCurve className="pointer-events-none absolute inset-x-0 bottom-0 h-16 w-full opacity-70" />
    </header>
  );
}
