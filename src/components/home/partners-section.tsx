import { useTranslations } from "next-intl";
import { CLINIC, getPartners } from "@/lib/data/clinic";
import { Container, Section, SectionHeading } from "@/components/ui/primitives";
import { PartnerMarquee } from "@/components/partners/marquee";

export function PartnersSection() {
  const t = useTranslations("home");
  const names = [...getPartners().map((p) => p.name), CLINIC.additional_participant.name];
  return (
    <Section aria-labelledby="partners-title" className="liquid-bg">
      <Container>
        <div data-reveal>
          <SectionHeading id="partners-title" eyebrow={t("partnersEyebrow")} title={t("partnersTitle")} body={t("partnersBody")} />
        </div>
        <div className="mt-10" data-reveal>
          <PartnerMarquee names={names} />
        </div>
      </Container>
    </Section>
  );
}
