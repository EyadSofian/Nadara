"use client";

import type { ComponentProps } from "react";
import { Link, usePathname } from "@/i18n/navigation";

export function NavLink({ href, className = "", activeClassName = "", exact = false, ...props }: ComponentProps<typeof Link> & { activeClassName?: string; exact?: boolean }) {
  const pathname = usePathname();
  const target = typeof href === "string" ? href : (href.pathname ?? "/");
  const active = exact || target === "/" ? pathname === target : pathname === target || pathname.startsWith(`${target}/`);
  return <Link href={href} aria-current={active ? "page" : undefined} className={`${className} ${active ? activeClassName : ""}`} {...props} />;
}
