"use client";

import { CalendarHeart, House, LayoutGrid, MapPin, Tag } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";

export function BottomNav() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const items = [
    { href: "/", label: t("home"), Icon: House },
    { href: "/services", label: t("services"), Icon: LayoutGrid },
    { href: "/booking", label: t("book"), Icon: CalendarHeart, primary: true },
    { href: "/offers", label: t("offers"), Icon: Tag },
    { href: "/branches", label: t("branches"), Icon: MapPin },
  ];
  return (
    <nav aria-label={t("mobile")} className="fixed inset-x-0 bottom-0 z-40 px-3 pb-safe lg:hidden">
      <ul className="glass-strong mx-auto mb-1 grid max-w-md grid-cols-5 rounded-[1.5rem] p-1.5 shadow-lift">
        {items.map(({ href, label, Icon, primary }) => {
          const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={`flex min-h-14 flex-col items-center justify-center gap-0.5 rounded-2xl text-[0.6875rem] font-semibold transition-colors ${
                  primary ? "bg-pink-600 text-white" : active ? "bg-blush text-plum" : "text-muted hover:text-plum"
                }`}
              >
                <Icon className="size-5" aria-hidden="true" />
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
