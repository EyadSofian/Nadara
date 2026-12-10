/** Browsing aid only: maps visitor concerns to specialties and price groups. Never prescriptive. */
export const CONCERNS = [
  { id: "acne", messageKey: "acne", specialtyIds: ["dermatology", "skin"], groupIds: ["cold-peel", "q-switched"] },
  { id: "pigmentation", messageKey: "pigmentation", specialtyIds: ["dermatology", "skin"], groupIds: ["cold-peel", "q-switched", "dermapen", "fractional"] },
  { id: "hair-loss", messageKey: "hairLoss", specialtyIds: ["hair"], groupIds: ["hair"] },
  { id: "unwanted-hair", messageKey: "unwantedHair", specialtyIds: ["laser"], groupIds: ["laser-pulses", "laser-packages"] },
  { id: "under-eye", messageKey: "underEye", specialtyIds: ["skin", "aesthetics"], groupIds: ["dark-circles"] },
  { id: "body", messageKey: "body", specialtyIds: ["nutrition"], groupIds: ["body", "stretch-marks"] },
] as const;

export type ConcernId = (typeof CONCERNS)[number]["id"];
