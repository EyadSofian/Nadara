import { getLocale, getTranslations } from "next-intl/server";
import { PageHeader } from "@/components/page-header";
import { Container, Section } from "@/components/ui/primitives";
import { FaqList } from "@/components/faq-list";
import { CtaBand } from "@/components/home/faq-cta";
import { faqJsonLd, JsonLd, pageMetadata } from "@/lib/seo";
import { CLINIC } from "@/lib/data/clinic";

export async function generateMetadata() {
  const t = await getTranslations("meta");
  const tf = await getTranslations("faq");
  return pageMetadata({ path: "/faq", title: t("faq"), description: tf("intro") });
}

export default async function FaqPage() {
  const t = await getTranslations("faq");
  const ar = (await getLocale()) === "ar";
  const items = t.raw("items") as { q: string; a: string }[];
  return (
    <>
      <JsonLd data={faqJsonLd(items)} />
      <PageHeader title={t("title")} intro={t("intro")} crumbs={[{ name: t("title"), path: "/faq" }]} />
      <Section className="pt-6 sm:pt-8 lg:pt-10">
        <Container className="max-w-4xl">
          <FaqList items={items} headingLevel="h2" />
          <p className="mt-6 text-sm text-muted">{ar ? CLINIC.medical_disclaimer.ar : CLINIC.medical_disclaimer.en}</p>
        </Container>
      </Section>
      <CtaBand />
    </>
  );
}
