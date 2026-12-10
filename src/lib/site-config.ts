/**
 * Release switches. Defaults keep the site in protected "preview" mode:
 * noindex everywhere and robots.txt disallows crawling. Production release requires
 * clinic approval of prices, claims, images and legal text (see docs/LAUNCH_CHECKLIST.md).
 */
const stage = process.env.NEXT_PUBLIC_SITE_STAGE === "production" ? "production" : "preview";

export const siteConfig = {
  stage,
  isPreview: stage === "preview",
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, ""),
  /**
   * The clinic's WhatsApp number in international format, digits only. Every
   * "contact / book" button opens a chat with it. Default: the El Mashaya mobile
   * listed publicly; replace with the number on the clinic's Facebook page.
   */
  whatsappNumber: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "201022564555").replace(/\D/g, ""),
  gaId: process.env.NEXT_PUBLIC_GA_ID || null,
} as const;
