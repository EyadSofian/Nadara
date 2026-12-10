"use client";

import Script from "next/script";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";

const KEY = "nadara:analytics-consent";

/**
 * Consent-gated, aggregate analytics. Only rendered when NEXT_PUBLIC_GA_ID is set.
 * Sends page views with IP anonymisation, no ad signals, no form or health data.
 */
export function ConsentBanner({ gaId }: { gaId: string }) {
  const t = useTranslations("consent");
  const [state, setState] = useState<"unknown" | "granted" | "denied" | null>(null);

  useEffect(() => {
    let stored: string | null = null;
    try {
      stored = localStorage.getItem(KEY);
    } catch {}
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reading browser-only storage after mount
    setState(stored === "granted" || stored === "denied" ? stored : "unknown");
  }, []);

  const decide = (v: "granted" | "denied") => {
    try {
      localStorage.setItem(KEY, v);
    } catch {}
    setState(v);
  };

  return (
    <>
      {state === "granted" && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`} strategy="afterInteractive" />
          <Script id="ga-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config',${JSON.stringify(gaId)},{anonymize_ip:true,allow_google_signals:false,allow_ad_personalization_signals:false});`}
          </Script>
        </>
      )}
      {state === "unknown" && (
        <div role="dialog" aria-labelledby="consent-title" className="glass-strong fixed inset-x-3 bottom-24 z-50 mx-auto max-w-lg rounded-3xl p-5 shadow-lift lg:bottom-6">
          <h2 id="consent-title" className="font-semibold text-plum">
            {t("title")}
          </h2>
          <p className="mt-1 text-sm text-muted">{t("body")}</p>
          <div className="mt-4 flex gap-2">
            <button onClick={() => decide("granted")} className="min-h-11 rounded-full bg-plum px-5 text-sm font-semibold text-white">
              {t("accept")}
            </button>
            <button onClick={() => decide("denied")} className="min-h-11 rounded-full px-5 text-sm font-semibold text-plum ring-1 ring-line">
              {t("decline")}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
