import Image from "next/image";
import { Cpu } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { PageHeader } from "@/components/page-header";
import { Container, Section } from "@/components/ui/primitives";
import { CtaBand } from "@/components/home/faq-cta";
import { TECHNOLOGIES } from "@/content/technology";
import { getPriceGroups } from "@/lib/data/prices";
import { pageMetadata } from "@/lib/seo";
import { Link } from "@/i18n/navigation";

export async function generateMetadata() {
  const t = await getTranslations("meta");
  const tt = await getTranslations("technology");
  return pageMetadata({ path: "/technology", title: t("technology"), description: tt("intro") });
}

export default async function TechnologyPage() {
  const t = await getTranslations("technology");
  const tc = await getTranslations("common");
  const ar = (await getLocale()) === "ar";
  const groups = getPriceGroups();
  return (
    <>
      <PageHeader title={t("title")} intro={t("intro")} crumbs={[{ name: t("title"), path: "/technology" }]} />
      <Section className="pt-6 sm:pt-8 lg:pt-10">
        <Container>
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {TECHNOLOGIES.map((x) => (
              <li key={x.id} id={x.id} className="scroll-mt-28">
                <article className="flex h-full gap-5 rounded-[var(--radius-panel)] bg-white p-5 ring-1 ring-line">
                  <figure className="grid h-36 w-28 shrink-0 place-items-center overflow-hidden rounded-2xl bg-ivory ring-1 ring-line">
                    {x.image ? (
                      <Image src={x.image} alt={`${x.name} — ${tc("posterCropDisclosure")}`} width={112} height={144} className="max-h-32 w-auto object-contain mix-blend-multiply" />
                    ) : (
                      <span className="flex flex-col items-center gap-2 p-2 text-center text-[0.6875rem] text-muted">
                        <Cpu className="size-8 text-burgundy/70" aria-hidden="true" />
                        {t("noImage")}
                      </span>
                    )}
                  </figure>
                  <div className="min-w-0">
                    <h2 className="text-lg font-semibold text-plum" lang="en" dir="ltr" style={{ textAlign: ar ? "right" : "left" }}>
                      {x.name}
                    </h2>
                    {ar && <p className="text-sm text-muted">{x.nameAr}</p>}
                    <p className="mt-2 inline-flex rounded-full bg-blush px-3 py-1 text-xs font-semibold text-burgundy">{ar ? x.categoryAr : x.categoryEn}</p>
                    <p className="mt-3 text-xs font-semibold text-muted">{t("usedIn")}</p>
                    <ul className="mt-1 flex flex-wrap gap-1.5">
                      {x.groupIds.map((gid) => {
                        const g = groups.find((gg) => gg.id === gid);
                        if (!g) return null;
                        return (
                          <li key={gid}>
                            <Link href={{ pathname: "/offers", query: { group: gid } }} className="inline-flex min-h-8 items-center rounded-full px-2.5 text-xs text-plum ring-1 ring-line hover:ring-pink-600">
                              {ar ? g.nameAr : g.nameEn}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </article>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-xs text-muted">{tc("posterCropDisclosure")}</p>
        </Container>
      </Section>
      <CtaBand />
    </>
  );
}
