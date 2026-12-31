import localFont from "next/font/local";

/**
 * Urbanist, the heading font (open source, SIL OFL: see Urbanist-OFL.txt).
 * The file is variable, but it is pinned to one weight, 650, to match headings on the new verisoul.ai.
 * Every heading renders at 650, whatever font-weight its own styles ask for.
 */
export const Urbanist = localFont({
  src: "./Urbanist-Variable.woff2",
  variable: "--font-urbanist",
  weight: "650",
  display: "swap",
});
