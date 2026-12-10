import type { ComponentProps, ReactNode } from "react";
import { Link } from "@/i18n/navigation";

export function Container({ className = "", ...props }: ComponentProps<"div">) {
  return <div className={`mx-auto w-full max-w-[1320px] px-5 sm:px-8 ${className}`} {...props} />;
}

export function Section({ className = "", ...props }: ComponentProps<"section">) {
  return <section className={`py-16 sm:py-20 lg:py-24 ${className}`} {...props} />;
}

export function SectionHeading({
  eyebrow,
  title,
  body,
  id,
  align = "start",
  action,
  as: Tag = "h2",
}: {
  eyebrow?: string;
  title: string;
  body?: string;
  id?: string;
  align?: "start" | "center";
  action?: ReactNode;
  as?: "h1" | "h2";
}) {
  return (
    <div className={`flex flex-col gap-6 md:flex-row md:items-end md:justify-between ${align === "center" ? "text-center md:flex-col md:items-center" : ""}`}>
      <div className={`max-w-2xl ${align === "center" ? "mx-auto" : ""}`}>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <Tag id={id} className={`mt-3 font-semibold text-plum ${Tag === "h1" ? "text-3xl sm:text-4xl lg:text-5xl" : "text-2xl sm:text-3xl lg:text-[2.5rem]"}`}>
          {title}
        </Tag>
        {body && <p className="mt-4 text-base text-muted sm:text-lg">{body}</p>}
      </div>
      {action}
    </div>
  );
}

type BtnVariant = "primary" | "secondary" | "ghost" | "light";

const variants: Record<BtnVariant, string> = {
  primary: "btn-shimmer bg-pink-600 text-white shadow-[0_10px_30px_rgba(194,0,90,0.28)] hover:bg-burgundy",
  secondary: "border border-plum/20 bg-white/80 text-plum hover:border-plum/40 hover:bg-white",
  ghost: "text-plum hover:bg-blush",
  light: "bg-white text-plum hover:bg-champagne-200",
};

export const buttonClass = (variant: BtnVariant = "primary", size: "md" | "lg" = "md") =>
  `inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-[background-color,border-color,color,transform] duration-200 ease-out active:scale-[0.98] ${
    size === "lg" ? "min-h-12 px-7 text-base" : "min-h-11 px-5 text-[0.9375rem]"
  } ${variants[variant]}`;

export function ButtonLink({
  variant = "primary",
  size = "md",
  className = "",
  ...props
}: ComponentProps<typeof Link> & { variant?: BtnVariant; size?: "md" | "lg" }) {
  return <Link className={`${buttonClass(variant, size)} ${className}`} {...props} />;
}

export function ExternalLink({ className = "", children, srNote, ...props }: ComponentProps<"a"> & { srNote?: string }) {
  return (
    <a target="_blank" rel="noopener noreferrer" className={className} {...props}>
      {children}
      {srNote && <span className="sr-only"> {srNote}</span>}
    </a>
  );
}

export function Pill({ children, tone = "plum" }: { children: ReactNode; tone?: "plum" | "pink" | "champagne" | "muted" }) {
  const tones = {
    plum: "bg-plum/8 text-plum ring-plum/15",
    pink: "bg-pink/8 text-pink-600 ring-pink/20",
    champagne: "bg-champagne-200 text-plum ring-champagne",
    muted: "bg-white text-muted ring-line",
  };
  return <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ring-1 ${tones[tone]}`}>{children}</span>;
}

/** Decorative SVG liquid curve (static). */
export function LiquidCurve({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 1440 220" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="lc-g" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#E90069" stopOpacity="0.18" />
          <stop offset="0.55" stopColor="#E8C6A7" stopOpacity="0.35" />
          <stop offset="1" stopColor="#781853" stopOpacity="0.14" />
        </linearGradient>
      </defs>
      <path d="M0 120 C 240 40, 420 200, 720 130 S 1200 30, 1440 110 L 1440 220 L 0 220 Z" fill="url(#lc-g)" />
      <path d="M0 150 C 280 90, 520 220, 820 150 S 1260 80, 1440 140" fill="none" stroke="#fff" strokeOpacity="0.7" strokeWidth="1.5" />
    </svg>
  );
}

export function FacebookIcon(props: ComponentProps<"svg">) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true" focusable="false" {...props}>
      <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.4H8v3h2.6V21h2.9z" />
    </svg>
  );
}

export function InstagramIcon(props: ComponentProps<"svg">) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" focusable="false" {...props}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}
