"use client";

import { Pause, Play } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

/** Accessible text-logo marquee: pause control, pauses on hover/focus, static with reduced motion. */
export function PartnerMarquee({ names }: { names: string[] }) {
  const t = useTranslations("partners");
  const [paused, setPaused] = useState(false);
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
    <div className="relative">
      <div className="marquee overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]" data-paused={paused} role="region" aria-label={t("marqueeLabel")}>
        <div className="marquee-track flex w-max">
          {list(false)}
          {list(true)}
        </div>
      </div>
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-pressed={paused}
        className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-semibold text-plum ring-1 ring-line hover:bg-blush motion-reduce:hidden"
      >
        {paused ? <Play className="size-4" aria-hidden="true" /> : <Pause className="size-4" aria-hidden="true" />}
        {paused ? t("play") : t("pause")}
      </button>
    </div>
  );
}
