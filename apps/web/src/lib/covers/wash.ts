/**
 * The cover backgrounds and the washes that keep white text legible on them.
 * Each wash holds its text-side opacity from the left edge to the text's
 * right edge, then fades into the picture.
 */

export const coverBackgrounds = ["photo", "upload", "navy", "blue"] as const;
export type CoverBackground = (typeof coverBackgrounds)[number];

/**
 * What sits under the right edge of the text, the lightest point of the wash:
 * a colour at an opacity over the lightest thing it can cover. The layout
 * test checks white on each stays at 4.5:1 or more.
 */
export const TEXT_WASH = {
  // A photo can be white anywhere.
  image: { colour: "#0B3D59", alpha: 0.76, under: "#FFFFFF" },
  // The offer gradient's lightest stop.
  gradient: { colour: "#0B3D59", alpha: 0.5, under: "#49C0B5" },
  navy: { colour: "#0B3D59", alpha: 1, under: "#0B3D59" },
} as const;

const rgba = (hex: string, alpha: number) => {
  const n = Number.parseInt(hex.slice(1), 16);
  return `rgba(${String((n >> 16) & 255)},${String((n >> 8) & 255)},${String(n & 255)},${String(alpha)})`;
};

/**
 * The CSS background for a cover, as Satori draws it; `image` goes over the
 * photo. `textEdge` is the share of the width (0 to 1) the text reaches.
 */
export function coverWash(
  kind: "image" | "gradient" | "navy",
  textEdge: number,
): string {
  const edge = `${(textEdge * 100).toFixed(1)}%`;
  const fade = `${((textEdge + (1 - textEdge) * 0.6) * 100).toFixed(1)}%`;
  switch (kind) {
    case "image": {
      const { colour, alpha } = TEXT_WASH.image;
      return `linear-gradient(90deg, rgba(0,24,42,0.9) 0%, ${rgba(colour, alpha)} ${edge}, ${rgba("#1B75BB", 0.32)} ${fade}, ${rgba("#1B75BB", 0)} 100%)`;
    }
    case "gradient": {
      const { colour, alpha } = TEXT_WASH.gradient;
      return `linear-gradient(90deg, ${rgba(colour, alpha)} 0%, ${rgba(colour, alpha)} ${edge}, ${rgba(colour, 0)} ${fade}), linear-gradient(270deg, #49C0B5 0%, #27A9E1 40%, #1B75BB 100%)`;
    }
    case "navy":
      return `linear-gradient(90deg, #00182A 0%, ${TEXT_WASH.navy.colour} ${edge}, #1B75BB 100%)`;
  }
}
