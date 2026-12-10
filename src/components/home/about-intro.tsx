import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { CLINIC } from "@/lib/data/clinic";
import { Container, Section } from "@/components/ui/primitives";
import sign from "../../../public/images/gallery/clinic-sign.webp";

export function AboutIntro() {
  const t = useTranslations("home");
  const tc = useTranslations("common");
  const ta = useTranslations("about");
  const locale = useLocale();
  const steps = [
    { n: "01", title: t("pathway.s1"), body: t("pathway.s1d") },
    { n: "02", title: t("pathway.s2"), body: t("pathway.s2d") },
    { n: "03", title: t("pathway.s3"), body: t("pathway.s3d") },
  ];
  return (
    <Section aria-labelledby="about-title" className="liquid-bg">
      <Container className="grid items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5" data-reveal>
          <figure className="relative mx-auto max-w-sm">
            <div className="overflow-hidden rounded-[2rem] shadow-lift ring-1 ring-white">
              <Image src={sign} alt={ta("signCaption")} sizes="(min-width:1024px) 380px, 80vw" className="aspect-[4/5] w-full object-cover object-[50%_40%]" placeholder="blur" />
            </div>
            <figcaption className="glass absolute -bottom-5 start-6 end-6 rounded-2xl px-4 py-3 text-sm">
              <span className="block font-semibold text-plum">{ta("signCaption")}</span>
              <span className="text-xs text-muted">{tc("authenticPhoto")}</span>
            </figcaption>
          </figure>
        </div>
        <div className="lg:col-span-7" data-reveal>
          <p className="eyebrow">{t("aboutEyebrow")}</p>
          <h2 id="about-title" className="mt-3 text-2xl font-semibold text-plum sm:text-3xl lg:text-[2.5rem]">
            {t("aboutTitle")}
          </h2>
          <p className="mt-5 text-lg text-ink/80">{locale === "ar" ? CLINIC.about.ar : CLINIC.about.en}</p>
          <blockquote className="mt-6 border-s-2 border-pink ps-5">
            <p className="text-lg font-medium text-burgundy">“{t("aboutQuote")}”</p>
            <footer className="mt-1 text-sm text-muted">— {t("aboutQuoteBy")}</footer>
          </blockquote>
          <h3 className="mt-10 text-sm font-semibold text-muted">{t("pathway.title")}</h3>
          <ol className="mt-4 grid gap-4 sm:grid-cols-3">
            {steps.map((s) => (
              <li key={s.n} className="rounded-3xl bg-white/80 p-5 ring-1 ring-line">
                <span className="text-sm font-bold text-pink-600 tabular">{s.n}</span>
                <p className="mt-2 font-semibold text-plum">{s.title}</p>
                <p className="mt-1 text-sm text-muted">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </Section>
  );
}
