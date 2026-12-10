import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import rawPrices from "../../data/prices.json";
import content from "../../data/clinic-content.json";
import { getPriceGroups, countRows } from "@/lib/data/prices";
import { NOTE_ANNOTATIONS, PUBLIC_NAME_EN } from "@/lib/data/price-annotations";
import { PRICE_COLUMNS } from "@/lib/data/types";
import { getBranches, getDoctors, getPartners, getSpecialties, getApprovedTestimonials } from "@/lib/data/clinic";
import { TECHNOLOGIES } from "@/content/technology";
import { GALLERY } from "@/content/gallery";

const root = path.resolve(__dirname, "../..");

function parseCsv(text: string) {
  const lines = text.replace(/^﻿/, "").trim().split(/\r?\n/);
  const header = lines[0].split(",");
  return lines.slice(1).map((l) => {
    const cells = l.split(",");
    return Object.fromEntries(header.map((h, i) => [h, cells[i] ?? ""]));
  });
}

describe("canonical price data", () => {
  const groups = getPriceGroups();

  it("has exactly 17 groups and 74 rows", () => {
    expect(rawPrices.group_count).toBe(17);
    expect(rawPrices.row_count).toBe(74);
    expect(groups).toHaveLength(17);
    expect(countRows(groups)).toBe(74);
  });

  it("has unique group and row ids", () => {
    const gids = groups.map((g) => g.id);
    const rids = groups.flatMap((g) => g.items.map((i) => i.id));
    expect(new Set(gids).size).toBe(gids.length);
    expect(new Set(rids).size).toBe(74);
  });

  it("uses only known price columns, and every item uses exactly its group's columns", () => {
    for (const g of rawPrices.groups) {
      for (const c of g.columns) expect(PRICE_COLUMNS).toContain(c);
      for (const it of g.items) expect(Object.keys(it.prices_egp).sort()).toEqual([...g.columns].sort());
    }
  });

  it("preserves numbers and nulls exactly (no fabricated values)", () => {
    for (const g of rawPrices.groups) {
      const pg = groups.find((x) => x.id === g.id)!;
      for (const it of g.items) {
        const pi = pg.items.find((x) => x.id === it.id)!;
        expect(pi.prices).toEqual(it.prices_egp);
        for (const v of Object.values(it.prices_egp)) {
          expect(v === null || (Number.isInteger(v) && (v as number) > 0)).toBe(true);
        }
      }
    }
  });

  it("keeps range and starting-at rows intact", () => {
    const all = groups.flatMap((g) => g.items);
    const range = all.filter((i) => i.kind === "range");
    const starting = all.filter((i) => i.kind === "starting_at");
    expect(range.map((r) => [r.id, r.rangeMin, r.rangeMax])).toEqual([["body-05", 700, 2000]]);
    expect(starting.map((r) => [r.id, r.prices.offer])).toEqual([["q-switched-04", 350]]);
  });

  it("matches the CSV cross-check row for row", () => {
    const rows = parseCsv(readFileSync(path.join(root, "data/prices.csv"), "utf8"));
    expect(rows).toHaveLength(74);
    const byId = new Map(groups.flatMap((g) => g.items.map((i) => [i.id, i] as const)));
    for (const r of rows) {
      const it = byId.get(r.id);
      expect(it, r.id).toBeDefined();
      for (const c of PRICE_COLUMNS) {
        const v = it!.prices[c];
        if (r[c] === "") expect(v ?? null).toBeNull();
        else expect(v).toBe(Number(r[c]));
      }
      expect(it!.groupId).toBe(r.group_id);
    }
  });

  it("only laser-pulses names a branch (station)", () => {
    expect(groups.filter((g) => g.branchId).map((g) => [g.id, g.branchId])).toEqual([["laser-pulses", "station"]]);
  });

  it("defaults every group to pending (never published as active offers)", () => {
    expect(rawPrices.publish_as_active_offers).toBe(false);
    expect(groups.every((g) => g.status === "pending" && g.items.every((i) => i.status === "pending"))).toBe(true);
  });

  it("annotates every source note verbatim with an English translation", () => {
    let total = 0;
    for (const g of rawPrices.groups) {
      const pg = groups.find((x) => x.id === g.id)!;
      expect(pg.notes).toHaveLength(g.notes_ar.length);
      for (const ar of g.notes_ar) {
        total++;
        const ann = NOTE_ANNOTATIONS[g.id]?.find((n) => n.ar === ar);
        expect(ann, `${g.id}: ${ar}`).toBeDefined();
        expect(ann!.en.length).toBeGreaterThan(10);
      }
    }
    expect(total).toBe(14);
  });

  it("maps every price group to exactly one specialty", () => {
    const ids = getSpecialties().flatMap((s) => s.priceGroupIds);
    expect(ids.sort()).toEqual(groups.map((g) => g.id).sort());
    expect(groups.every((g) => g.specialtyId !== "other")).toBe(true);
  });

  it("public name overrides only target existing rows", () => {
    const rids = new Set(groups.flatMap((g) => g.items.map((i) => i.id)));
    for (const id of Object.keys(PUBLIC_NAME_EN)) expect(rids.has(id)).toBe(true);
  });
});

