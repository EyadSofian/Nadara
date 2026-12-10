export type Locale = "ar" | "en";

export type PriceColumn =
  | "before"
  | "offer"
  | "single"
  | "package_3"
  | "package_4"
  | "package_5"
  | "package_6"
  | "areas_2"
  | "areas_3"
  | "package_4_plus_1";

export const PRICE_COLUMNS: readonly PriceColumn[] = [
  "before",
  "offer",
  "single",
  "package_3",
  "package_4",
  "package_5",
  "package_6",
  "areas_2",
  "areas_3",
  "package_4_plus_1",
] as const;

/** Column kinds that represent a package total (not a per-session price). */
export const PACKAGE_COLUMNS: readonly PriceColumn[] = ["package_3", "package_4", "package_5", "package_6", "package_4_plus_1"];

export type PriceKind = "fixed" | "starting_at" | "range";

/** Publication state. Supplied data defaults to "pending" (reference only). */
export type PublicationStatus = "draft" | "pending" | "published" | "expired" | "archived";

export interface RawPriceItem {
  id: string;
  name_ar: string;
  name_en: string;
  prices_egp: Partial<Record<PriceColumn, number | null>>;
  pulses?: number;
  price_kind?: "starting_at" | "range";
  range_min_egp?: number;
  range_max_egp?: number;
  duration_minutes?: number;
  duration_note_ar?: string;
}

export interface RawPriceGroup {
  id: string;
  name_ar: string;
  name_en: string;
  source: string;
  columns: PriceColumn[];
  notes_ar: string[];
  branch_id: string | null;
  approval_status: string;
  /** ISO dates (YYYY-MM-DD). Required before a group can be shown as a live offer. */
  valid_from?: string | null;
  valid_until?: string | null;
  items: RawPriceItem[];
}

export interface RawPrices {
  currency: "EGP";
  source_status: string;
  publish_as_active_offers: boolean;
  group_count: number;
  row_count: number;
  groups: RawPriceGroup[];
}

export interface PriceNote {
  ar: string;
  en: string;
  /** public: shown to visitors. internal: editor/audit only. */
  audience: "public" | "internal";
}

export interface PriceItem {
  id: string;
  groupId: string;
  nameAr: string;
  nameEn: string;
  prices: Partial<Record<PriceColumn, number | null>>;
  kind: PriceKind;
  rangeMin: number | null;
  rangeMax: number | null;
  pulses: number | null;
  durationMinutes: number | null;
  durationNoteAr: string | null;
  durationNoteEn: string | null;
  status: PublicationStatus;
  sort: number;
}

export interface PriceGroup {
  id: string;
  specialtyId: string;
  nameAr: string;
  nameEn: string;
  source: string;
  columns: PriceColumn[];
  notes: PriceNote[];
  branchId: string | null;
  status: PublicationStatus;
  validFrom: string | null;
  validUntil: string | null;
  updatedAt: string | null;
  sort: number;
  items: PriceItem[];
}

export interface Branch {
  id: string;
  nameAr: string;
  nameEn: string;
  addressAr: string;
  addressEn: string;
  mobile: string;
  landline: string;
  tel: string;
  landlineTel: string;
  whatsappUrl: string | null;
  whatsappVerified: boolean;
  mapsSearchUrl: string;
  hoursAr: string | null;
  hoursEn: string | null;
  status: string;
}

export interface Specialty {
  id: string;
  nameAr: string;
  nameEn: string;
  descriptionAr: string;
  descriptionEn: string;
  priceGroupIds: string[];
  keywords: string[];
}

export interface Partner {
  id: string;
  name: string;
  dateAr: string | null;
  dateEn: string | null;
  descriptionAr: string;
  descriptionEn: string;
  categories: PartnerCategory[];
  logo: string | null;
  logoPermissionConfirmed: boolean;
  visible: boolean;
}

export type PartnerCategory = "anniversary" | "healthy-day" | "contributions";

export interface Doctor {
  slug: string;
  nameAr: string;
  nameEn: string;
  titleAr: string;
  titleEn: string;
  specialtyIds: string[];
  branchIds: string[];
  bioAr: string;
  bioEn: string;
  credentialsAr: string;
  credentialsEn: string;
  photo: string | null;
  scheduleAr: string | null;
  scheduleEn: string | null;
  verified: boolean;
  status: PublicationStatus;
}

export interface ClinicEvent {
  date: string;
  ar: string;
  en: string;
}
