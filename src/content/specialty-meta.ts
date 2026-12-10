import { Droplets, Flower2, Salad, ScanFace, Sparkles, Stethoscope, Zap, type LucideIcon } from "lucide-react";

export const SPECIALTY_ICONS: Record<string, LucideIcon> = {
  dermatology: ScanFace,
  laser: Zap,
  aesthetics: Sparkles,
  skin: Droplets,
  hair: Flower2,
  nutrition: Salad,
  "plastic-surgery": Stethoscope,
};

/** Soft gradient pairs per specialty for card artwork (no photos implied). */
export const SPECIALTY_TINTS: Record<string, [string, string]> = {
  dermatology: ["#f7e3ea", "#f4e3d3"],
  laser: ["#f3dbe8", "#fbeef2"],
  aesthetics: ["#f6dfe7", "#efd9e2"],
  skin: ["#fbeae2", "#f6e3ea"],
  hair: ["#f1e2ea", "#f7ece2"],
  nutrition: ["#f4e8dd", "#f6e1ea"],
  "plastic-surgery": ["#eedbe6", "#f6ebe5"],
};

/**
 * AI-generated still-life illustrations (no people), supplied by the site owner.
 * Always shown with an "AI illustration" label. Specialties without an entry keep the gradient artwork.
 */
export const SPECIALTY_IMAGES: Partial<Record<string, string>> = {
  laser: "/images/specialties/laser.webp",
  aesthetics: "/images/specialties/aesthetics.webp",
  skin: "/images/specialties/skin.webp",
  hair: "/images/specialties/hair.webp",
  nutrition: "/images/specialties/nutrition.webp",
  "plastic-surgery": "/images/specialties/plastic-surgery.webp",
};
