import rawPrices from "../../../data/prices.json";
import content from "../../../data/clinic-content.json";
import {
  DURATION_NOTE_EN,
  NOTE_ANNOTATIONS,
  PUBLIC_NAME_EN,
} from "./price-annotations";
import type { PriceColumn, PriceGroup, PriceItem, RawPrices } from "./types";

export const RAW_PRICES = rawPrices as unknown as RawPrices;

/**
 * A group is shown as a live offer only when the clinic has approved it AND it carries
 * an end date that has not passed (evaluated at build time — redeploy when offers change).
 * Undated or unapproved groups stay "pending" (reference prices, confirm with the branch).
 */
export function resolveStatus(
  g: {
    approval_status: string;
    valid_from?: string | null;
    valid_until?: string | null;
  },
  today: string = new Date().toLocaleDateString("en-CA", {
    timeZone: "Africa/Cairo",
  }),
): "published" | "pending" {
  if (g.approval_status !== "published" || !g.valid_until) return "pending";
  if (g.valid_from && today < g.valid_from) return "pending";
  return today <= g.valid_until ? "published" : "pending";
}

const specialtyByGroup = new Map<string, string>();
for (const s of content.specialties)
  for (const g of s.price_group_ids) specialtyByGroup.set(g, s.id);

function toItem(
  groupId: string,
  raw: RawPrices["groups"][number]["items"][number],
  sort: number,
  status: PriceItem["status"],
): PriceItem {
  return {
    id: raw.id,
    groupId,
    nameAr: raw.name_ar,
    nameEn: PUBLIC_NAME_EN[raw.id] ?? raw.name_en,
    prices: { ...raw.prices_egp },
    kind: raw.price_kind ?? "fixed",
    rangeMin: raw.range_min_egp ?? null,
    rangeMax: raw.range_max_egp ?? null,
    pulses: raw.pulses ?? null,
    durationMinutes: raw.duration_minutes ?? null,
    durationNoteAr: raw.duration_note_ar ?? null,
    durationNoteEn: raw.duration_note_ar
      ? (DURATION_NOTE_EN[raw.duration_note_ar] ?? null)
      : null,
    status,
    sort,
  };
}

/** All 17 groups / 74 rows from the canonical JSON, in source order. */
export function getPriceGroups(): PriceGroup[] {
  return RAW_PRICES.groups.map((g, gi) => {
    const status = resolveStatus(g);
    return {
      id: g.id,
      specialtyId: specialtyByGroup.get(g.id) ?? "other",
      nameAr: g.name_ar,
      nameEn: g.name_en,
      source: g.source,
      columns: g.columns as PriceColumn[],
      notes: g.notes_ar.map((ar) => {
        const match = NOTE_ANNOTATIONS[g.id]?.find((n) => n.ar === ar);
        return match ?? { ar, en: ar, audience: "internal" as const };
      }),
      branchId: g.branch_id,
      status,
      validFrom: g.valid_from ?? null,
      validUntil: g.valid_until ?? null,
      updatedAt: null,
      sort: gi,
      items: g.items.map((it, ii) => toItem(g.id, it, ii, status)),
    };
  });
}

export function getPriceGroupsForSpecialty(specialtyId: string): PriceGroup[] {
  return getPriceGroups().filter((g) => g.specialtyId === specialtyId);
}

export function countRows(groups: PriceGroup[]) {
  return groups.reduce((n, g) => n + g.items.length, 0);
}

export { itemEntryPrice, itemNumbers } from "./price-math";
