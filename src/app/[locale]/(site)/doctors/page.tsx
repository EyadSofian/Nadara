import Image from "next/image";
import { UserRound } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { PageHeader } from "@/components/page-header";
import { Container, Section } from "@/components/ui/primitives";
import { BranchCard } from "@/components/branch-card";
import { getBranches, getDoctors, getSpecialties } from "@/lib/data/clinic";
import { pageMetadata } from "@/lib/seo";
import { Link } from "@/i18n/navigation";

export async function generateMetadata() {
  const t = await getTranslations("meta");
  const td = await getTranslations("doctors");
  return pageMetadata({ path: "/doctors", title: t("doctors"), description: td("intro") });
}

export default async function DoctorsPage() {
  const t = await getTranslations("doctors");
  const ar = (await getLocale()) === "ar";
  const doctors = getDoctors();
  const specialties = getSpecialties();
  return (
    <>
      <PageHeader title={t("title")} intro={t("intro")} crumbs={[{ name: t("title"), path: "/doctors" }]} />
      <Section className="pt-6 sm:pt-8 lg:pt-10">
        <Container>
          {doctors.length === 0 ? (
            <>
              <div className="flex flex-col items-center rounded-[var(--radius-panel)] bg-white px-6 py-14 text-center ring-1 ring-line" data-testid="doctors-empty">
                <span className="grid size-16 place-items-center rounded-2xl bg-blush text-burgundy">
                  <UserRound className="size-8" aria-hidden="true" />
                </span>
                <h2 className="mt-5 text-2xl font-semibold text-plum">{t("empty")}</h2>
                <p className="mt-2 max-w-xl text-muted">{t("emptyBody")}</p>
              </div>
              <div className="mt-8 grid gap-6 lg:grid-cols-2">
                {getBranches().map((b) => (
                  <BranchCard key={b.id} b={b} />
                ))}
              </div>
            </>
          ) : (
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {doctors.map((d) => (
                <li key={d.slug}>
                  <article className="overflow-hidden rounded-[var(--radius-panel)] bg-white ring-1 ring-line">
                    {d.photo && <Image src={d.photo} alt={ar ? d.nameAr : d.nameEn} width={480} height={560} className="aspect-[6/7] w-full object-cover" />}
                    <div className="p-5">
                      <h2 className="text-lg font-semibold text-plum">
                        <Link href={`/doctors/${d.slug}`}>{ar ? d.nameAr : d.nameEn}</Link>
                      </h2>
                      <p className="text-sm text-muted">{ar ? d.titleAr : d.titleEn}</p>
                      <p className="mt-2 text-xs text-muted">
                        {d.specialtyIds.map((id) => specialties.find((s) => s.id === id)).filter(Boolean).map((s) => (ar ? s!.nameAr : s!.nameEn)).join(" · ")}
                      </p>
                    </div>
                  </article>
                </li>
              ))}
            </ul>
          )}
        </Container>
      </Section>
    </>
  );
}
