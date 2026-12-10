/**
 * Technologies named in clinic materials (price posters / service lists).
 * Descriptions are neutral and factual; no certification, regulatory or
 * outcome claims. Images are poster crops (reference thumbnails only).
 */
export interface Technology {
  id: string;
  name: string;
  nameAr: string;
  categoryAr: string;
  categoryEn: string;
  image: string | null;
  groupIds: string[];
  specialtyIds: string[];
}

export const TECHNOLOGIES: Technology[] = [
  {
    id: "quanta-duetto",
    name: "Quanta Duetto",
    nameAr: "كوانتا دويتو",
    categoryAr: "ليزر إزالة الشعر",
    categoryEn: "Laser hair removal",
    image: "/images/devices/quanta-duetto.webp",
    groupIds: ["laser-pulses", "laser-packages"],
    specialtyIds: ["laser"],
  },
  {
    id: "element",
    name: "Element",
    nameAr: "إليمنت",
    categoryAr: "ليزر إزالة الشعر",
    categoryEn: "Laser hair removal",
    image: "/images/devices/element.webp",
    groupIds: ["laser-packages"],
    specialtyIds: ["laser"],
  },
  {
    id: "co2-fractional",
    name: "CO2 fractional laser",
    nameAr: "الفراكشنال ليزر",
    categoryAr: "تجديد البشرة",
    categoryEn: "Skin resurfacing",
    image: null,
    groupIds: ["fractional"],
    specialtyIds: ["skin"],
  },
  {
    id: "q-switched",
    name: "Q-switched laser",
    nameAr: "الليزر الكربوني (Q-switched)",
    categoryAr: "البشرة وإزالة التاتو",
    categoryEn: "Skin & tattoo removal",
    image: "/images/devices/q-switched.webp",
    groupIds: ["q-switched"],
    specialtyIds: ["skin"],
  },
  {
    id: "hifu",
    name: "HIFU",
    nameAr: "هايفو",
    categoryAr: "شد البشرة وتنسيق القوام",
    categoryEn: "Skin tightening & body contouring",
    image: "/images/devices/hifu-body.webp",
    groupIds: ["hifu-face", "body"],
    specialtyIds: ["aesthetics", "nutrition"],
  },
  {
    id: "cryo",
    name: "Cryo",
    nameAr: "كرايو",
    categoryAr: "تنسيق القوام",
    categoryEn: "Body contouring",
    image: "/images/devices/cryo.webp",
    groupIds: ["body"],
    specialtyIds: ["nutrition"],
  },
  {
    id: "cavitation",
    name: "Cavitation",
    nameAr: "كافيتيشن",
    categoryAr: "تنسيق القوام",
    categoryEn: "Body contouring",
    image: "/images/devices/cavitation.webp",
    groupIds: ["body"],
    specialtyIds: ["nutrition"],
  },
  {
    id: "rf",
    name: "RF",
    nameAr: "الترددات الراديوية (RF)",
    categoryAr: "تنسيق القوام",
    categoryEn: "Body contouring",
    image: "/images/devices/rf.webp",
    groupIds: ["body"],
    specialtyIds: ["nutrition"],
  },
  {
    id: "inbody",
    name: "InBody",
    nameAr: "إن بودي (InBody)",
    categoryAr: "فحص مكونات الجسم",
    categoryEn: "Body composition assessment",
    image: null,
    groupIds: ["body"],
    specialtyIds: ["nutrition"],
  },
];

export const techForSpecialty = (id: string) => TECHNOLOGIES.filter((t) => t.specialtyIds.includes(id));
