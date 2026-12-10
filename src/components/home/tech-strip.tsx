import Image from "next/image";
import { Cpu } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { TECHNOLOGIES } from "@/content/technology";
import { ButtonLink, Container, Section, SectionHeading } from "@/components/ui/primitives";

export function TechStrip() {
  const t = useTranslations("home");
  const tc = useTranslations("common");
  const ar = useLocale() === "ar";
  return (
    <Section aria-labelledby="tech-title">
      <Container>
        <div data-reveal>
          <SectionHeading id="tech-title" eyebrow={t("techEyebrow")} title={t("techTitle")} action={<ButtonLink href="/technology" variant="secondary">{t("techCta")}</ButtonLink>} />
        </div>
        <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-9" data-reveal>
          {TECHNOLOGIES.map((x) => (
            <li key={x.id} className="flex flex-col items-center rounded-3xl bg-white p-4 text-center ring-1 ring-line">
              <span className="grid h-20 w-full place-items-center">
                {x.image ? (
                  <Image src={x.image} alt="" width={80} height={80} className="max-h-20 w-auto object-contain mix-blend-multiply" />
                ) : (
                  <Cpu className="size-9 text-burgundy/70" aria-hidden="true" />
                )}
              </span>
              <span className="mt-3 text-sm font-semibold leading-snug text-plum" lang={ar ? undefined : "en"}>
                {x.name}
              </span>
              <span className="mt-0.5 text-xs text-muted">{ar ? x.categoryAr : x.categoryEn}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-xs text-muted">{tc("posterCropDisclosure")}</p>
      </Container>
    </Section>
  );
}
