import content from "../../../data/clinic-content.json";
import { siteConfig } from "../site-config";
import type { Branch, ClinicEvent, Doctor, Partner, PartnerCategory, Specialty } from "./types";

export const CLINIC = content;

export function getBranches(): Branch[] {
  return content.branches.map((b) => {
    const verified = b.whatsapp_verified || siteConfig.whatsappEnabledBranches.includes(b.id);
    return {
      id: b.id,
      nameAr: b.ar,
      nameEn: b.en,
      addressAr: b.address_ar,
      addressEn: b.address_en,
      mobile: b.mobile,
      landline: b.landline,
      tel: b.tel,
      landlineTel: b.landline_tel,
      whatsappUrl: verified ? b.whatsapp_candidate : null,
      whatsappVerified: b.whatsapp_verified,
      mapsSearchUrl: b.maps_search,
      hoursAr: b.hours,
      hoursEn: b.hours,
      status: b.status,
    };
  });
}

export function getBranch(id: string) {
  return getBranches().find((b) => b.id === id) ?? null;
}

export function getSpecialties(): Specialty[] {
  return content.specialties.map((s) => ({
    id: s.id,
    nameAr: s.name_ar,
    nameEn: s.name_en,
    descriptionAr: s.description_ar,
    descriptionEn: s.description_en,
    priceGroupIds: s.price_group_ids,
    keywords: s.keywords,
  }));
}

export function getSpecialty(id: string) {
  return getSpecialties().find((s) => s.id === id) ?? null;
}

const CATEGORY_BY_PARTNER: Record<string, PartnerCategory[]> = {
  biomedica: ["anniversary", "contributions"],
  inizio: ["anniversary", "healthy-day", "contributions"],
  infinity: ["anniversary", "contributions"],
  eramed: ["anniversary", "healthy-day", "contributions"],
  "beauty-beyond": ["anniversary"],
  vaxil: ["anniversary"],
  parkville: ["anniversary", "contributions"],
};

export function getPartners(): Partner[] {
  return content.partners.map((p) => ({
    id: p.id,
    name: p.name,
    dateAr: p.date_ar,
    dateEn: p.date_en,
    descriptionAr: p.description_ar,
    descriptionEn: p.description_en,
    categories: CATEGORY_BY_PARTNER[p.id] ?? ["anniversary"],
    logo: p.logo_permission_confirmed ? p.logo : null,
    logoPermissionConfirmed: p.logo_permission_confirmed,
    visible: true,
  }));
}

export function getEvents(): ClinicEvent[] {
  return content.events;
}

/** Only clinician records verified by the clinic are published. None supplied yet. */
export function getDoctors(): Doctor[] {
  return (content.doctors as Doctor[]).filter((d) => d.verified && d.status === "published");
}

/** Testimonials are only displayed when approved with consent. */
export function getApprovedTestimonials() {
  return content.testimonials.filter((t) => t.display_approved);
}
