import { useTranslations } from "next-intl";
import { getBranches } from "@/lib/data/clinic";
import { Container, Section, SectionHeading } from "@/components/ui/primitives";
import { BranchCard } from "@/components/branch-card";

export function BranchesSection() {
  const t = useTranslations("home");
  const tb = useTranslations("branches");
  return (
    <Section aria-labelledby="branches-title" className="liquid-bg">
      <Container>
        <div data-reveal>
          <SectionHeading id="branches-title" eyebrow={t("branchesEyebrow")} title={t("branchesTitle")} body={tb("intro")} />
        </div>
        <div className="mt-10 grid gap-6 lg:grid-cols-2" data-reveal>
          {getBranches().map((b) => (
            <BranchCard key={b.id} b={b} />
          ))}
        </div>
        <p className="mt-4 text-xs text-muted">{tb("mapNote")}</p>
      </Container>
    </Section>
  );
}
