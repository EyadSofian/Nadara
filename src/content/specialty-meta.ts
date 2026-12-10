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
  dermatology: ["#fbeef3", "#fdf7fa"],
  laser: ["#f9e8f0", "#fdf6f9"],
  aesthetics: ["#faecf2", "#f6e6ee"],
  skin: ["#fcf0f4", "#f8eaf0"],
  hair: ["#f6eaf1", "#fcf5f8"],
  nutrition: ["#f9eef3", "#f5e8ef"],
  "plastic-surgery": ["#f4e6ee", "#fbf3f7"],
};

/**
 * AI-generated still-life illustrations (no people), supplied by the site owner.
 * Always shown with an "AI illustration" label. Specialties without an entry keep the gradient artwork.
 */
export const SPECIALTY_IMAGES: Partial<Record<string, string>> = {
  dermatology: "/images/specialties/dermatology.webp",
  laser: "/images/specialties/laser.webp",
  aesthetics: "/images/specialties/aesthetics.webp",
  skin: "/images/specialties/skin.webp",
  hair: "/images/specialties/hair.webp",
  nutrition: "/images/specialties/nutrition.webp",
  "plastic-surgery": "/images/specialties/plastic-surgery.webp",
};
