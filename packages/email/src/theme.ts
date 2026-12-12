import type { CSSProperties } from "react";

/**
 * The site's design tokens (`@iaeste/ui` theme.css), as values mail clients
 * understand. Clients ignore stylesheets, custom properties and OKLCH
 * unevenly, so every colour is hex and every style is inline. The derived
 * OKLCH tokens are converted to their nearest sRGB hex.
 *
 * White text never sits on the bright IAESTE blue (#1A84D7): it falls below
 * WCAG AA at body sizes, so buttons and links use `blueStrong`, as on the site.
 */
export const colors = {
  navy: "#0B3D59",
  blueStrong: "#1776C0",
  blueSecondary: "#1B75BB",
  blueDeep: "#0260A3",
  sky: "#6AB3ED",
  night: "#00182A",
  paper: "#FBFAF7",
  paperDeep: "#F2F0EB",
  ink: "#1A1A1A",
  inkSoft: "#52595E",
  line: "#E1E1E1",
  white: "#FFFFFF",
  /** White at 75% and 60% over `night`, flattened: Outlook drops alpha. */
  onNight: "#BFC5CA",
  onNightMuted: "#99A3AA",
} as const;

/**
 * The site sets Jost, which mail clients cannot load reliably. Futura, its
 * model, ships with every Apple device; the rest fall back to system sans.
 */
export const fontFamily =
  "Jost, Futura, 'Avenir Next', 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";

export const radius = "14px";

export const text: CSSProperties = {
  color: colors.ink,
  fontSize: "16px",
  lineHeight: "26px",
  margin: "0 0 16px",
};

/** The display voice: semibold, lightly tracked. */
export const heading: CSSProperties = {
  color: colors.navy,
  fontSize: "22px",
  lineHeight: "28px",
  fontWeight: 600,
  letterSpacing: "-0.015em",
  margin: "28px 0 12px",
};

export const smallText: CSSProperties = {
  color: colors.inkSoft,
  fontSize: "14px",
  lineHeight: "22px",
  margin: "0 0 8px",
};

export const link: CSSProperties = {
  color: colors.blueStrong,
  fontWeight: 600,
  textDecoration: "underline",
};

/** The site's primary button: an IAESTE blue pill. */
export const button: CSSProperties = {
  backgroundColor: colors.blueStrong,
  borderRadius: "999px",
  color: colors.white,
  display: "inline-block",
  fontSize: "16px",
  fontWeight: 700,
  lineHeight: "24px",
  padding: "14px 28px",
  textDecoration: "none",
};
