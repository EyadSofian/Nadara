"use client";

import { ChevronDown } from "lucide-react";
import { AnimatePresence, m, LazyMotion, domAnimation, useReducedMotion } from "motion/react";
import { useEffect, useId, useRef, useState } from "react";
import { Link, usePathname } from "@/i18n/navigation";
import { SPECIALTY_ICONS } from "@/content/specialty-meta";

export interface MenuItem {
  id: string;
  name: string;
  description: string;
}

/** Disclosure-pattern mega menu (button + region), closes on Escape, outside click and navigation. */
export function ServicesMenu({ label, items, extra, allLabel }: { label: string; items: MenuItem[]; extra: { href: string; label: string }[]; allLabel: string }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const ref = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const active = pathname.startsWith("/services");

  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        btnRef.current?.focus();
      }
    };
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        ref={btnRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
        className={`inline-flex min-h-11 items-center gap-1 rounded-full px-3.5 text-[0.9375rem] font-medium transition-colors hover:bg-blush hover:text-plum ${active ? "text-plum" : "text-ink/80"}`}
      >
        {label}
        <ChevronDown className={`size-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`} aria-hidden="true" />
      </button>
      <LazyMotion features={domAnimation}>
        <AnimatePresence>
          {open && (
            <m.div
              id={panelId}
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: reduce ? 0 : -6 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="glass-strong absolute start-1/2 top-[calc(100%+0.75rem)] z-50 w-[min(46rem,90vw)] -translate-x-1/2 rounded-[1.5rem] p-3 shadow-lift rtl:translate-x-1/2"
            >
              <ul className="grid grid-cols-2 gap-1">
                {items.map((it) => {
                  const Icon = SPECIALTY_ICONS[it.id];
                  return (
                    <li key={it.id}>
                      <Link
                        href={`/services/${it.id}`}
                        className="group flex gap-3 rounded-2xl p-3 transition-colors hover:bg-blush focus-visible:bg-blush"
                      >
                        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white text-burgundy shadow-hair ring-1 ring-line">
                          {Icon && <Icon className="size-5" aria-hidden="true" />}
                        </span>
                        <span>
                          <span className="block font-semibold text-plum">{it.name}</span>
                          <span className="mt-0.5 line-clamp-2 block text-sm text-muted">{it.description}</span>
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-2 flex flex-wrap items-center gap-2 border-t border-line px-3 pt-3">
                <Link href="/services" className="rounded-full px-3 py-2 text-sm font-semibold text-pink-600 hover:bg-blush">
                  {allLabel}
                </Link>
                {extra.map((x) => (
                  <Link key={x.href} href={x.href} className="rounded-full px-3 py-2 text-sm font-medium text-plum hover:bg-blush">
                    {x.label}
                  </Link>
                ))}
              </div>
            </m.div>
          )}
        </AnimatePresence>
      </LazyMotion>
    </div>
  );
}
