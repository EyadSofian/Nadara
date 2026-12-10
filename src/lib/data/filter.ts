import { PACKAGE_COLUMNS, type PriceGroup, type PriceItem } from "./types";
import { itemEntryPrice } from "./price-math";

export type Unit = "all" | "session" | "package" | "starting";

const norm = (s: string) =>
  s
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي")
    .trim();

export function filterGroups(
  groups: PriceGroup[],
  f: { tab: string; q: string; unit: Unit; branch: string; max: number },
): { group: PriceGroup; items: PriceItem[] }[] {
  const nq = norm(f.q);
  const out: { group: PriceGroup; items: PriceItem[] }[] = [];
  for (const g of groups) {
    const hasPackage = g.columns.some((c) => PACKAGE_COLUMNS.includes(c));
    if (f.tab === "packages" ? !hasPackage : f.tab !== "all" && g.specialtyId !== f.tab) continue;
    if (f.branch === "unspecified" && g.branchId) continue;
    if (f.branch !== "all" && f.branch !== "unspecified" && g.branchId !== f.branch) continue;
    if (f.unit === "package" && !hasPackage) continue;
    if (f.unit === "session" && !g.columns.some((c) => !PACKAGE_COLUMNS.includes(c))) continue;
    const groupMatch = nq && norm(`${g.nameAr} ${g.nameEn}`).includes(nq);
    const items = g.items.filter((it) => {
      if (f.unit === "starting" && it.kind === "fixed") return false;
      if (nq && !groupMatch && !norm(`${it.nameAr} ${it.nameEn}`).includes(nq)) return false;
      if (f.max > 0) {
        const p = itemEntryPrice(it);
        if (p == null || p > f.max) return false;
      }
      return true;
    });
    if (items.length) out.push({ group: g, items });
  }
  return out;
}
