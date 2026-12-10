import { HeartHandshake } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { CLINIC, getPartners } from "@/lib/data/clinic";
import { ButtonLink, Container, Section, SectionHeading } from "@/components/ui/primitives";
import { PartnerMarquee } from "@/components/partners/marquee";
import { PartnerCard } from "@/components/partners/partner-card";

export function PartnersSection() {
  const t = useTranslations("home");
  const tp = useTranslations("partners");
  const ar = useLocale() === "ar";
  const partners = getPartners();
  const appreciation = CLINIC.special_appreciation;
  return (
    <Section aria-labelledby="partners-title" className="liquid-bg">
      <Container>
        <div data-reveal>
          <SectionHeading id="partners-title" eyebrow={t("partnersEyebrow")} title={t("partnersTitle")} body={t("partnersBody")} action={<ButtonLink href="/partners" variant="secondary">{t("partnersCta")}</ButtonLink>} />
        </div>
        <div className="mt-10" data-reveal>
          <PartnerMarquee names={[...partners.map((p) => p.name), CLINIC.additional_participant.name]} />
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3" data-reveal>
          {partners.slice(0, 3).map((p) => (
            <PartnerCard key={p.id} p={p} />
          ))}
        </div>
        <aside className="glass-dark mt-6 flex flex-col gap-4 rounded-[var(--radius-panel)] p-6 sm:flex-row sm:items-center sm:p-8" aria-labelledby="appreciation-title" data-reveal>
          <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-white/10 text-champagne">
            <HeartHandshake className="size-7" aria-hidden="true" />
          </span>
          <div>
            <p className="text-sm font-semibold text-champagne">{tp("appreciation")}</p>
            <h3 id="appreciation-title" className="mt-1 text-xl font-semibold">
              {ar ? appreciation.name_ar : "Dr. Asmaa Abdel Mawla"}
            </h3>
            <p className="mt-1 text-sm text-white/80">{ar ? appreciation.context_ar : appreciation.context_en}</p>
          </div>
        </aside>
        <p className="mt-4 text-xs text-muted">{tp("disclaimer")}</p>
      </Container>
    </Section>
  );
}
