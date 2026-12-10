import { useTranslations } from "next-intl";

/** Text-logo marquee. Pauses on hover, static with reduced motion. */
export function PartnerMarquee({ names }: { names: string[] }) {
  const t = useTranslations("partners");
  const list = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center gap-3 pe-3" aria-hidden={hidden || undefined}>
      {names.map((n) => (
        <li key={n} className="whitespace-nowrap rounded-full bg-white/80 px-6 py-3 text-lg font-semibold text-plum ring-1 ring-line" lang="en" dir="ltr">
          {n}
        </li>
      ))}
    </ul>
  );
  return (
    <div className="marquee overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]" role="region" aria-label={t("marqueeLabel")}>
      <div className="marquee-track flex w-max">
        {list(false)}
        {list(true)}
      </div>
    </div>
  );
}
