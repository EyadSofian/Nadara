import type { PriceItem } from "./types";

/** Every numeric price shown for an item. */
export function itemNumbers(item: PriceItem): number[] {
  const nums = Object.values(item.prices).filter((v): v is number => typeof v === "number");
  if (item.rangeMin != null) nums.push(item.rangeMin);
  if (item.rangeMax != null) nums.push(item.rangeMax);
  return nums;
}

/** Lowest single-visit/entry price for an item, used by the max-price filter. */
export function itemEntryPrice(item: PriceItem): number | null {
  if (item.kind === "range") return item.rangeMin;
  const p = item.prices;
  const candidates = [p.offer, p.single, p.areas_2, p.before].filter((v): v is number => typeof v === "number");
  if (candidates.length) return Math.min(...candidates);
  const any = itemNumbers(item);
  return any.length ? Math.min(...any) : null;
}
