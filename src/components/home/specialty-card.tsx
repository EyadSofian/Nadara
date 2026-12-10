import { ArrowLeft, ArrowRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import Image from "next/image";
import { SPECIALTY_ICONS, SPECIALTY_IMAGES, SPECIALTY_TINTS } from "@/content/specialty-meta";
import type { Specialty } from "@/lib/data/types";

export function SpecialtyCard({ s, headingLevel = "h3" }: { s: Specialty; headingLevel?: "h2" | "h3" }) {
  const locale = useLocale();
  const t = useTranslations("common");
  const ar = locale === "ar";
  const Icon = SPECIALTY_ICONS[s.id];
  const [a, b] = SPECIALTY_TINTS[s.id] ?? ["#f7ebef", "#faf5f2"];
  const Arrow = ar ? ArrowLeft : ArrowRight;
  const H = headingLevel;
  const img = SPECIALTY_IMAGES[s.id];
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[var(--radius-panel)] bg-white ring-1 ring-line transition-[box-shadow,transform] duration-300 hover:-translate-y-1 hover:shadow-lift motion-reduce:hover:translate-y-0">
      {img ? (
        <div className="relative h-44 overflow-hidden bg-blush">
          <Image src={img} alt="" fill sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:group-hover:scale-100" />
          <span className="absolute start-4 top-4 grid size-12 place-items-center rounded-2xl bg-white/85 text-burgundy shadow-soft ring-1 ring-white backdrop-blur" aria-hidden="true">
            {Icon && <Icon className="size-6" strokeWidth={1.6} />}
          </span>
          <span className="absolute bottom-3 end-3 rounded-full bg-white/85 px-2.5 py-1 text-[0.6875rem] font-medium text-ink/80 backdrop-blur">{t("aiIllustration")}</span>
        </div>
      ) : (
        <div className="relative h-32 overflow-hidden" style={{ background: `linear-gradient(135deg, ${a}, ${b})` }} aria-hidden="true">
          <svg viewBox="0 0 400 130" preserveAspectRatio="none" className="absolute inset-0 size-full">
            <path d="M0 90 C 90 40, 170 130, 260 80 S 380 40, 400 60 L400 130 L0 130Z" fill="#fff" fillOpacity="0.55" />
            <path d="M0 105 C 110 70, 200 140, 300 95 S 390 80, 400 85" fill="none" stroke="#E90069" strokeOpacity="0.25" strokeWidth="1.5" />
          </svg>
          <span className="absolute start-5 top-5 grid size-14 place-items-center rounded-2xl bg-white/85 text-burgundy shadow-soft ring-1 ring-white backdrop-blur transition-transform duration-300 group-hover:scale-105 motion-reduce:group-hover:scale-100">
            {Icon && <Icon className="size-7" strokeWidth={1.6} />}
          </span>
        </div>
      )}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <H className="text-lg font-semibold text-plum">
          <Link href={`/services/${s.id}`} className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none">
            {ar ? s.nameAr : s.nameEn}
          </Link>
        </H>
        <p className="mt-2 flex-1 text-sm text-muted">{ar ? s.descriptionAr : s.descriptionEn}</p>
        <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-pink-600" aria-hidden="true">
          {t("details")}
          <Arrow className="size-4 transition-transform duration-200 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
        </span>
      </div>
      <span className="pointer-events-none absolute inset-0 rounded-[inherit] ring-pink-600 group-has-[:focus-visible]:ring-[3px]" aria-hidden="true" />
    </article>
  );
}
