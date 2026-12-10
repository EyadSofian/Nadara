"use client";

import { House, LayoutGrid, MapPin, Tag } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { WhatsAppIcon } from "@/components/ui/primitives";
import { whatsappHref } from "@/lib/whatsapp";
import { Link, usePathname } from "@/i18n/navigation";

export function BottomNav() {
  const t = useTranslations("nav");
  const tc = useTranslations("common");
  const locale = useLocale();
  const pathname = usePathname();
  const items = [
    { href: "/", label: t("home"), Icon: House },
    { href: "/services", label: t("services"), Icon: LayoutGrid },
    { href: "whatsapp", label: tc("whatsapp"), Icon: WhatsAppIcon, primary: true },
    { href: "/offers", label: t("offers"), Icon: Tag },
    { href: "/branches", label: t("branches"), Icon: MapPin },
  ];
  return (
    <nav aria-label={t("mobile")} className="fixed inset-x-0 bottom-0 z-40 px-3 pb-safe lg:hidden">
      <ul className="glass-strong mx-auto mb-1 grid max-w-md grid-cols-5 gap-1 rounded-[1.5rem] p-1.5 shadow-lift">
        {items.map(({ href, label, Icon, primary }) => {
          const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
          if (primary) {
            return (
              <li key={href}>
                <a
                  href={whatsappHref(locale)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-14 flex-col items-center justify-center gap-0.5 rounded-2xl bg-pink-600 text-[0.6875rem] font-semibold text-white"
                >
                  <Icon className="size-5" aria-hidden="true" />
                  {label}
                  <span className="sr-only"> {tc("newWindow")}</span>
                </a>
              </li>
            );
          }
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={`flex min-h-14 flex-col items-center justify-center gap-0.5 rounded-2xl text-[0.6875rem] font-semibold transition-colors ${
                  primary ? "bg-pink-600 text-white" : active ? "text-pink-600" : "text-muted hover:text-plum"
                }`}
              >
                <Icon className="size-5" aria-hidden="true" />
                {label}
                <span aria-hidden="true" className={`mt-0.5 h-1 w-4 rounded-full ${active ? "bg-pink-600" : "bg-transparent"}`} />
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
