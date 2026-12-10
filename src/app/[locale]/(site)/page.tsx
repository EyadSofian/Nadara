import { Hero } from "@/components/home/hero";
import { AboutIntro } from "@/components/home/about-intro";
import { Specialties } from "@/components/home/specialties";
import { ConcernFinder } from "@/components/home/concern-finder";
import { OffersTeaser } from "@/components/home/offers-teaser";
import { DoctorsBand } from "@/components/home/doctors-band";
import { TechStrip } from "@/components/home/tech-strip";
import { PartnersSection } from "@/components/home/partners-section";
import { Anniversary } from "@/components/home/anniversary";
import { BranchesSection } from "@/components/home/branches-section";
import { CtaBand, HomeFaq } from "@/components/home/faq-cta";
import { Container, Section, SectionHeading } from "@/components/ui/primitives";
import { getTranslations } from "next-intl/server";
import { getSpecialties } from "@/lib/data/clinic";
import { getPriceGroups } from "@/lib/data/prices";
import { JsonLd, clinicJsonLd, pageMetadata } from "@/lib/seo";
import { locale as rootLocale } from "next/root-params";

export async function generateMetadata() {
  return pageMetadata({ path: "/" });
}

export default async function HomePage() {
  const t = await getTranslations("home");
  const locale = (await rootLocale()) as "ar" | "en";
  const finderData = {
    specialties: getSpecialties(),
    groups: getPriceGroups().map((g) => ({ id: g.id, specialtyId: g.specialtyId, nameAr: g.nameAr, nameEn: g.nameEn, items: g.items.map((i) => ({ nameAr: i.nameAr, nameEn: i.nameEn })) })),
  };
  return (
    <>
      <JsonLd data={clinicJsonLd(locale)} />
      <Hero />
      <AboutIntro />
      <Specialties />
      <Section aria-labelledby="concerns-title" className="pt-0 sm:pt-0 lg:pt-0">
        <Container>
          <div data-reveal>
            <SectionHeading id="concerns-title" eyebrow={t("concernsEyebrow")} title={t("concernsTitle")} body={t("concernsBody")} />
          </div>
          <div className="mt-8">
            <ConcernFinder data={finderData} />
          </div>
        </Container>
      </Section>
      <OffersTeaser />
      <DoctorsBand />
      <TechStrip />
      <PartnersSection />
      <Anniversary />
      <BranchesSection />
      <HomeFaq />
      <CtaBand />
    </>
  );
}
