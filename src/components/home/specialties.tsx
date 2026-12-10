import { useTranslations } from "next-intl";
import { getSpecialties } from "@/lib/data/clinic";
import { Container, Section, SectionHeading } from "@/components/ui/primitives";
import { SpecialtyCard } from "./specialty-card";

export function Specialties() {
  const t = useTranslations("home");
  const specialties = getSpecialties();
  return (
    <Section aria-labelledby="services-title">
      <Container>
        <div data-reveal>
          <SectionHeading id="services-title" eyebrow={t("servicesEyebrow")} title={t("servicesTitle")} body={t("servicesBody")} />
        </div>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4" data-reveal>
          {specialties.map((s, i) => (
            <li key={s.id} className={i === 0 ? "lg:col-span-2" : ""}>
              <SpecialtyCard s={s} />
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
