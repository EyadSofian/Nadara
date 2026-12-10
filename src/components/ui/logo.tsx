import Image from "next/image";
import dark from "../../../public/images/brand/nadara-logo-dark.webp";
import light from "../../../public/images/brand/nadara-logo-light.webp";

/** Official logo artwork published on the clinic's anniversary site (recoloured for light backgrounds). */
export function Logo({ variant = "dark", className = "", priority = false }: { variant?: "dark" | "light"; className?: string; priority?: boolean }) {
  return (
    <Image
      src={variant === "dark" ? dark : light}
      alt="Nadara Clinic — نضارة كلينك"
      className={className}
      priority={priority}
      sizes="160px"
    />
  );
}