describe("clinic content", () => {
  it("has 7 specialties, 2 branches and 7 named partners", () => {
    expect(getSpecialties()).toHaveLength(7);
    expect(getBranches()).toHaveLength(2);
    expect(getPartners().map((p) => p.name)).toEqual([
      "Biomedica",
      "Inizio Group",
      "Infinity Clinic Pharma",
      "Era.Med Pharma",
      "Beauty & Beyond International",
      "Vaxil",
      "Parkville Pharmaceuticals",
    ]);
    expect(content.additional_participant.name).toBe("Fusion");
  });

  it("medical dermatology and plastic surgery have no prices", () => {
    const s = getSpecialties();
    expect(s.find((x) => x.id === "dermatology")!.priceGroupIds).toEqual([]);
    expect(s.find((x) => x.id === "plastic-surgery")!.priceGroupIds).toEqual([]);
  });

  it("publishes no unverified doctors or unapproved testimonials", () => {
    expect(getDoctors()).toEqual([]);
    expect(getApprovedTestimonials()).toEqual([]);
    expect(content.special_appreciation.is_clinic_doctor_verified).toBe(false);
  });

  it("does not invent branch hours or coordinates", () => {
    for (const b of content.branches) {
      expect(b.hours).toBeNull();
      expect(b.coordinates).toBeNull();
    }
  });

  it("shows partner logos only with confirmed permission", () => {
    expect(getPartners().every((p) => p.logo === null)).toBe(true);
  });

  it("references local assets that exist", () => {
    const files = [...TECHNOLOGIES.map((t) => t.image).filter(Boolean), ...GALLERY.map((g) => g.src), "/images/hero/hero-desktop.webp", "/images/hero/hero-mobile.webp", "/images/og.jpg"];
    for (const f of files) expect(() => readFileSync(path.join(root, "public", f as string))).not.toThrow();
  });
});

describe("messages", () => {
  const ar = JSON.parse(readFileSync(path.join(root, "messages/ar.json"), "utf8"));
  const en = JSON.parse(readFileSync(path.join(root, "messages/en.json"), "utf8"));
  const keys = (o: unknown, p = ""): string[] =>
    o && typeof o === "object" && !Array.isArray(o) ? Object.entries(o).flatMap(([k, v]) => keys(v, p ? `${p}.${k}` : k)) : [p];

  it("Arabic and English have identical keys", () => {
    expect(keys(ar).sort()).toEqual(keys(en).sort());
  });

  it("has no empty strings", () => {
    const vals = (o: unknown): string[] => (typeof o === "string" ? [o] : o && typeof o === "object" ? Object.values(o).flatMap(vals) : []);
    expect(vals(ar).filter((v) => !v.trim())).toEqual([]);
    expect(vals(en).filter((v) => !v.trim())).toEqual([]);
  });
});

import { existsSync as fileExists } from "node:fs";
import { SPECIALTY_IMAGES } from "@/content/specialty-meta";

describe("specialty images", () => {
  it("every configured image exists and maps to a real specialty", () => {
    const ids = new Set(getSpecialties().map((s) => s.id));
    for (const [id, src] of Object.entries(SPECIALTY_IMAGES)) {
      expect(ids.has(id)).toBe(true);
      expect(fileExists(`public${src}`)).toBe(true);
    }
  });
});
