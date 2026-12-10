import { getImageProps } from "next/image";
import { ArrowLeft, ArrowRight, CalendarHeart, MapPin } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { ButtonLink, LiquidCurve } from "@/components/ui/primitives";
import { TrustBar } from "./trust-bar";

export function Hero() {
  const t = useTranslations("home");
  const tc = useTranslations("common");
  const locale = useLocale();
  const ar = locale === "ar";
  const Arrow = ar ? ArrowLeft : ArrowRight;

  const common = { alt: "", sizes: "(min-width: 1024px) 100vw, 100vw", priority: true, quality: 75 } as const;
  const {
    props: { srcSet: desktop },
  } = getImageProps({ ...common, src: "/images/hero/hero-desktop.webp", width: 1672, height: 941 });
  const {
    props: { srcSet: _m, ...mobile },
  } = getImageProps({ ...common, src: "/images/hero/hero-mobile.webp", width: 970, height: 941, sizes: "100vw" });

  return (
    <section aria-labelledby="hero-title" className="relative px-3 pt-4 sm:px-5">
      <div className="relative mx-auto max-w-[1320px] overflow-hidden rounded-[var(--radius-hero)] bg-blush shadow-soft">
        {/* Image: AI-generated illustrative visual (disclosed below). Copy is live HTML. */}
        <figure className={`relative h-[22rem] xs:h-[26rem] sm:h-[30rem] lg:absolute lg:inset-y-0 lg:h-auto ${ar ? "lg:inset-x-0" : "lg:end-0 lg:w-[64%]"}`}>
          <picture>
            <source media="(min-width: 1024px)" srcSet={desktop} sizes={ar ? "100vw" : "64vw"} />
            <source media="(max-width: 1023px)" srcSet={_m} sizes="100vw" />
            <img {...mobile} alt="" className={`size-full object-cover ${ar ? "object-[30%_30%] lg:object-[20%_30%]" : "object-[40%_30%] lg:object-[24%_30%]"}`} fetchPriority="high" />
          </picture>
          <figcaption className="absolute bottom-3 start-3 max-w-[19rem] rounded-full bg-white/75 px-3 py-1 text-[0.6875rem] leading-4 text-muted backdrop-blur lg:bottom-auto lg:top-5 lg:start-auto lg:end-5">
            {tc("aiDisclosure")}
          </figcaption>
        </figure>

        {/* Scrim for contrast on large screens */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 hidden lg:block ${
            ar
              ? "bg-[linear-gradient(270deg,rgba(250,245,242,0.97)_0%,rgba(250,245,242,0.9)_38%,rgba(250,245,242,0.35)_58%,rgba(250,245,242,0)_72%)]"
              : "bg-[linear-gradient(90deg,rgba(250,245,242,1)_0%,rgba(250,245,242,1)_34%,rgba(250,245,242,0.7)_42%,rgba(250,245,242,0)_56%)]"
          }`}
        />

        <div className="relative grid lg:min-h-[clamp(620px,78vh,720px)] lg:grid-cols-12">
          <div className="relative z-10 flex flex-col justify-center px-6 pb-10 pt-8 sm:px-10 lg:col-span-6 lg:px-14 lg:py-20">
            <p className="eyebrow">{t("eyebrow")}</p>
            <h1 id="hero-title" className="mt-4 text-[2rem] font-bold leading-[1.2] text-plum xs:text-[2.25rem] sm:text-5xl lg:text-[3.25rem] xl:text-[3.75rem]">
              {t("heroTitle")}
            </h1>
            <p className="mt-5 max-w-xl text-base text-ink/80 sm:text-lg">{t("heroBody")}</p>
            <div className="mt-8 flex flex-col gap-3 xs:flex-row">
              <ButtonLink href="/booking" size="lg" className="whitespace-nowrap">
                <CalendarHeart className="size-5" aria-hidden="true" />
                {tc("requestConsultation")}
              </ButtonLink>
              <ButtonLink href="/services" variant="secondary" size="lg" className="whitespace-nowrap">
                {tc("exploreServices")}
                <Arrow className="size-4" aria-hidden="true" />
              </ButtonLink>
            </div>
            <p className="mt-6 inline-flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted">
              <MapPin className="size-4 text-pink-600" aria-hidden="true" />
              {tc("city")} — {ar ? "المشاية · المحطة" : "El Mashaya · El Mahatta"}
              <span className="rounded-full bg-white/80 px-2.5 py-0.5 text-xs font-semibold text-burgundy ring-1 ring-line">{tc("anniversaryBadge")}</span>
            </p>
          </div>
        </div>
        <LiquidCurve className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-28 w-full lg:block" />
      </div>
      <TrustBar />
    </section>
  );
}
