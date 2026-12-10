import { Info } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { PageHeader } from "@/components/page-header";
import { Container, Section, WhatsAppButton } from "@/components/ui/primitives";
import { whatsappHref } from "@/lib/whatsapp";
import { OffersExplorer } from "@/components/offers/offers-explorer";
import { getBranches, getSpecialties } from "@/lib/data/clinic";
import { getPriceGroups } from "@/lib/data/prices";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata() {
  const t = await getTranslations("meta");
  const to = await getTranslations("offers");
  return pageMetadata({ path: "/offers", title: t("offers"), description: to("intro") });
}

export default async function OffersPage() {
  const t = await getTranslations("offers");
  const ar = (await getLocale()) === "ar";
  const groups = getPriceGroups();
  const withPrices = getSpecialties().filter((s) => groups.some((g) => g.specialtyId === s.id));
  const tabs = [
    { id: "all", label: t("tabAll") },
    ...withPrices.map((s) => ({ id: s.id, label: ar ? s.nameAr : s.nameEn })),
    { id: "packages", label: t("tabPackages") },
  ];
  return (
    <>
      <PageHeader title={t("title")} intro={t("intro")} crumbs={[{ name: t("title"), path: "/offers" }]}>
        <p className="mt-6 flex max-w-3xl items-start gap-2 rounded-2xl bg-champagne-200/80 p-4 text-sm text-plum" role="note">
          <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          <span>
            {t("notice")} {t("consultNote")}
          </span>
        </p>
      </PageHeader>
      <Section className="pt-6 sm:pt-8 lg:pt-10">
        <Container>
          <OffersExplorer groups={groups} branches={getBranches()} tabs={tabs} />
          <div className="mt-10 flex justify-center">
            <WhatsAppButton href={whatsappHref(ar ? "ar" : "en", ar ? "الأسعار والعروض" : "prices and offers")} size="lg">
              {t("bookCta")}
            </WhatsAppButton>
          </div>
        </Container>
      </Section>
    </>
  );
}
