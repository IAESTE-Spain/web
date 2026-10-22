import type { CoverSpec, Rect } from "./networks";

/** The Jost faces a cover uses: light text, its italic, and medium for host and handle. */
export type CoverFace = "light" | "italic" | "medium";

/** A line's advance width in px at `size`, from the same fonts Satori draws with. */
export type Measure = (text: string, face: CoverFace, size: number) => number;

export interface CoverText {
  /** One or two lines; the second is set in italic. */
  title: [string] | [string, string];
  lead?: string;
  /** Host and handle, set after the lead on its line. */
  meta?: string;
  /** Width over height of the logo. */
  logoAspect: number;
}

export interface PlacedLine {
  text: string;
  face: CoverFace;
  size: number;
  /** The line box: Satori centres the glyphs in it. */
  box: Rect;
}

export interface CoverLayout {
  logo: Rect;
  lines: PlacedLine[];
  rule: Rect | null;
  /** The right edge of everything drawn, where the wash may start to fade. */
  textRight: number;
}

export const LINE_HEIGHT = { title: 1.12, lead: 1.35 } as const;
/** The gap between lead and meta, in ems of the lead. */
const META_GAP = 1.4;

/**
 * Places logo and text inside the network's safe area: the logo at the top
 * left, the headline, rule and lead at the bottom left. Each line shrinks
 * until it fits the column (Satori never wraps them), and everything shrinks
 * together when the stack is taller than the safe area.
 */
export function layoutCover(
  spec: CoverSpec,
  text: CoverText,
  measure: Measure,
): CoverLayout {
  const { safe, inset } = spec;
  const left = safe.x + inset;
  const top = safe.y + inset;
  const bottom = safe.y + safe.height - inset;
  const column = Math.min(spec.column, safe.x + safe.width - inset - left);

  const faces: CoverFace[] = ["light", "italic"];
  const titleFit = Math.min(
    ...text.title.map(
      (line, i) => column / measure(line, faces[i] ?? "light", 1),
    ),
  );
  const leadParts = [text.lead, text.meta].filter((part) => part !== undefined);
  const leadWidthAt1 =
    (text.lead ? measure(text.lead, "light", 1) : 0) +
    (text.meta ? measure(text.meta, "medium", 1) : 0) +
    (leadParts.length === 2 ? META_GAP : 0);
  const leadFit = leadParts.length ? column / leadWidthAt1 : Infinity;

  // Squarer logos get more height so they read at the same weight as the wordmark.
  const logoBoost = Math.min(1.5, Math.max(1, 3.4 / text.logoAspect));
  const logoFit = column / text.logoAspect;

  const sizes = (scale: number) => {
    const title = Math.floor(Math.min(spec.title, titleFit) * scale);
    const lead = Math.floor(Math.min(spec.lead, leadFit) * scale);
    const logo = Math.floor(Math.min(spec.logo * logoBoost, logoFit) * scale);
    const ruleGap = Math.round(title * 0.42);
    const ruleWeight = Math.max(2, Math.round(title / 22));
    const textHeight =
      text.title.length * title * LINE_HEIGHT.title +
      (leadParts.length
        ? ruleGap * 2 + ruleWeight + lead * LINE_HEIGHT.lead
        : 0);
    const height = logo + Math.round(logo * 0.6) + textHeight;
    return { title, lead, logo, ruleGap, ruleWeight, textHeight, height };
  };
  const natural = sizes(1);
  const s = sizes(Math.min(1, (bottom - top) / natural.height));

  const logo: Rect = {
    x: left,
    y: top,
    width: Math.floor(s.logo * text.logoAspect),
    height: s.logo,
  };
  const lines: PlacedLine[] = [];
  let y = bottom - s.textHeight;
  text.title.forEach((line, i) => {
    const face = faces[i] ?? "light";
    const height = s.title * LINE_HEIGHT.title;
    lines.push({
      text: line,
      face,
      size: s.title,
      box: { x: left, y, width: measure(line, face, s.title), height },
    });
    y += height;
  });

  let rule: Rect | null = null;
  if (leadParts.length) {
    rule = {
      x: left,
      y: y + s.ruleGap,
      width: Math.round(s.title * 1.3),
      height: s.ruleWeight,
    };
    y += s.ruleGap * 2 + s.ruleWeight;
    const height = s.lead * LINE_HEIGHT.lead;
    let x = left;
    if (text.lead) {
      const width = measure(text.lead, "light", s.lead);
      lines.push({
        text: text.lead,
        face: "light",
        size: s.lead,
        box: { x, y, width, height },
      });
      x += width + META_GAP * s.lead;
    }
    if (text.meta) {
      lines.push({
        text: text.meta,
        face: "medium",
        size: s.lead,
        box: { x, y, width: measure(text.meta, "medium", s.lead), height },
      });
    }
  }

  const textRight = Math.max(
    logo.x + logo.width,
    ...lines.map(({ box }) => box.x + box.width),
  );
  return { logo, lines, rule, textRight };
}

export function inside(box: Rect, area: Rect): boolean {
  return (
    box.x >= area.x &&
    box.y >= area.y &&
    box.x + box.width <= area.x + area.width &&
    box.y + box.height <= area.y + area.height
  );
}
