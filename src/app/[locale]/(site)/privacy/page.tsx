import { getLocale, getTranslations } from "next-intl/server";
import { PageHeader } from "@/components/page-header";
import { Container, Section } from "@/components/ui/primitives";
import { LEGAL_UPDATED, PRIVACY } from "@/content/legal";
import { formatDate } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata() {
  const t = await getTranslations("meta");
  return pageMetadata({ path: "/privacy", title: t("privacy") });
}

export default async function LegalPage() {
  const t = await getTranslations("meta");
  const tl = await getTranslations("legal");
  const locale = (await getLocale()) as "ar" | "en";
  return (
    <>
      <PageHeader title={t("privacy")} crumbs={[{ name: t("privacy"), path: "/privacy" }]}>
        <p className="mt-4 inline-flex rounded-full bg-champagne-200 px-3 py-1 text-xs font-semibold text-plum" role="note">
          {tl("draft")}
        </p>
      </PageHeader>
      <Section className="pt-6 sm:pt-8 lg:pt-10">
        <Container className="max-w-3xl">
          <p className="text-sm text-muted">{tl("updated", { date: formatDate(LEGAL_UPDATED, locale) })}</p>
          <div className="mt-6 space-y-8">
            {PRIVACY[locale].map((b) => (
              <section key={b.h}>
                <h2 className="text-xl font-semibold text-plum">{b.h}</h2>
                {b.p.map((p) => (
                  <p key={p} className="mt-2 text-ink/80">
                    {p}
                  </p>
                ))}
              </section>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
