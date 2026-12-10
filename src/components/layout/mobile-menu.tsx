"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { Menu, Phone, X } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";
import { Link, usePathname } from "@/i18n/navigation";
import { WhatsAppButton } from "@/components/ui/primitives";
import { whatsappHref } from "@/lib/whatsapp";
import type { Branch } from "@/lib/data/types";
import { LocaleSwitch } from "./locale-switch";

export function MobileMenu({ links, services, branches }: { links: { href: string; label: string }[]; services: { id: string; name: string }[]; branches: Branch[] }) {
  const t = useTranslations("common");
  const tn = useTranslations("nav");
  const locale = useLocale();
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }
  const side = locale === "ar" ? "start-0" : "end-0";

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger className="grid size-11 place-items-center rounded-full text-plum hover:bg-blush lg:hidden" aria-label={t("menu")}>
        <Menu className="size-6" aria-hidden="true" />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[60] bg-plum-900/40 backdrop-blur-sm data-[state=open]:animate-in" />
        <Dialog.Content
          dir={locale === "ar" ? "rtl" : "ltr"}
          className={`fixed inset-y-0 ${side} z-[70] flex w-[min(24rem,88vw)] flex-col overflow-y-auto bg-ivory p-5 shadow-lift outline-none`}
        >
          <div className="flex items-center justify-between">
            <Dialog.Title className="text-lg font-semibold text-plum">{t("menu")}</Dialog.Title>
            <Dialog.Close className="grid size-11 place-items-center rounded-full text-plum hover:bg-blush" aria-label={t("closeMenu")}>
              <X className="size-6" aria-hidden="true" />
            </Dialog.Close>
          </div>
          <Dialog.Description className="sr-only">{tn("primary")}</Dialog.Description>
          <nav aria-label={tn("primary")} className="mt-4">
            <ul className="space-y-1">
              {links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    aria-current={pathname === l.href ? "page" : undefined}
                    className="flex min-h-12 items-center rounded-2xl px-4 text-lg font-medium text-ink aria-[current=page]:bg-blush aria-[current=page]:text-plum hover:bg-blush"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-6 px-4 text-sm font-semibold text-muted">{tn("services")}</p>
            <ul className="mt-2 grid grid-cols-1 gap-1">
              {services.map((s) => (
                <li key={s.id}>
                  <Link href={`/services/${s.id}`} className="flex min-h-11 items-center rounded-2xl px-4 text-plum hover:bg-blush">
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-6 space-y-2 rounded-3xl bg-white p-4 ring-1 ring-line">
            {branches.map((b) => (
              <a key={b.id} href={`tel:${b.tel}`} className="flex min-h-11 items-center justify-between gap-3 rounded-2xl px-3 hover:bg-blush">
                <span className="font-medium text-plum">{locale === "ar" ? b.nameAr : b.nameEn}</span>
                <span className="inline-flex items-center gap-1.5 text-sm text-muted">
                  <Phone className="size-4" aria-hidden="true" />
                  <span dir="ltr">{b.mobile}</span>
                </span>
              </a>
            ))}
          </div>
          <div className="mt-auto flex items-center justify-between gap-3 pt-6">
            <LocaleSwitch />
            <WhatsAppButton href={whatsappHref(locale)} srNote={t("newWindow")}>
              {t("whatsappCta")}
            </WhatsAppButton>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
