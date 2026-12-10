import { CalendarHeart, MapPin } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getBranches, getSpecialties } from "@/lib/data/clinic";
import { Logo } from "@/components/ui/logo";
import { buttonClass } from "@/components/ui/primitives";
import { BranchQuick } from "./branch-quick";
import { LocaleSwitch } from "./locale-switch";
import { MobileMenu } from "./mobile-menu";
import { NavLink } from "./nav-link";
import { ServicesMenu } from "./services-menu";

export async function SiteHeader() {
  const locale = (await getLocale()) as "ar" | "en";
  const t = await getTranslations("nav");
  const tc = await getTranslations("common");
  const branches = getBranches();
  const specialties = getSpecialties();
  const ar = locale === "ar";

  const items = specialties.map((s) => ({ id: s.id, name: ar ? s.nameAr : s.nameEn, description: ar ? s.descriptionAr : s.descriptionEn }));
  const links = [
    { href: "/about", label: t("about") },
    { href: "/offers", label: t("offers") },
    { href: "/doctors", label: t("doctors") },
    { href: "/partners", label: t("partners") },
    { href: "/branches", label: t("branches") },
  ];
  const navCls = "inline-flex min-h-11 items-center rounded-full px-3.5 text-[0.9375rem] font-medium text-ink/80 transition-colors hover:bg-blush hover:text-plum";

  return (
    <>
      <div className="plum-bg hidden text-white lg:block" role="region" aria-label={t("utility")}>
        <div className="mx-auto flex h-11 max-w-[1320px] items-center justify-between px-8 text-sm">
          <p className="inline-flex items-center gap-2 text-white/85">
            <MapPin className="size-4 text-champagne" aria-hidden="true" />
            {tc("city")} · {branches.map((b) => (ar ? b.nameAr : b.nameEn)).join(" · ")}
          </p>
          <div className="flex items-center gap-4">
            <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-champagne-200">{tc("anniversaryBadge")}</span>
            <BranchQuick branches={branches} />
          </div>
        </div>
      </div>
      <header className="sticky top-0 z-50 px-3 pt-3 sm:px-5">
        <div className="glass glass-sheen mx-auto flex h-[var(--header-h)] max-w-[1320px] items-center justify-between gap-3 rounded-[1.5rem] ps-4 pe-2 sm:ps-5 sm:pe-3">
          <Link href="/" className="shrink-0 rounded-xl" aria-label={`${tc("city")} — ${t("home")}`}>
            <Logo className="h-11 w-auto sm:h-12" priority />
          </Link>
          <nav aria-label={t("primary")} className="hidden lg:block">
            <ul className="flex items-center gap-0.5">
              <li>
                <ServicesMenu
                  label={t("services")}
                  items={items}
                  allLabel={t("allServices")}
                  extra={[
                    { href: "/technology", label: t("technology") },
                    { href: "/faq", label: t("faq") },
                  ]}
                />
              </li>
              {links.map((l) => (
                <li key={l.href}>
                  <NavLink href={l.href} className={navCls} activeClassName="bg-blush !text-plum">
                    {l.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-1">
            <span className="contents lg:hidden xl:contents">
              <LocaleSwitch />
            </span>
            <span className="hidden sm:contents">
              <Link href="/booking" className={buttonClass("primary")}>
                <CalendarHeart className="size-4" aria-hidden="true" />
                {tc("requestConsultation")}
              </Link>
            </span>
            <MobileMenu
              links={[{ href: "/", label: t("home") }, { href: "/services", label: t("services") }, ...links, { href: "/technology", label: t("technology") }, { href: "/faq", label: t("faq") }]}
              services={items.map(({ id, name }) => ({ id, name }))}
              branches={branches}
            />
          </div>
        </div>
      </header>
    </>
  );
}
