import { z } from "zod";

export const TIME_WINDOWS = ["any", "morning", "afternoon", "evening"] as const;
export type TimeWindow = (typeof TIME_WINDOWS)[number];

export const MAX_DAYS_AHEAD = 60;

function isoDateInCairo(d: Date) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Cairo" }).format(d);
}

export function dateBounds(now = new Date()) {
  return { min: isoDateInCairo(now), max: isoDateInCairo(new Date(now.getTime() + MAX_DAYS_AHEAD * 86_400_000)) };
}

/**
 * Consultation request (visitor-only build). Nothing is stored: the visitor's
 * selection is handed to the chosen branch by phone or WhatsApp. No name, phone
 * or health details are collected or placed in any URL.
 */
export function makeRequestSchema(branchIds: string[], serviceIds: string[], now = new Date()) {
  const { min, max } = dateBounds(now);
  const optional = z
    .string()
    .optional()
    .transform((v) => (v ? v : undefined));
  return z.object({
    branch: z.string().refine((v) => branchIds.includes(v), { message: "branch" }),
    service: optional.refine((v) => v === undefined || serviceIds.includes(v), { message: "service" }),
    date: optional.refine((v) => v === undefined || (/^\d{4}-\d{2}-\d{2}$/.test(v) && v >= min && v <= max), {
      message: "date",
    }),
    time: z.enum(TIME_WINDOWS).catch("any"),
  });
}

export type RequestErrors = Partial<Record<"branch" | "service" | "date", true>>;

export function validateRequest(data: Record<string, unknown>, branchIds: string[], serviceIds: string[], now = new Date()) {
  const parsed = makeRequestSchema(branchIds, serviceIds, now).safeParse(data);
  if (parsed.success) return { ok: true as const, value: parsed.data };
  const errors: RequestErrors = {};
  for (const issue of parsed.error.issues) {
    const key = issue.path[0];
    if (key === "branch" || key === "service" || key === "date") errors[key] = true;
  }
  return { ok: false as const, errors };
}

/** Message text: service, branch and a non-binding preferred time only. */
export function buildWhatsAppText(opts: {
  locale: "ar" | "en";
  branchName: string;
  serviceName?: string;
  dateLabel?: string;
  timeLabel?: string;
}) {
  const ar = opts.locale === "ar";
  const lines = [
    ar ? "مرحبًا نضارة كلينك، أود طلب استشارة." : "Hello Nadara Clinic, I would like to request a consultation.",
    opts.serviceName ? `${ar ? "الخدمة" : "Service"}: ${opts.serviceName}` : null,
    `${ar ? "الفرع" : "Branch"}: ${opts.branchName}`,
    opts.dateLabel || opts.timeLabel
      ? `${ar ? "الموعد المفضل (غير مؤكد)" : "Preferred time (not confirmed)"}: ${[opts.dateLabel, opts.timeLabel].filter(Boolean).join(" – ")}`
      : null,
  ];
  return lines.filter(Boolean).join("\n");
}

export function whatsAppHref(waUrl: string, text: string) {
  const digits = waUrl.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}
