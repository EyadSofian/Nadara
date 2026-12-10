import { CalendarHeart } from "lucide-react";
import { useTranslations } from "next-intl";
import { CLINIC } from "@/lib/data/clinic";
import { ButtonLink, Container, ExternalLink, Section, SectionHeading } from "@/components/ui/primitives";
import { FaqList } from "@/components/faq-list";

export function HomeFaq() {
  const t = useTranslations("home");
  const tf = useTranslations("faq");
  const items = (tf.raw("items") as { q: string; a: string }[]).slice(0, 4);
  return (
    <Section aria-labelledby="faq-title">
      <Container className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4" data-reveal>
          <SectionHeading id="faq-title" eyebrow={t("faqEyebrow")} title={t("faqTitle")} />
          <ButtonLink href="/faq" variant="secondary" className="mt-6">
            {tf("title")}
          </ButtonLink>
        </div>
        <div className="lg:col-span-8" data-reveal>
          <FaqList items={items} />
        </div>
      </Container>
    </Section>
  );
}

export function CtaBand() {
  const t = useTranslations("home");
  const tc = useTranslations("common");
  return (
    <section aria-labelledby="cta-title" className="px-3 pb-6 sm:px-5">
      <div className="plum-bg relative mx-auto max-w-[1320px] overflow-hidden rounded-[var(--radius-hero)] px-6 py-14 text-center text-white sm:px-12">
        <div aria-hidden="true" className="absolute -top-24 start-1/2 size-72 -translate-x-1/2 rounded-full bg-pink/30 blur-3xl" />
        <h2 id="cta-title" className="relative text-3xl font-semibold sm:text-4xl">
          {t("ctaTitle")}
        </h2>
        <p className="relative mx-auto mt-3 max-w-xl text-white/80">{t("ctaBody")}</p>
        <div className="relative mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href="/booking" size="lg">
            <CalendarHeart className="size-5" aria-hidden="true" />
            {tc("requestConsultation")}
          </ButtonLink>
          <ButtonLink href="/branches" variant="light" size="lg">
            {tc("branches")}
          </ButtonLink>
        </div>
        <p className="relative mx-auto mt-8 max-w-xl text-xs text-white/65">
          {t("testimonialsNote")}{" "}
          <ExternalLink href={CLINIC.brand.social.facebook} className="font-semibold text-champagne underline underline-offset-4" srNote={tc("newWindow")}>
            Facebook
          </ExternalLink>
        </p>
      </div>
    </section>
  );
}
