"use client";

import { useTranslations } from "next-intl";

export default function ErrorBoundary({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const t = useTranslations("error");
  return (
    <section className="mx-auto grid min-h-[50vh] max-w-lg place-items-center px-5 py-20 text-center" role="alert">
      <div>
        <h1 className="text-2xl font-semibold text-plum">{t("title")}</h1>
        <p className="mt-3 text-muted">{t("body")}</p>
        <button onClick={reset} className="mt-6 min-h-11 rounded-full bg-plum px-6 font-semibold text-white">
          {t("retry")}
        </button>
      </div>
    </section>
  );
}
