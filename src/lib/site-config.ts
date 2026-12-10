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
   * Branch WhatsApp numbers are listed publicly but WhatsApp activation is not yet
   * confirmed by the clinic. Comma-separated branch ids enable click-to-chat.
   * Default: both branches enabled for the preview; set to "" to hide.
   */
  whatsappEnabledBranches: (process.env.NEXT_PUBLIC_WHATSAPP_BRANCHES ?? "mashaya,station")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean),
  gaId: process.env.NEXT_PUBLIC_GA_ID || null,
} as const;
