import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";

export default async function NotFound() {
  const t = await getTranslations("notFound");
  return (
    <>
      <SiteHeader />
      <main id="main" className="liquid-bg grid min-h-[60vh] place-items-center px-5 py-24 text-center">
        <div className="max-w-md">
          <p className="text-6xl font-semibold text-blush-200" aria-hidden="true">404</p>
          <h1 className="mt-4 text-3xl font-semibold text-plum">{t("title")}</h1>
          <p className="mt-3 text-muted">{t("body")}</p>
          <Link href="/" className="mt-8 inline-flex min-h-11 items-center rounded-full bg-plum px-6 font-semibold text-white">
            {t("home")}
          </Link>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
