"use client";

import { AlertCircle, CalendarCheck, MessageCircle, Pencil, Phone } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { buildWhatsAppText, dateBounds, validateRequest, whatsAppHref, type RequestErrors, type TimeWindow } from "@/lib/booking";
import { formatDate } from "@/lib/format";
import { usePreferredBranch } from "@/lib/preferred-branch";
import type { Branch } from "@/lib/data/types";

export interface ServiceOption {
  id: string;
  label: string;
  group: string;
}

type Ready = { branch: Branch; serviceLabel?: string; dateLabel?: string; timeLabel?: string };

export function BookingForm({ branches, services }: { branches: Branch[]; services: ServiceOption[] }) {
  const t = useTranslations("booking");
  const tc = useTranslations("common");
  const locale = useLocale() as "ar" | "en";
  const ar = locale === "ar";
  const preferred = usePreferredBranch();
  const [branch, setBranch] = useState("");
  const [service, setService] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState<TimeWindow>("any");
  const [errors, setErrors] = useState<RequestErrors>({});
  const [ready, setReady] = useState<Ready | null>(null);
  const [bounds, setBounds] = useState<{ min: string; max: string } | null>(null);
  const errorRef = useRef<HTMLDivElement>(null);
  const readyRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const sp = new URLSearchParams(window.location.search);
    /* eslint-disable react-hooks/set-state-in-effect -- sync with URL/browser-only values after hydration */
    setBounds(dateBounds());
    const qb = sp.get("branch");
    if (qb && branches.some((b) => b.id === qb)) setBranch(qb);
    const qs = sp.get("service");
    if (qs && services.some((s) => s.id === qs)) setService(qs);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, [branches, services]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- default to the visitor's saved branch
    if (!branch && preferred && branches.some((b) => b.id === preferred)) setBranch(preferred);
  }, [preferred, branch, branches]);

  const timeLabels: Record<TimeWindow, string> = { any: t("timeAny"), morning: t("timeMorning"), afternoon: t("timeAfternoon"), evening: t("timeEvening") };

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const res = validateRequest({ branch, service, date, time }, branches.map((b) => b.id), services.map((s) => s.id));
    if (!res.ok) {
      setErrors(res.errors);
      requestAnimationFrame(() => errorRef.current?.focus());
      return;
    }
    setErrors({});
    const b = branches.find((x) => x.id === res.value.branch)!;
    setReady({
      branch: b,
      serviceLabel: services.find((s) => s.id === res.value.service)?.label,
      dateLabel: res.value.date ? formatDate(res.value.date, locale) : undefined,
      timeLabel: res.value.time !== "any" ? timeLabels[res.value.time] : undefined,
    });
    requestAnimationFrame(() => readyRef.current?.focus());
  }

  const errorKeys = (Object.keys(errors) as (keyof RequestErrors)[]).filter((k) => errors[k]);
  const fieldCls = "mt-2 block min-h-12 w-full rounded-2xl border bg-white px-4 text-base text-ink focus:border-pink-600 focus:outline-none aria-[invalid=true]:border-pink-600";
  const labelCls = "block font-semibold text-plum";

  if (ready) {
    const branchName = ar ? ready.branch.nameAr : ready.branch.nameEn;
    const text = buildWhatsAppText({ locale, branchName, serviceName: ready.serviceLabel, dateLabel: ready.dateLabel, timeLabel: ready.timeLabel });
    return (
      <section aria-labelledby="ready-title" className="glass glass-sheen rounded-[var(--radius-panel)] p-6 sm:p-8" data-testid="booking-ready">
        <span className="grid size-12 place-items-center rounded-2xl bg-white text-pink-600 ring-1 ring-line">
          <CalendarCheck className="size-6" aria-hidden="true" />
        </span>
        <h2 id="ready-title" ref={readyRef} tabIndex={-1} className="mt-4 text-2xl font-semibold text-plum outline-none">
          {t("readyTitle", { branch: branchName })}
        </h2>
        <p className="mt-2 text-ink/80">{t("readyBody")}</p>
        <div className="mt-6 rounded-2xl bg-white p-5 ring-1 ring-line">
          <h3 className="text-sm font-semibold text-muted">{t("summary")}</h3>
          <dl className="mt-3 grid gap-3 sm:grid-cols-2">
            <div>
              <dt className="text-xs text-muted">{t("branch")}</dt>
              <dd className="font-medium">{branchName}</dd>
            </div>
            <div>
              <dt className="text-xs text-muted">{t("service")}</dt>
              <dd className="font-medium">{ready.serviceLabel ?? t("serviceNone")}</dd>
            </div>
            <div>
              <dt className="text-xs text-muted">{t("date")}</dt>
              <dd className="font-medium">{ready.dateLabel ?? "—"}</dd>
            </div>
            <div>
              <dt className="text-xs text-muted">{t("time")}</dt>
              <dd className="font-medium">{ready.timeLabel ?? t("timeAny")}</dd>
            </div>
          </dl>
        </div>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {ready.branch.whatsappUrl ? (
            <a href={whatsAppHref(ready.branch.whatsappUrl, text)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-pink-600 px-5 font-semibold text-white hover:bg-burgundy" data-testid="booking-whatsapp">
              <MessageCircle className="size-5" aria-hidden="true" />
              {t("sendWhatsapp")}
              <span className="sr-only">{tc("newWindow")}</span>
            </a>
          ) : (
            <p className="rounded-2xl bg-blush p-3 text-sm text-plum">{t("whatsappUnavailable")}</p>
          )}
          <a href={`tel:${ready.branch.tel}`} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-plum px-5 font-semibold text-white hover:bg-burgundy" data-testid="booking-call">
            <Phone className="size-5" aria-hidden="true" />
            {t("callBranch")} <span dir="ltr">{ready.branch.mobile}</span>
          </a>
        </div>
        <button type="button" onClick={() => setReady(null)} className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-semibold text-plum ring-1 ring-line hover:bg-blush">
          <Pencil className="size-4" aria-hidden="true" />
          {t("edit")}
        </button>
        <p className="mt-5 text-xs text-muted">{t("noStorage")}</p>
      </section>
    );
  }

  const groups = Array.from(new Set(services.map((s) => s.group)));

  return (
    <form noValidate onSubmit={onSubmit} className="rounded-[var(--radius-panel)] bg-white p-6 shadow-soft ring-1 ring-line sm:p-8" aria-describedby="booking-privacy">
      {errorKeys.length > 0 && (
        <div ref={errorRef} tabIndex={-1} role="alert" className="mb-6 rounded-2xl bg-pink/5 p-4 text-plum ring-1 ring-pink-600/30 outline-none" data-testid="booking-errors">
          <p className="flex items-center gap-2 font-semibold">
            <AlertCircle className="size-5 text-pink-600" aria-hidden="true" />
            {t("errors.title")}
          </p>
          <ul className="mt-2 list-disc ps-6 text-sm">
            {errorKeys.map((k) => (
              <li key={k}>
                <a href={`#f-${k}`} className="underline underline-offset-4">
                  {t(`errors.${k}`)}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <fieldset>
        <legend className={labelCls}>
          {t("branch")} <span className="text-sm font-normal text-pink-600">({t("required")})</span>
        </legend>
        <div className="mt-3 grid gap-3 sm:grid-cols-2" id="f-branch" tabIndex={-1}>
          {branches.map((b) => (
            <label key={b.id} className="flex min-h-14 cursor-pointer items-start gap-3 rounded-2xl p-4 ring-1 ring-line transition-colors has-[:checked]:bg-blush has-[:checked]:ring-2 has-[:checked]:ring-plum">
              <input
                type="radio"
                name="branch"
                value={b.id}
                checked={branch === b.id}
                onChange={() => setBranch(b.id)}
                aria-describedby={errors.branch ? "e-branch" : undefined}
                className="mt-1 size-4 accent-[var(--color-plum)]"
              />
              <span>
                <span className="block font-semibold text-plum">{ar ? b.nameAr : b.nameEn}</span>
                <span className="block text-sm text-muted">{ar ? b.addressAr : b.addressEn}</span>
              </span>
            </label>
          ))}
        </div>
        {errors.branch && (
          <p id="e-branch" className="mt-2 text-sm text-pink-600">
            {t("errors.branch")}
          </p>
        )}
      </fieldset>

      <div className="mt-6">
        <label htmlFor="f-service" className={labelCls}>
          {t("service")}
        </label>
        <select id="f-service" value={service} onChange={(e) => setService(e.target.value)} aria-invalid={errors.service ? true : undefined} aria-describedby={errors.service ? "e-service" : undefined} className={`${fieldCls} border-line`}>
          <option value="">{t("serviceNone")}</option>
          {groups.map((g) => (
            <optgroup key={g} label={g}>
              {services
                .filter((s) => s.group === g)
                .map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.label}
                  </option>
                ))}
            </optgroup>
          ))}
        </select>
        {errors.service && (
          <p id="e-service" className="mt-2 text-sm text-pink-600">
            {t("errors.service")}
          </p>
        )}
      </div>

      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="f-date" className={labelCls}>
            {t("date")}
          </label>
          <input
            id="f-date"
            type="date"
            value={date}
            min={bounds?.min}
            max={bounds?.max}
            onChange={(e) => setDate(e.target.value)}
            aria-invalid={errors.date ? true : undefined}
            aria-describedby={`h-date${errors.date ? " e-date" : ""}`}
            className={`${fieldCls} border-line`}
          />
          <p id="h-date" className="mt-2 text-xs text-muted">
            {t("dateHint")}
          </p>
          {errors.date && (
            <p id="e-date" className="mt-1 text-sm text-pink-600">
              {t("errors.date")}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="f-time" className={labelCls}>
            {t("time")}
          </label>
          <select id="f-time" value={time} onChange={(e) => setTime(e.target.value as TimeWindow)} className={`${fieldCls} border-line`}>
            {(Object.keys(timeLabels) as TimeWindow[]).map((k) => (
              <option key={k} value={k}>
                {timeLabels[k]}
              </option>
            ))}
          </select>
        </div>
      </div>

      <p id="booking-privacy" className="mt-6 rounded-2xl bg-ivory p-4 text-sm text-muted">
        {t("noStorage")}
      </p>

      <button type="submit" className="btn-shimmer mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-pink-600 px-7 font-semibold text-white hover:bg-burgundy sm:w-auto" data-testid="booking-submit">
        {t("continue")}
      </button>
    </form>
  );
}
