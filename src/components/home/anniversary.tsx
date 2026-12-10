import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { CLINIC, getEvents } from "@/lib/data/clinic";
import { GALLERY } from "@/content/gallery";
import { formatDate } from "@/lib/format";
import { Container, ExternalLink, Section, SectionHeading } from "@/components/ui/primitives";

export function Timeline({ headingLevel = "h3" }: { headingLevel?: "h2" | "h3" }) {
  const locale = useLocale() as "ar" | "en";
  const H = headingLevel;
  return (
    <ol className="relative grid gap-4 md:grid-cols-4">
      {getEvents().map((e, i) => (
        <li key={e.date + i} className="relative rounded-3xl bg-white p-5 ring-1 ring-line">
          <span className="text-xs font-semibold text-pink-600">
            <time dateTime={e.date}>{formatDate(e.date, locale)}</time>
          </span>
          <H className="mt-2 font-semibold leading-snug text-plum">{locale === "ar" ? e.ar : e.en}</H>
        </li>
      ))}
    </ol>
  );
}

export function Gallery({ limit }: { limit?: number }) {
  const t = useTranslations("common");
  const ar = useLocale() === "ar";
  const photos = limit ? GALLERY.slice(0, limit) : GALLERY;
  return (
    <ul className="snap-row -mx-5 flex gap-4 overflow-x-auto px-5 pb-4 sm:-mx-8 sm:px-8" tabIndex={0} aria-label={t("authenticPhoto")}>
      {photos.map((p) => (
        <li key={p.src} className="w-56 shrink-0 sm:w-64">
          <figure>
            <div className="overflow-hidden rounded-3xl ring-1 ring-line">
              <Image src={p.src} alt="" width={p.width} height={p.height} sizes="256px" className="aspect-[9/14] w-full object-cover" loading="lazy" />
            </div>
            <figcaption className="mt-2 line-clamp-2 text-xs text-muted">{ar ? p.altAr : p.altEn}</figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}

export function Anniversary() {
  const t = useTranslations("home");
  const tc = useTranslations("common");
  return (
    <Section aria-labelledby="anniversary-title">
      <Container>
        <div data-reveal>
          <SectionHeading
            id="anniversary-title"
            eyebrow={t("anniversaryEyebrow")}
            title={t("anniversaryTitle")}
            body={t("anniversaryBody")}
            action={
              <ExternalLink href={CLINIC.brand.social.anniversary} className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-4 font-semibold text-pink-600 ring-1 ring-line hover:bg-blush" srNote={tc("newWindow")}>
                {t("anniversaryLink")}
                <ArrowUpRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
              </ExternalLink>
            }
          />
        </div>
        <div className="mt-10" data-reveal>
          <Timeline />
        </div>
        <h3 className="mt-12 text-lg font-semibold text-plum">{t("galleryTitle")}</h3>
        <p className="mt-1 text-sm text-muted">{tc("authenticPhoto")}</p>
        <div className="mt-5">
          <Gallery />
        </div>
      </Container>
    </Section>
  );
}
