import { Phone } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { PageHeader } from "@/components/page-header";
import { Container, Section } from "@/components/ui/primitives";
import { BookingForm, type ServiceOption } from "@/components/booking/booking-form";
import { getBranches, getSpecialties } from "@/lib/data/clinic";
import { getPriceGroups } from "@/lib/data/prices";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata() {
  const t = await getTranslations("meta");
  const tb = await getTranslations("booking");
  return pageMetadata({ path: "/booking", title: t("booking"), description: tb("intro") });
}

export default async function BookingPage() {
  const t = await getTranslations("booking");
  const ar = (await getLocale()) === "ar";
  const branches = getBranches();
  const groups = getPriceGroups();
  const services: ServiceOption[] = getSpecialties().flatMap((s) => {
    const label = ar ? s.nameAr : s.nameEn;
    return [
      { id: s.id, label, group: label },
      ...groups.filter((g) => g.specialtyId === s.id).map((g) => ({ id: g.id, label: ar ? g.nameAr : g.nameEn, group: label })),
    ];
  });
  return (
    <>
      <PageHeader title={t("title")} intro={t("intro")} crumbs={[{ name: t("title"), path: "/booking" }]} />
      <Section className="pt-6 sm:pt-8 lg:pt-10">
        <Container className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <BookingForm branches={branches} services={services} />
            <noscript>
              <div className="mt-6 rounded-3xl bg-white p-6 ring-1 ring-line">
                <p className="font-semibold text-plum">{t("noJs")}</p>
                <ul className="mt-3 space-y-2">
                  {branches.map((b) => (
                    <li key={b.id}>
                      <a href={`tel:${b.tel}`} className="font-semibold text-pink-600">
                        {ar ? b.nameAr : b.nameEn}: <span dir="ltr">{b.mobile}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </noscript>
          </div>
          <aside className="lg:col-span-4">
            <div className="glass glass-sheen rounded-[var(--radius-panel)] p-6 lg:sticky lg:top-28">
              <h2 className="text-lg font-semibold text-plum">{t("howTitle")}</h2>
              <ol className="mt-4 space-y-4">
                {(["how1", "how2", "how3"] as const).map((k, i) => (
                  <li key={k} className="flex gap-3">
                    <span className="grid size-8 shrink-0 place-items-center rounded-full bg-plum text-sm font-bold text-white">{i + 1}</span>
                    <span className="text-sm text-ink/80">{t(k)}</span>
                  </li>
                ))}
              </ol>
              <div className="mt-6 space-y-2 border-t border-line pt-5">
                {branches.map((b) => (
                  <a key={b.id} href={`tel:${b.tel}`} className="flex min-h-11 items-center justify-between gap-3 rounded-2xl bg-white px-4 text-sm ring-1 ring-line hover:ring-plum/40">
                    <span className="font-semibold text-plum">{ar ? b.nameAr : b.nameEn}</span>
                    <span className="inline-flex items-center gap-1.5 text-muted">
                      <Phone className="size-4" aria-hidden="true" />
                      <span dir="ltr">{b.mobile}</span>
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </aside>
        </Container>
      </Section>
    </>
  );
}
