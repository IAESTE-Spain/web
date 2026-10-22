/**
 * Profile cover images for a committee's social pages: each network's size,
 * the area every device shows, and the type sizes the layout starts from.
 */

export const coverNetworks = ["linkedin", "facebook", "youtube", "x"] as const;
export type CoverNetwork = (typeof coverNetworks)[number];

export interface Rect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface CoverSpec {
  width: number;
  height: number;
  /** What every device shows; logo and text stay inside it. */
  safe: Rect;
  /** Space between the safe area's edge and the content. */
  inset: number;
  /** The widest the text column gets, so the photo keeps the far side. */
  column: number;
  /** The IAESTE logo's height; other logos fit around it. */
  logo: number;
  /** Headline size before it shrinks to fit. */
  title: number;
  /** The short line's size, and the host and handle beside it. */
  lead: number;
}

export const COVERS: Record<CoverNetwork, CoverSpec> = {
  // LinkedIn pages crop to 1128x191, the middle 268 px of the height, and
  // the page logo covers the left quarter.
  linkedin: {
    width: 1584,
    height: 396,
    safe: { x: 396, y: 64, width: 1188, height: 268 },
    inset: 24,
    column: 680,
    logo: 46,
    title: 40,
    lead: 20,
  },
  // Facebook's phone app shows the centred 16:9 crop.
  facebook: {
    width: 1640,
    height: 624,
    safe: { x: 265, y: 0, width: 1110, height: 624 },
    inset: 64,
    column: 660,
    logo: 72,
    title: 60,
    lead: 26,
  },
  // YouTube shows only the centred 1235x338 on phones.
  youtube: {
    width: 2048,
    height: 1152,
    safe: { x: 406, y: 407, width: 1235, height: 338 },
    inset: 28,
    column: 720,
    logo: 56,
    title: 48,
    lead: 22,
  },
  // X crops the top and bottom on phones, and the profile photo covers the
  // bottom left.
  x: {
    width: 1500,
    height: 500,
    safe: { x: 400, y: 70, width: 1030, height: 360 },
    inset: 28,
    column: 640,
    logo: 52,
    title: 48,
    lead: 22,
  },
};

/** The longest each cover text may be. */
export const COVER_LIMITS = {
  title: 48,
  italic: 48,
  lead: 80,
  host: 40,
  handle: 40,
} as const;

/** Width over height of the IAESTE horizontal logos (every committee's too). */
export const LOGO_ASPECT = 431.13 / 128.14;
