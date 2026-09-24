import type { CSSProperties } from "react";

/**
 * Brand values for email. Mail clients ignore stylesheets and custom fonts
 * unevenly, so everything is inline and the font is a system stack.
 *
 * Navy is the IAESTE logo colour; the neutrals come from iaeste.org. The
 * brighter IAESTE blue (#1A84D7) is left out on purpose: white text on it
 * falls below WCAG AA contrast at body sizes, so buttons and links use navy.
 */
export const colors = {
  navy: "#0B3D59",
  ink: "#1A1A1A",
  muted: "#666666",
  line: "#E1E1E1",
  canvas: "#F9F9F9",
  white: "#FFFFFF",
} as const;

export const fontFamily =
  "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";

export const text: CSSProperties = {
  color: colors.ink,
  fontSize: "16px",
  lineHeight: "26px",
  margin: "0 0 16px",
};

export const heading: CSSProperties = {
  color: colors.navy,
  fontSize: "24px",
  lineHeight: "32px",
  fontWeight: 700,
  margin: "0 0 20px",
};

export const button: CSSProperties = {
  backgroundColor: colors.navy,
  borderRadius: "6px",
  color: colors.white,
  display: "inline-block",
  fontSize: "16px",
  fontWeight: 600,
  lineHeight: "24px",
  padding: "12px 24px",
  textDecoration: "none",
};

export const smallText: CSSProperties = {
  color: colors.muted,
  fontSize: "13px",
  lineHeight: "20px",
  margin: "0 0 8px",
};

export const link: CSSProperties = {
  color: colors.navy,
  textDecoration: "underline",
};
