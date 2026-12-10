import { getTranslations } from "next-intl/server";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { BottomNav } from "@/components/layout/bottom-nav";
import { PreviewBanner } from "@/components/layout/preview-banner";
import { ConsentBanner } from "@/components/layout/consent-banner";
import { RevealObserver } from "@/components/ui/reveal-observer";
import { siteConfig } from "@/lib/site-config";

export default async function SiteLayout({ children }: LayoutProps<"/[locale]">) {
  const t = await getTranslations("common");
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-plum focus:px-5 focus:py-3 focus:text-white"
      >
        {t("skip")}
      </a>
      {siteConfig.isPreview && <PreviewBanner />}
      <SiteHeader />
      <main id="main" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <SiteFooter />
      <BottomNav />
      <RevealObserver />
      {siteConfig.gaId && <ConsentBanner gaId={siteConfig.gaId} />}
    </>
  );
}
