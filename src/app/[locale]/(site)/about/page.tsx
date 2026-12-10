import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { PageHeader } from "@/components/page-header";
import { Container, Section, SectionHeading } from "@/components/ui/primitives";
import { SpecialtyCard } from "@/components/home/specialty-card";
import { Timeline } from "@/components/home/anniversary";
import { CtaBand } from "@/components/home/faq-cta";
import { CLINIC, getSpecialties } from "@/lib/data/clinic";
import { pageMetadata } from "@/lib/seo";
import sign from "../../../../../public/images/gallery/clinic-sign.webp";
import mural from "../../../../../public/images/gallery/team-mural.webp";

export async function generateMetadata() {
  const t = await getTranslations("meta");
  const ta = await getTranslations("about");
  return pageMetadata({ path: "/about", title: t("about"), description: ta("lead") });
}

export default async function AboutPage() {
  const t = await getTranslations("about");
  const th = await getTranslations("home");
  const tc = await getTranslations("common");
  const locale = await getLocale();
  const ar = locale === "ar";
  return (
    <>
      <PageHeader title={t("title")} intro={t("lead")} crumbs={[{ name: t("title"), path: "/about" }]} />
      <Section className="pt-6 sm:pt-8 lg:pt-10">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="space-y-6 text-lg text-ink/80 lg:col-span-7">
            <p>{t("story")}</p>
            <p>{ar ? CLINIC.about.ar : CLINIC.about.en}</p>
            <blockquote className="border-s-2 border-pink ps-5">
              <p className="text-xl font-medium text-burgundy">“{th("aboutQuote")}”</p>
              <footer className="mt-1 text-sm text-muted">— {th("aboutQuoteBy")}</footer>
            </blockquote>
            <div>
              <h2 className="text-xl font-semibold text-plum">{th("pathway.title")}</h2>
              <ol className="mt-4 grid gap-4 sm:grid-cols-3">
                {(["s1", "s2", "s3"] as const).map((k, i) => (
                  <li key={k} className="rounded-3xl bg-white p-5 text-base ring-1 ring-line">
                    <span className="text-sm font-bold text-pink-600">0{i + 1}</span>
                    <p className="mt-2 font-semibold text-plum">{th(`pathway.${k}`)}</p>
                    <p className="mt-1 text-sm text-muted">{th(`pathway.${k}d`)}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 lg:col-span-5">
            {[
              { img: sign, cap: t("signCaption") },
              { img: mural, cap: t("muralCaption") },
            ].map(({ img, cap }, i) => (
              <figure key={cap} className={i === 1 ? "mt-12" : ""}>
                <div className="overflow-hidden rounded-[1.75rem] shadow-soft ring-1 ring-line">
                  <Image src={img} alt={cap} sizes="(min-width:1024px) 240px, 45vw" className="aspect-[3/4] w-full object-cover" placeholder="blur" />
                </div>
                <figcaption className="mt-2 text-xs text-muted">
                  {cap} · {tc("authenticPhoto")}
                </figcaption>
              </figure>
            ))}
          </div>
        </Container>
      </Section>
      <Section className="bg-white/60">
        <Container>
          <SectionHeading title={t("specialtiesTitle")} />
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {getSpecialties().map((s) => (
              <li key={s.id}>
                <SpecialtyCard s={s} />
              </li>
            ))}
          </ul>
        </Container>
      </Section>
      <Section>
        <Container>
          <SectionHeading eyebrow={th("anniversaryEyebrow")} title={th("anniversaryTitle")} body={th("anniversaryBody")} />
          <div className="mt-8">
            <Timeline />
          </div>
        </Container>
      </Section>
      <CtaBand />
    </>
  );
}
