"use client";

import { useEffect } from "react";
import { usePathname } from "@/i18n/navigation";

/**
 * Subtle section entrances. Content is fully visible without JavaScript and with
 * reduced motion; only below-the-fold [data-reveal] elements fade in once.
 */
export function RevealObserver() {
  const pathname = usePathname();
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-visible)"));
    const vh = window.innerHeight;
    for (const el of els) if (el.getBoundingClientRect().top < vh) el.classList.add("is-visible");
    document.documentElement.classList.add("reveal-ready");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
    );
    els.forEach((el) => !el.classList.contains("is-visible") && io.observe(el));
    return () => io.disconnect();
  }, [pathname]);
  return null;
}
