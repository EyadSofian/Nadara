import { notFound } from "next/navigation";
import { getLocale, getTranslations } from "next-intl/server";
import { PageHeader } from "@/components/page-header";
import { Container, Section, SectionHeading } from "@/components/ui/primitives";
import { BranchCard } from "@/components/branch-card";
import { SpecialtyCard } from "@/components/home/specialty-card";
import { getBranch, getBranches, getSpecialties } from "@/lib/data/clinic";
import { getPriceGroups } from "@/lib/data/prices";
import { pageMetadata } from "@/lib/seo";
import { Link } from "@/i18n/navigation";

export function generateStaticParams() {
  return getBranches().map((b) => ({ slug: b.id }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps<"/[locale]/branches/[slug]">) {
  const { slug } = await params;
  const b = getBranch(slug);
  if (!b) return {};
  const ar = (await getLocale()) === "ar";
  return pageMetadata({ path: `/branches/${slug}`, title: ar ? b.nameAr : b.nameEn, description: ar ? b.addressAr : b.addressEn });
}

export default async function BranchPage({ params }: PageProps<"/[locale]/branches/[slug]">) {
  const { slug } = await params;
  const b = getBranch(slug);
  if (!b) notFound();
  const t = await getTranslations("branches");
  const tn = await getTranslations("nav");
  const ts = await getTranslations("services");
  const ar = (await getLocale()) === "ar";
  const name = ar ? b.nameAr : b.nameEn;
  const branchGroups = getPriceGroups().filter((g) => g.branchId === b.id);
  return (
    <>
      <PageHeader title={name} intro={ar ? b.addressAr : b.addressEn} crumbs={[{ name: t("title"), path: "/branches" }, { name, path: `/branches/${b.id}` }]} />
      <Section className="pt-6 sm:pt-8 lg:pt-10">
        <Container className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <BranchCard b={b} headingLevel="h2" detailed />
            <p className="mt-4 text-sm text-muted">{t("mapNote")}</p>
            {branchGroups.length > 0 && (
              <p className="mt-4 text-sm text-ink/80">
                {branchGroups.map((g) => (
                  <Link key={g.id} href={{ pathname: "/offers", query: { group: g.id } }} className="font-semibold text-pink-600 underline-offset-4 hover:underline">
                    {ar ? g.nameAr : g.nameEn}
                  </Link>
                ))}
              </p>
            )}
          </div>
          <div className="lg:col-span-6">
            <SectionHeading title={tn("services")} body={ts("availabilityBody")} />
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {getSpecialties().map((s) => (
                <li key={s.id}>
                  <SpecialtyCard s={s} />
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </Section>
    </>
  );
}
