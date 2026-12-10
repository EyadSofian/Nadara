import { describe, expect, it } from "vitest";
import { whatsappHref } from "@/lib/whatsapp";
import { filterGroups } from "@/lib/data/filter";
import { getPriceGroups } from "@/lib/data/prices";
import { itemEntryPrice } from "@/lib/data/price-math";
import { formatEgp } from "@/lib/format";

describe("WhatsApp contact link", () => {
  it("opens a chat with the clinic number and a short greeting", () => {
    const href = whatsappHref("en", "Laser & hair removal", "201000000000");
    expect(href.startsWith("https://wa.me/201000000000?text=")).toBe(true);
    expect(decodeURIComponent(href.split("text=")[1])).toBe("Hi Nadara, I'd like to ask about Laser & hair removal");
  });
  it("writes the Arabic greeting and falls back to a general question", () => {
    expect(decodeURIComponent(whatsappHref("ar", undefined, "201000000000").split("text=")[1])).toBe("أهلًا نضارة، عايزة أستفسر عن خدماتكم");
  });
  it("uses a digits-only default number", () => {
    expect(whatsappHref("ar")).toMatch(/^https:\/\/wa\.me\/\d{11,15}\?text=/);
  });
});

describe("price formatting", () => {
  it("formats EGP in both locales with Western digits", () => {
    expect(formatEgp(6350, "en")).toBe("EGP 6,350");
    expect(formatEgp(6350, "ar")).toBe("6,350 ج.م");
  });
});

describe("offer filtering", () => {
  const groups = getPriceGroups();
  const base = { tab: "all", q: "", unit: "all" as const, branch: "all", max: 0 };
  const rows = (r: ReturnType<typeof filterGroups>) => r.reduce((n, x) => n + x.items.length, 0);

  it("shows all 17 groups / 74 rows unfiltered", () => {
    const r = filterGroups(groups, base);
    expect(r).toHaveLength(17);
    expect(rows(r)).toBe(74);
  });

  it("filters by specialty tab", () => {
    const r = filterGroups(groups, { ...base, tab: "laser" });
    expect(r.map((x) => x.group.id)).toEqual(["laser-pulses", "laser-packages"]);
  });

  it("packages tab only shows groups with package totals", () => {
    const r = filterGroups(groups, { ...base, tab: "packages" });
    expect(r.map((x) => x.group.id).sort()).toEqual(["body", "dark-circles", "dermapen", "hair", "laser-packages", "stretch-marks"].sort());
  });

  it("starting-at/range filter returns exactly the two special rows", () => {
    const r = filterGroups(groups, { ...base, unit: "starting" });
    expect(r.flatMap((x) => x.items.map((i) => i.id)).sort()).toEqual(["body-05", "q-switched-04"]);
  });

  it("branch filter: only known branch vs unspecified", () => {
    expect(filterGroups(groups, { ...base, branch: "station" }).map((x) => x.group.id)).toEqual(["laser-pulses"]);
    expect(filterGroups(groups, { ...base, branch: "unspecified" })).toHaveLength(16);
    expect(filterGroups(groups, { ...base, branch: "mashaya" })).toHaveLength(0);
  });

  it("searches Arabic and English names, normalising alef forms", () => {
    expect(filterGroups(groups, { ...base, q: "Profhilo" }).flatMap((x) => x.items.map((i) => i.id))).toEqual(["skin-booster-03", "skin-booster-07"]);
    expect(filterGroups(groups, { ...base, q: "اكسوزوم" }).flatMap((x) => x.items.map((i) => i.id)).sort()).toEqual(["dark-circles-02", "fractional-05"]);
  });

  it("max price uses the entry price, including ranges and nulls", () => {
    const all = groups.flatMap((g) => g.items);
    const dc3 = all.find((i) => i.id === "dark-circles-03")!;
    expect(itemEntryPrice(dc3)).toBe(1650);
    expect(itemEntryPrice(all.find((i) => i.id === "body-05")!)).toBe(700);
    expect(itemEntryPrice(all.find((i) => i.id === "hifu-face-03")!)).toBe(650);
    const r = filterGroups(groups, { ...base, max: 500 });
    for (const x of r) for (const i of x.items) expect(itemEntryPrice(i)!).toBeLessThanOrEqual(500);
    expect(rows(r)).toBeGreaterThan(0);
  });
});

import { resolveStatus } from "@/lib/data/prices";

describe("price group status", () => {
  const today = "2026-12-10";
  it("keeps undated or unapproved groups pending", () => {
    expect(resolveStatus({ approval_status: "pending_clinic_confirmation" }, today)).toBe("pending");
    expect(resolveStatus({ approval_status: "published" }, today)).toBe("pending");
    expect(resolveStatus({ approval_status: "published", valid_from: "2026-12-01", valid_until: null }, today)).toBe("pending");
  });
  it("publishes only inside the validity window", () => {
    expect(resolveStatus({ approval_status: "published", valid_until: "2026-12-31" }, today)).toBe("published");
    expect(resolveStatus({ approval_status: "published", valid_from: "2026-12-11", valid_until: "2026-12-31" }, today)).toBe("pending");
    expect(resolveStatus({ approval_status: "published", valid_until: "2026-12-09" }, today)).toBe("pending");
  });
});
