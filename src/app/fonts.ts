import localFont from "next/font/local";

// Self-hosted from @fontsource-variable packages (no runtime calls to Google Fonts).
export const alexandriaArabic = localFont({
  src: "../../node_modules/@fontsource-variable/alexandria/files/alexandria-arabic-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-arabic",
  display: "swap",
  fallback: ["Tahoma", "Segoe UI", "sans-serif"],
});

export const alexandriaLatin = localFont({
  src: "../../node_modules/@fontsource-variable/alexandria/files/alexandria-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-arabic-latin",
  display: "swap",
  preload: false,
});

export const manrope = localFont({
  src: "../../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2",
  weight: "200 800",
  variable: "--font-latin",
  display: "swap",
  fallback: ["Segoe UI", "Helvetica Neue", "Arial", "sans-serif"],
});
