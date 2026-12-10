import { getTranslations } from "next-intl/server";
import { PageHeader } from "@/components/page-header";
import { Container, Section, SectionHeading } from "@/components/ui/primitives";
import { SpecialtyCard } from "@/components/home/specialty-card";
import { ConcernFinder } from "@/components/home/concern-finder";
import { CtaBand } from "@/components/home/faq-cta";
import { getSpecialties } from "@/lib/data/clinic";
import { getPriceGroups } from "@/lib/data/prices";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata() {
  const t = await getTranslations("meta");
  const ts = await getTranslations("services");
  return pageMetadata({ path: "/services", title: t("services"), description: ts("intro") });
}

export default async function ServicesPage() {
  const t = await getTranslations("services");
  const th = await getTranslations("home");
  const specialties = getSpecialties();
  const groups = getPriceGroups().map((g) => ({ id: g.id, specialtyId: g.specialtyId, nameAr: g.nameAr, nameEn: g.nameEn, items: g.items.map((i) => ({ nameAr: i.nameAr, nameEn: i.nameEn })) }));
  return (
    <>
      <PageHeader title={t("title")} intro={t("intro")} crumbs={[{ name: t("title"), path: "/services" }]} />
      <Section className="pt-6 sm:pt-8 lg:pt-10">
        <Container>
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {specialties.map((s) => (
              <li key={s.id}>
                <SpecialtyCard s={s} headingLevel="h2" />
              </li>
            ))}
          </ul>
        </Container>
      </Section>
      <Section className="pt-0 sm:pt-0 lg:pt-0">
        <Container>
          <SectionHeading eyebrow={th("concernsEyebrow")} title={th("concernsTitle")} body={th("concernsBody")} />
          <div className="mt-8">
            <ConcernFinder data={{ specialties, groups }} />
          </div>
        </Container>
      </Section>
      <CtaBand />
    </>
  );
}
