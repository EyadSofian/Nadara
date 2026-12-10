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
  primary: "btn-shimmer bg-pink-600 text-white shadow-[0_6px_18px_rgba(194,0,90,0.18)] hover:bg-burgundy",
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

export function WhatsAppIcon(props: ComponentProps<"svg">) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true" focusable="false" {...props}>
      <path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.98L2 22l5.17-1.5A9.93 9.93 0 1 0 12.04 2Zm0 18.1a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.07.89.9-2.98-.2-.31a8.2 8.2 0 1 1 6.85 3.73Zm4.5-6.13c-.25-.12-1.46-.72-1.69-.8-.23-.08-.39-.12-.55.12-.16.25-.63.8-.78.96-.14.17-.29.19-.53.06-.25-.12-1.04-.38-1.98-1.22-.73-.65-1.22-1.46-1.37-1.7-.14-.25-.01-.38.11-.5.11-.11.25-.29.37-.43.12-.15.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47a.9.9 0 0 0-.65.31c-.23.25-.86.84-.86 2.05s.88 2.38 1 2.54c.13.17 1.73 2.64 4.2 3.7.59.26 1.05.41 1.4.52.6.19 1.13.16 1.56.1.48-.07 1.46-.6 1.67-1.17.2-.58.2-1.07.14-1.17-.06-.1-.22-.17-.47-.29Z" />
    </svg>
  );
}

/** Primary contact button: opens a WhatsApp chat with the clinic in a new tab. */
export function WhatsAppButton({
  href,
  children,
  variant = "primary",
  size = "md",
  className = "",
  srNote,
}: {
  href: string;
  children: ReactNode;
  variant?: BtnVariant;
  size?: "md" | "lg";
  className?: string;
  srNote?: string;
}) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`${buttonClass(variant, size)} ${className}`} data-testid="whatsapp-cta">
      <WhatsAppIcon className="size-5" />
      {children}
      {srNote && <span className="sr-only"> {srNote}</span>}
    </a>
  );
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
          <stop offset="0" stopColor="#E90069" stopOpacity="0.06" />
          <stop offset="1" stopColor="#781853" stopOpacity="0.05" />
        </linearGradient>
      </defs>
      <path d="M0 170 C 360 130, 1080 210, 1440 160 L 1440 220 L 0 220 Z" fill="url(#lc-g)" />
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
