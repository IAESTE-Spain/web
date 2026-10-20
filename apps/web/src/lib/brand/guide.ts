/**
 * The facts behind the brand page: colour values, logo files and links.
 * Its words are in the CMS global `brand`.
 */

/** The official IAESTE palette, as `packages/ui/src/styles/theme.css` sets it. */
export const brandSwatches = [
  { key: "navy", hex: "#0B3D59", onDark: true },
  { key: "blue", hex: "#1A84D7", onDark: true },
  { key: "blueStrong", hex: "#1776C0", onDark: true },
  { key: "blueSecondary", hex: "#1B75BB", onDark: true },
  { key: "sky", hex: "#6AB3ED", onDark: false },
  { key: "paper", hex: "#F9F9F9", onDark: false },
  { key: "line", hex: "#E1E1E1", onDark: false },
  { key: "grey", hex: "#7A7A7A", onDark: true },
  { key: "ink", hex: "#1A1A1A", onDark: true },
] as const;

/** IAESTE's internship offer gradients. */
export const brandGradients = [
  { key: "blue", stops: ["#49C0B5", "#27A9E1", "#1B75BB"] },
  { key: "green", stops: ["#D6DF23", "#8CC63E", "#38B449"] },
] as const;

/** CSS for a gradient: the middle colour sits at 35%, as IAESTE draws it. */
export function gradientCss(stops: readonly [string, string, string]): string {
  return `linear-gradient(135deg, ${stops[0]} 0%, ${stops[1]} 35%, ${stops[2]} 100%)`;
}

/** The official IAESTE Spain artwork in `public/brand`. */
export const spainLogos = {
  horizontal: {
    navy: "/brand/spain-horizontal-navy.svg",
    white: "/brand/spain-horizontal-white.svg",
  },
  vertical: {
    navy: "/brand/spain-vertical-navy.svg",
    white: "/brand/spain-vertical-white.svg",
  },
} as const;

/** The original IAESTE Spain print files, in navy. */
export const spainEps = {
  horizontal: "/brand/spain-horizontal.eps",
  vertical: "/brand/spain-vertical.eps",
} as const;

const iaesteFiles = (name: string, ext = "svg") => ({
  navy: `/brand/iaeste/${name}-navy.${ext}`,
  white: `/brand/iaeste/${name}-white.${ext}`,
});

/**
 * IAESTE international's own logos in `public/brand/iaeste`, keyed by the
 * slug their downloads are named after. The emblem and the full name have
 * one layout, shown for both.
 */
export const iaesteLogos = {
  international: {
    horizontal: iaesteFiles("horizontal"),
    vertical: iaesteFiles("vertical"),
  },
  tagline: {
    horizontal: iaesteFiles("tagline-horizontal", "png"),
    vertical: iaesteFiles("tagline-vertical", "png"),
  },
  emblem: {
    horizontal: iaesteFiles("emblem"),
    vertical: iaesteFiles("emblem"),
  },
  "full-name": {
    horizontal: iaesteFiles("full-name"),
    vertical: iaesteFiles("full-name"),
  },
} as const;

export const brandLinks = {
  geist: "https://fonts.google.com/specimen/Geist",
  pexels: "https://www.pexels.com",
} as const;

export type LogoLayout = "horizontal" | "vertical";
export type LogoColour = "navy" | "white";

/**
 * A committee's logo in the official format, drawn by
 * `scripts/build-committee-logos.ts` into `public/brand/committees`.
 */
export function committeeLogo(
  slug: string,
  layout: LogoLayout,
  colour: LogoColour,
): string {
  return `/brand/committees/${slug}-${layout}-${colour}.svg`;
}

/** «595 kB» or «1,3 MB», in the page's locale. */
export function formatBytes(bytes: number, locale: string): string {
  const mb = bytes >= 1_000_000;
  return new Intl.NumberFormat(locale, {
    style: "unit",
    unit: mb ? "megabyte" : "kilobyte",
    maximumFractionDigits: mb ? 1 : 0,
  }).format(mb ? bytes / 1_000_000 : bytes / 1000);
}
