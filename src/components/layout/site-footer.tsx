import { MapPin, Phone } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { CLINIC, getBranches } from "@/lib/data/clinic";
import { Logo } from "@/components/ui/logo";
import { Container, ExternalLink, FacebookIcon, InstagramIcon, LiquidCurve } from "@/components/ui/primitives";

export async function SiteFooter() {
  const locale = (await getLocale()) as "ar" | "en";
  const t = await getTranslations("footer");
  const tn = await getTranslations("nav");
  const tm = await getTranslations("meta");
  const tc = await getTranslations("common");
  const ar = locale === "ar";
  const branches = getBranches();
  const year = new Date().getFullYear();
  const explore = [
    { href: "/about", label: tn("about") },
    { href: "/services", label: tn("services") },
    { href: "/offers", label: tn("offers") },
    { href: "/technology", label: tn("technology") },
    { href: "/doctors", label: tn("doctors") },
    { href: "/partners", label: tn("partners") },
    { href: "/branches", label: tn("branches") },
    { href: "/faq", label: tn("faq") },
  ];
  return (
    <footer className="plum-bg relative mt-10 overflow-hidden pb-28 text-white lg:pb-10">
      <LiquidCurve className="pointer-events-none absolute inset-x-0 top-0 h-24 w-full rotate-180 opacity-40" />
      <Container className="relative pt-16">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr_1.4fr_1fr]">
          <div>
            <Logo variant="light" className="h-16 w-auto" />
            <p className="mt-5 max-w-sm text-sm leading-7 text-white/75">{t("about")}</p>
            <div className="mt-6 flex gap-2">
              <ExternalLink href={CLINIC.brand.social.facebook} className="grid size-11 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20" aria-label="Facebook" srNote={tc("newWindow")}>
                <FacebookIcon />
              </ExternalLink>
              <ExternalLink href={CLINIC.brand.social.instagram} className="grid size-11 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20" aria-label="Instagram" srNote={tc("newWindow")}>
                <InstagramIcon />
              </ExternalLink>
            </div>
          </div>
          <nav aria-label={t("explore")}>
            <h2 className="text-sm font-semibold text-champagne">{t("explore")}</h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-1 text-sm lg:grid-cols-1">
              {explore.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="inline-flex min-h-9 items-center text-white/80 hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <h2 className="text-sm font-semibold text-champagne">{t("contact")}</h2>
            <ul className="mt-4 space-y-5 text-sm">
              {branches.map((b) => (
                <li key={b.id}>
                  <p className="font-semibold">{ar ? b.nameAr : b.nameEn}</p>
                  <p className="mt-1 flex gap-2 text-white/75">
                    <MapPin className="mt-1 size-4 shrink-0 text-champagne" aria-hidden="true" />
                    {ar ? b.addressAr : b.addressEn}
                  </p>
                  <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
                    <a href={`tel:${b.tel}`} className="inline-flex min-h-9 items-center gap-1.5 text-white/90 hover:text-white">
                      <Phone className="size-4 text-champagne" aria-hidden="true" />
                      <span dir="ltr">{b.mobile}</span>
                    </a>
                    <a href={`tel:${b.landlineTel}`} className="inline-flex min-h-9 items-center gap-1.5 text-white/90 hover:text-white">
                      <Phone className="size-4 text-champagne" aria-hidden="true" />
                      <span dir="ltr">{b.landline}</span>
                    </a>
                  </p>
                </li>
              ))}
            </ul>
          </div>
          <nav aria-label={t("legal")}>
            <h2 className="text-sm font-semibold text-champagne">{t("legal")}</h2>
            <ul className="mt-4 space-y-1 text-sm">
              <li>
                <Link href="/privacy" className="inline-flex min-h-9 items-center text-white/80 hover:text-white">
                  {tm("privacy")}
                </Link>
              </li>
              <li>
                <Link href="/terms" className="inline-flex min-h-9 items-center text-white/80 hover:text-white">
                  {tm("terms")}
                </Link>
              </li>
              <li>
                <ExternalLink href={CLINIC.brand.social.anniversary} className="inline-flex min-h-9 items-center text-white/80 hover:text-white" srNote={tc("newWindow")}>
                  {tc("anniversaryBadge")}
                </ExternalLink>
              </li>
            </ul>
          </nav>
        </div>
        <div className="mt-12 space-y-3 border-t border-white/15 pt-6 text-xs leading-6 text-white/65">
          <p>{t("disclaimer")}</p>
          <p>{t("imageNote")}</p>
          <p className="flex flex-wrap items-center justify-between gap-2 text-white/80">
            <span>{t("rights", { year })}</span>
            <span lang="en" dir="ltr" className="italic text-champagne-200">
              {t("tagline")}
            </span>
          </p>
        </div>
      </Container>
    </footer>
  );
}
