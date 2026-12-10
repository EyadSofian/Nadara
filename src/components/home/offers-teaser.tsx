import { Info } from "lucide-react";
import { useTranslations } from "next-intl";
import { getBranches } from "@/lib/data/clinic";
import { getPriceGroups } from "@/lib/data/prices";
import { ButtonLink, Container, Section, SectionHeading } from "@/components/ui/primitives";
import { PriceGroupCard } from "@/components/offers/price-group";

const FEATURED = ["laser-packages", "hifu-face", "fractional"];

export function OffersTeaser() {
  const t = useTranslations("home");
  const to = useTranslations("offers");
  const branches = getBranches();
  const groups = getPriceGroups().filter((g) => FEATURED.includes(g.id));
  return (
    <Section aria-labelledby="offers-title" className="bg-white/60">
      <Container>
        <div data-reveal>
          <SectionHeading id="offers-title" eyebrow={t("offersEyebrow")} title={t("offersTitle")} body={t("offersBody")} action={<ButtonLink href="/offers" variant="secondary">{t("offersCta")}</ButtonLink>} />
        </div>
        <p className="mt-6 flex items-start gap-2 rounded-2xl bg-champagne-200/70 p-4 text-sm text-plum" role="note">
          <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          {to("notice")}
        </p>
        <div className="mt-8 grid gap-6 xl:grid-cols-3" data-reveal>
          {groups.map((g) => (
            <PriceGroupCard key={g.id} group={g} branches={branches} items={g.items.slice(0, 4)} compact />
          ))}
        </div>
      </Container>
    </Section>
  );
}
