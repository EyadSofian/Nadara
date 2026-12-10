import Image from "next/image";
import { notFound } from "next/navigation";
import { getLocale, getTranslations } from "next-intl/server";
import { PageHeader } from "@/components/page-header";
import { Container, Section } from "@/components/ui/primitives";
import { getDoctors } from "@/lib/data/clinic";
import { pageMetadata } from "@/lib/seo";

/** Only verified, published clinicians get a profile route. None are verified yet. */
export function generateStaticParams() {
  const docs = getDoctors();
  return docs.map((d) => ({ slug: d.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps<"/[locale]/doctors/[slug]">) {
  const { slug } = await params;
  const d = getDoctors().find((x) => x.slug === slug);
  if (!d) return {};
  const ar = (await getLocale()) === "ar";
  return pageMetadata({ path: `/doctors/${slug}`, title: ar ? d.nameAr : d.nameEn });
}

export default async function DoctorPage({ params }: PageProps<"/[locale]/doctors/[slug]">) {
  const { slug } = await params;
  const d = getDoctors().find((x) => x.slug === slug);
  if (!d) notFound();
  const t = await getTranslations("doctors");
  const ar = (await getLocale()) === "ar";
  const name = ar ? d.nameAr : d.nameEn;
  return (
    <>
      <PageHeader title={name} intro={ar ? d.titleAr : d.titleEn} crumbs={[{ name: t("title"), path: "/doctors" }, { name, path: `/doctors/${slug}` }]} />
      <Section className="pt-6">
        <Container className="grid gap-10 lg:grid-cols-12">
          {d.photo && <Image src={d.photo} alt={name} width={480} height={560} className="rounded-[var(--radius-panel)] lg:col-span-4" />}
          <div className="space-y-6 lg:col-span-8">
            <p className="text-lg">{ar ? d.bioAr : d.bioEn}</p>
            <div>
              <h2 className="font-semibold text-plum">{t("credentials")}</h2>
              <p className="mt-1 text-muted">{ar ? d.credentialsAr : d.credentialsEn}</p>
            </div>
            {(ar ? d.scheduleAr : d.scheduleEn) && (
              <div>
                <h2 className="font-semibold text-plum">{t("schedule")}</h2>
                <p className="mt-1 text-muted">{ar ? d.scheduleAr : d.scheduleEn}</p>
              </div>
            )}
          </div>
        </Container>
      </Section>
    </>
  );
}
