import { ArrowUpRight, HeartHandshake, Sparkles } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { PageHeader } from "@/components/page-header";
import { Container, ExternalLink, Section, SectionHeading } from "@/components/ui/primitives";
import { PartnerMarquee } from "@/components/partners/marquee";
import { PartnerFilter } from "@/components/partners/partner-filter";
import { Gallery, Timeline } from "@/components/home/anniversary";
import { CLINIC, getPartners } from "@/lib/data/clinic";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata() {
  const t = await getTranslations("meta");
  const tp = await getTranslations("partners");
  return pageMetadata({ path: "/partners", title: t("partners"), description: tp("intro") });
}

export default async function PartnersPage() {
  const t = await getTranslations("partners");
  const tc = await getTranslations("common");
  const ar = (await getLocale()) === "ar";
  const partners = getPartners();
  const fusion = CLINIC.additional_participant;
  const appreciation = CLINIC.special_appreciation;
  return (
    <>
      <PageHeader title={t("title")} intro={t("intro")} crumbs={[{ name: t("title"), path: "/partners" }]}>
        <div className="mt-8">
          <PartnerMarquee names={[...partners.map((p) => p.name), fusion.name]} />
        </div>
      </PageHeader>
      <Section className="pt-6 sm:pt-8 lg:pt-10">
        <Container>
          <h2 className="sr-only">{t("title")}</h2>
          <PartnerFilter partners={partners} />
          <p className="mt-4 text-xs text-muted">{t("textLogoNote")}</p>

          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            <section aria-labelledby="fusion-title" className="rounded-[var(--radius-panel)] bg-white p-6 ring-1 ring-line sm:p-8">
              <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-burgundy">
                <Sparkles className="size-4" aria-hidden="true" />
                {t("additional")}
              </p>
              <h2 id="fusion-title" className="mt-2 text-2xl font-semibold text-plum" lang="en">
                {fusion.name}
              </h2>
              <p className="mt-2 text-muted">{ar ? fusion.context_ar : fusion.context_en}</p>
            </section>
            <section aria-labelledby="appr-title" className="glass-dark rounded-[var(--radius-panel)] p-6 sm:p-8">
              <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-champagne">
                <HeartHandshake className="size-4" aria-hidden="true" />
                {t("appreciation")} · <span lang="en">Special appreciation</span>
              </p>
              <h2 id="appr-title" className="mt-2 text-2xl font-semibold">
                {ar ? appreciation.name_ar : "Dr. Asmaa Abdel Mawla"}
              </h2>
              <p className="mt-2 text-white/85">{t("appreciationBody")}</p>
              <p className="mt-3 text-xs text-white/80">{t("appreciationNote")}</p>
            </section>
          </div>
          <p className="mt-6 rounded-2xl bg-champagne-200/70 p-4 text-sm text-plum" role="note">
            {t("disclaimer")}
          </p>
        </Container>
      </Section>
      <Section className="bg-white/60">
        <Container>
          <SectionHeading
            title={t("timeline")}
            action={
              <ExternalLink href={CLINIC.brand.social.anniversary} className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-4 font-semibold text-pink-600 ring-1 ring-line hover:bg-blush" srNote={tc("newWindow")}>
                {t("visitSite")}
                <ArrowUpRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
              </ExternalLink>
            }
          />
          <div className="mt-8">
            <Timeline />
          </div>
          <h2 className="mt-14 text-2xl font-semibold text-plum">{t("gallery")}</h2>
          <div className="mt-6">
            <Gallery />
          </div>
        </Container>
      </Section>
    </>
  );
}
