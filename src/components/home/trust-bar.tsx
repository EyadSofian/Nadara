import { Building2, CalendarHeart, LayoutGrid, Stethoscope } from "lucide-react";
import { useTranslations } from "next-intl";

/** Factual items only — no patient counts, ratings or invented statistics. */
export function TrustBar() {
  const t = useTranslations("home.trust");
  const items = [
    { Icon: Building2, title: t("branches"), sub: t("branchesSub") },
    { Icon: LayoutGrid, title: t("specialties"), sub: t("specialtiesSub") },
    { Icon: CalendarHeart, title: t("anniversary"), sub: t("anniversarySub") },
    { Icon: Stethoscope, title: t("assessment"), sub: t("assessmentSub") },
  ];
  return (
    <div className="relative z-10 mx-auto -mt-6 max-w-[1180px] px-2 sm:-mt-10">
      <h2 className="sr-only">{t("label")}</h2>
      <ul className="glass glass-sheen grid grid-cols-2 gap-px overflow-hidden rounded-[1.5rem] lg:grid-cols-4">
        {items.map(({ Icon, title, sub }) => (
          <li key={title} className="flex items-center gap-3 p-4 sm:p-5">
            <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-white text-pink-600 ring-1 ring-line">
              <Icon className="size-5" aria-hidden="true" />
            </span>
            <span className="min-w-0">
              <span className="block font-semibold leading-snug text-plum">{title}</span>
              <span className="block text-xs leading-snug text-muted sm:text-sm">{sub}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
