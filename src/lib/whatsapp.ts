import { siteConfig } from "./site-config";

/**
 * Link that opens a WhatsApp chat with the clinic, with a short opening line.
 * The visitor sees and edits the message before sending; nothing passes through the site.
 */
export function whatsappHref(locale: string, topic?: string, number: string = siteConfig.whatsappNumber) {
  const text =
    locale === "ar"
      ? topic
        ? `أهلًا نضارة، عايزة أستفسر عن ${topic}`
        : "أهلًا نضارة، عايزة أستفسر عن خدماتكم"
      : topic
        ? `Hi Nadara, I'd like to ask about ${topic}`
        : "Hi Nadara, I'd like to ask about your services";
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}
