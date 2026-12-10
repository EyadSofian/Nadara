import { getTranslations } from "next-intl/server";
import { PageHeader } from "@/components/page-header";
import { Container, Section } from "@/components/ui/primitives";
import { BranchCard } from "@/components/branch-card";
import { getBranches } from "@/lib/data/clinic";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata() {
  const t = await getTranslations("meta");
  const tb = await getTranslations("branches");
  return pageMetadata({ path: "/branches", title: t("branches"), description: tb("intro") });
}

export default async function BranchesPage() {
  const t = await getTranslations("branches");
  return (
    <>
      <PageHeader title={t("title")} intro={t("intro")} crumbs={[{ name: t("title"), path: "/branches" }]} />
      <Section className="pt-6 sm:pt-8 lg:pt-10">
        <Container>
          <div className="grid gap-6 lg:grid-cols-2">
            {getBranches().map((b) => (
              <BranchCard key={b.id} b={b} headingLevel="h2" />
            ))}
          </div>
          <p className="mt-4 text-sm text-muted">{t("mapNote")}</p>
        </Container>
      </Section>
    </>
  );
}
