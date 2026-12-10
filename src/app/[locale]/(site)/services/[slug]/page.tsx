import Image from "next/image";
import { notFound } from "next/navigation";
import { CalendarHeart, Cpu, Info, MapPin, MessageCircleQuestion } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { PageHeader } from "@/components/page-header";
import { ButtonLink, Container, Section } from "@/components/ui/primitives";
import { PriceGroupCard } from "@/components/offers/price-group";
import { FaqList } from "@/components/faq-list";
import { SPECIALTY_ICONS, SPECIALTY_IMAGES } from "@/content/specialty-meta";
import { techForSpecialty } from "@/content/technology";
import { CLINIC, getBranches, getSpecialties, getSpecialty } from "@/lib/data/clinic";
import { getPriceGroupsForSpecialty } from "@/lib/data/prices";
import { pageMetadata } from "@/lib/seo";
import { Link } from "@/i18n/navigation";

export function generateStaticParams() {
  return getSpecialties().map((s) => ({ slug: s.id }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps<"/[locale]/services/[slug]">) {
  const { slug } = await params;
  const s = getSpecialty(slug);
  if (!s) return {};
  const ar = (await getLocale()) === "ar";
  return pageMetadata({ path: `/services/${slug}`, title: ar ? s.nameAr : s.nameEn, description: ar ? s.descriptionAr : s.descriptionEn });
}

export default async function ServicePage({ params }: PageProps<"/[locale]/services/[slug]">) {
  const { slug } = await params;
  const s = getSpecialty(slug);
  if (!s) notFound();
  const locale = (await getLocale()) as "ar" | "en";
  const ar = locale === "ar";
  const t = await getTranslations("services");
  const to = await getTranslations("offers");
  const tc = await getTranslations("common");
  const tf = await getTranslations("faq");
  const groups = getPriceGroupsForSpecialty(s.id);
  const branches = getBranches();
  const tech = techForSpecialty(s.id);
  const Icon = SPECIALTY_ICONS[s.id];
  const img = SPECIALTY_IMAGES[s.id];
  const faqs = (tf.raw("items") as { q: string; a: string }[]).filter((_, i) => [0, 1, 2].includes(i));
  const name = ar ? s.nameAr : s.nameEn;

  return (
    <>
      <PageHeader title={name} intro={ar ? s.descriptionAr : s.descriptionEn} eyebrow={t("title")} crumbs={[{ name: t("title"), path: "/services" }, { name, path: `/services/${s.id}` }]}>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href={{ pathname: "/booking", query: { service: s.id } }} size="lg">
            <CalendarHeart className="size-5" aria-hidden="true" />
            {t("bookThis")}
          </ButtonLink>
          {groups.length > 0 && (
            <ButtonLink href={{ pathname: "/offers", query: { specialty: s.id } }} variant="secondary" size="lg">
              {t("priceLink")}
            </ButtonLink>
          )}
        </div>
      </PageHeader>

      <Section className="pt-6 sm:pt-8 lg:pt-10">
        <Container className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-8">
            {img && (
              <figure className="relative aspect-[3/2] overflow-hidden rounded-[var(--radius-panel)] bg-blush ring-1 ring-line sm:aspect-[21/9]">
                <Image src={img} alt="" fill priority sizes="(min-width: 1024px) 860px, 100vw" className="object-cover" />
                <figcaption className="absolute bottom-3 end-3 rounded-full bg-white/85 px-3 py-1 text-xs font-medium text-ink/80 backdrop-blur">{tc("aiIllustration")}</figcaption>
              </figure>
            )}
            <section aria-labelledby="what">
              <h2 id="what" className="flex items-center gap-3 text-2xl font-semibold text-plum">
                <span className="grid size-11 place-items-center rounded-2xl bg-white text-burgundy ring-1 ring-line">{Icon && <Icon className="size-5" aria-hidden="true" />}</span>
                {t("whatItIs")}
              </h2>
              <p className="mt-4 text-lg text-ink/80">{ar ? s.descriptionAr : s.descriptionEn}</p>
              <p className="mt-3 flex items-start gap-2 rounded-2xl bg-blush/70 p-4 text-sm text-plum" role="note">
                <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                {ar ? CLINIC.medical_disclaimer.ar : CLINIC.medical_disclaimer.en}
              </p>
            </section>

            <section aria-labelledby="options">
              <h2 id="options" className="text-2xl font-semibold text-plum">
                {t("options")}
              </h2>
              {groups.length === 0 ? (
                <p className="mt-4 rounded-3xl bg-white p-6 text-muted ring-1 ring-line">{t("noPrices")}</p>
              ) : (
                <>
                  <p className="mt-3 text-sm text-muted">{to("notice")}</p>
                  <div className="mt-6 space-y-6">
                    {groups.map((g) => (
                      <PriceGroupCard key={g.id} group={g} branches={branches} />
                    ))}
                  </div>
                  <p className="mt-4 text-sm text-muted">{to("consultNote")}</p>
                </>
              )}
            </section>

            <section aria-labelledby="faq-s">
              <h2 id="faq-s" className="text-2xl font-semibold text-plum">
                {t("faqTitle")}
              </h2>
              <div className="mt-6">
                <FaqList items={faqs} />
              </div>
            </section>
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <section aria-labelledby="discuss" className="rounded-[var(--radius-panel)] bg-white p-6 ring-1 ring-line">
              <h2 id="discuss" className="flex items-center gap-2 text-lg font-semibold text-plum">
                <MessageCircleQuestion className="size-5 text-pink-600" aria-hidden="true" />
                {t("discuss")}
              </h2>
              <ul className="mt-4 list-disc space-y-2 ps-5 text-sm text-ink/80">
                {(t.raw("discussItems") as string[]).map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </section>
            {tech.length > 0 && (
              <section aria-labelledby="tech" className="rounded-[var(--radius-panel)] bg-white p-6 ring-1 ring-line">
                <h2 id="tech" className="text-lg font-semibold text-plum">
                  {t("technology")}
                </h2>
                <ul className="mt-4 space-y-3">
                  {tech.map((x) => (
                    <li key={x.id} className="flex items-center gap-3">
                      <span className="grid size-12 shrink-0 place-items-center overflow-hidden rounded-xl bg-ivory ring-1 ring-line">
                        {x.image ? <Image src={x.image} alt="" width={48} height={48} className="max-h-11 w-auto object-contain mix-blend-multiply" /> : <Cpu className="size-5 text-burgundy" aria-hidden="true" />}
                      </span>
                      <span>
                        <Link href={`/technology#${x.id}`} className="font-semibold text-plum hover:underline">
                          {x.name}
                        </Link>
                        <span className="block text-xs text-muted">{ar ? x.categoryAr : x.categoryEn}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </section>
            )}
            <section aria-labelledby="avail" className="glass glass-sheen rounded-[var(--radius-panel)] p-6">
              <h2 id="avail" className="flex items-center gap-2 text-lg font-semibold text-plum">
                <MapPin className="size-5 text-pink-600" aria-hidden="true" />
                {t("availability")}
              </h2>
              <p className="mt-2 text-sm text-muted">{t("availabilityBody")}</p>
              <ul className="mt-4 space-y-2">
                {branches.map((b) => (
                  <li key={b.id}>
                    <a href={`tel:${b.tel}`} className="flex min-h-11 items-center justify-between gap-3 rounded-2xl bg-white px-4 text-sm ring-1 ring-line hover:ring-plum/40">
                      <span className="font-semibold text-plum">{ar ? b.nameAr : b.nameEn}</span>
                      <span dir="ltr" className="tabular text-muted">
                        {b.mobile}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-xs text-muted">{tc("confirmAvailability")}</p>
            </section>
          </aside>
        </Container>
      </Section>
    </>
  );
}
