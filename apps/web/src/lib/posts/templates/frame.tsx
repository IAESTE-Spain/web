import type { ReactNode } from "react";

import type { Backdrop, OfferGradient, PostFormat, PostFrame } from "../types";
import { OG_COLORS } from "@/lib/og/card";
import { POST_SIZES } from "../types";

/**
 * Shared pieces of the post templates, after IAESTE's own Instagram posts: a
 * photo washed in blue from one corner, a light headline with an italic line,
 * a short rule, a light lead and a white pill. Satori supports a subset of
 * CSS (flexbox, no grid, no classes), so everything is inline styles and the
 * hex values are the official IAESTE colours.
 */
export const COLORS = {
  ...OG_COLORS,
  secondary: "#1B75BB",
  white: "#FFFFFF",
} as const;

/** Instagram draws its own UI over a story's top ~250px and bottom ~340px. */
export const SAFE_AREA: Record<
  PostFormat,
  { top: number; bottom: number; side: number }
> = {
  feed: { top: 72, bottom: 72, side: 80 },
  story: { top: 264, bottom: 360, side: 80 },
};

/** The width text can take on both formats. */
const CONTENT_WIDTH = 920;

/**
 * The first size whose length limit fits `text`, else the smallest, capped
 * so the longest word fits on one line of `width`: Satori wraps at spaces
 * only, so a long compound word would run off the post. Jost's widest weight
 * used here (500) measures under 0.5em a glyph in real words.
 */
export function fitSize(
  text: string,
  steps: readonly [number, number][],
  width = CONTENT_WIDTH,
): number {
  const size =
    steps.find(([max]) => text.length <= max)?.[1] ??
    Math.min(...steps.map(([, step]) => step));
  const longestWord = Math.max(...text.split(/\s+/).map((word) => word.length));
  return Math.min(size, Math.floor(width / (longestWord * 0.5)));
}

/** IAESTE's official offer gradients, light stop first. */
export const GRADIENT_STOPS: Record<OfferGradient, string> = {
  blue: "#49C0B5 0%, #27A9E1 35%, #1B75BB 100%",
  green: "#D6DF23 0%, #8CC63E 35%, #38B449 100%",
};

/**
 * The gradients as most posts use them: from the dark stop at the top left,
 * where the text starts, to the light one at the bottom right.
 */
export const GRADIENTS: Record<OfferGradient, string> = {
  blue: `linear-gradient(315deg, ${GRADIENT_STOPS.blue})`,
  green: `linear-gradient(315deg, ${GRADIENT_STOPS.green})`,
};

/**
 * White on the gradients' light stops is under 3:1, so they get a wash that
 * brings white to 4.5:1 wherever text can reach; green is lighter throughout
 * and needs more of it. The footer band covers the lightest corner.
 */
const GRADIENT_WASH: Record<OfferGradient, string> = {
  blue: "linear-gradient(160deg, rgba(11,61,89,0.45) 0%, rgba(11,61,89,0.42) 50%, rgba(11,61,89,0.36) 75%, rgba(11,61,89,0.3) 100%)",
  green:
    "linear-gradient(160deg, rgba(0,40,30,0.62) 0%, rgba(0,40,30,0.56) 45%, rgba(0,40,30,0.47) 75%, rgba(0,40,30,0.5) 100%)",
};

/**
 * IAESTE blue washed over a photo from its top left corner, where the text
 * sits. Up to where the text reaches it is dark enough for white text on a
 * white sky.
 */
export const PHOTO_WASH =
  "radial-gradient(190% 110% at 0% 0%, rgba(8,48,84,0.95) 0%, rgba(14,78,134,0.9) 50%, rgba(27,117,187,0.55) 72%, rgba(27,117,187,0.15) 100%)";

/**
 * The colour of the band behind the footer, which sits low where the washes
 * above are lightest: on the gradients it adds to their wash, on a photo it
 * has to stand alone.
 */
const FOOTER_BAND = {
  gradient: "rgba(11,61,89,0.35)",
  image: "rgba(8,48,80,0.85)",
};

/** A band from the bottom edge to just above the footer, which moves with the format's safe area. */
function footerBand(format: PostFormat, color: string): string {
  const { height } = POST_SIZES[format];
  const { bottom } = SAFE_AREA[format];
  const solid = ((bottom + 70) / height) * 100;
  const fade = ((bottom + 420) / height) * 100;
  return `linear-gradient(0deg, ${color} 0%, ${color} ${solid.toFixed(1)}%, transparent ${fade.toFixed(1)}%)`;
}

/** The background of a post, with its wash, behind the content. */
function Background({
  backdrop,
  format,
  emblem,
  wash,
}: {
  backdrop: Backdrop;
  format: PostFormat;
  emblem: string;
  wash: string;
}) {
  const { width, height } = POST_SIZES[format];
  const fill = {
    position: "absolute",
    top: 0,
    left: 0,
    width,
    height,
  } as const;
  if (backdrop.kind === "navy") {
    // The emblem, large and faint, so the flat navy is not an empty field.
    const size = format === "story" ? 1100 : 940;
    return (
      // eslint-disable-next-line @next/next/no-img-element -- Satori renders plain <img>.
      <img
        src={emblem}
        alt=""
        width={size}
        height={Math.round((size * 647) / 602)}
        style={{
          position: "absolute",
          right: -Math.round(size * 0.36),
          bottom: format === "story" ? 220 : 40,
          opacity: 0.07,
        }}
      />
    );
  }
  if (backdrop.kind === "gradient") {
    return (
      <div
        style={{
          ...fill,
          display: "flex",
          backgroundImage: `${footerBand(format, FOOTER_BAND.gradient)}, ${GRADIENT_WASH[backdrop.gradient]}, ${GRADIENTS[backdrop.gradient]}`,
        }}
      />
    );
  }
  return (
    <div style={{ ...fill, display: "flex" }}>
      {/* eslint-disable-next-line @next/next/no-img-element -- Satori renders plain <img>. */}
      <img
        src={backdrop.src}
        alt=""
        width={width}
        height={height}
        style={{ ...fill, objectFit: "cover" }}
      />
      <div
        style={{
          ...fill,
          display: "flex",
          backgroundImage: `${footerBand(format, FOOTER_BAND.image)}, ${wash}`,
        }}
      />
    </div>
  );
}

/** The emblem and its name, e.g. "IAESTE España", with the template's name on the right. */
export function BrandBar({
  emblem,
  brand,
  label,
}: {
  emblem: string;
  brand?: string;
  label?: string;
}) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        {/* eslint-disable-next-line @next/next/no-img-element -- Satori renders plain <img>. */}
        <img src={emblem} alt="" width={60} height={64} />
        {brand ? (
          <div style={{ display: "flex", fontSize: 34, fontWeight: 500 }}>
            {brand}
          </div>
        ) : null}
      </div>
      {label ? (
        <div style={{ display: "flex", fontSize: 28, fontWeight: 300 }}>
          {label}
        </div>
      ) : null}
    </div>
  );
}

export function Footer({ host, handle }: { host?: string; handle?: string }) {
  if (!host && !handle) return null;
  return (
    <div
      style={{
        display: "flex",
        justifyContent: host && handle ? "space-between" : "center",
        gap: 32,
        fontSize: 26,
        fontWeight: 400,
      }}
    >
      {host ? <div style={{ display: "flex" }}>{host}</div> : null}
      {handle ? <div style={{ display: "flex" }}>{handle}</div> : null}
    </div>
  );
}

/** The short thin rule between headline and lead. */
export function Rule() {
  return (
    <div
      style={{
        display: "flex",
        width: 112,
        height: 3,
        margin: "40px 0",
        backgroundColor: COLORS.white,
      }}
    />
  );
}

/** The white pill with bold blue text and an arrow. */
export function Chip({ children }: { children: string }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        alignSelf: "flex-end",
        gap: 16,
        marginTop: 48,
        padding: "16px 30px 18px 34px",
        borderRadius: 999,
        backgroundColor: COLORS.white,
        // Blue-secondary: the brand blue is under 4.5:1 on white.
        color: COLORS.secondary,
        fontSize: 30,
        fontWeight: 700,
      }}
    >
      {children}
      {/* Jost has no arrow glyph. */}
      <svg width="34" height="20" viewBox="0 0 34 20" fill="none">
        <path
          d="M2 10h28M22 2l8 8-8 8"
          stroke={COLORS.secondary}
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

/**
 * The statement: a light headline with an optional italic line, the rule, a
 * light lead and the chip. The headline's size fits the longer of its lines.
 */
export function Statement({
  headline,
  italic,
  lead,
  chip,
  sizes,
}: {
  headline: string;
  italic?: string;
  lead?: ReactNode;
  chip?: string;
  sizes: readonly [number, number][];
}) {
  const fontSize = Math.min(
    fitSize(headline, sizes),
    italic ? fitSize(italic, sizes) : Infinity,
  );
  return (
    <div style={{ display: "flex", flexDirection: "column" }}>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          fontSize,
          fontWeight: 300,
          lineHeight: 1.1,
          letterSpacing: -1,
        }}
      >
        <div style={{ display: "flex" }}>{headline}</div>
        {italic ? (
          <div
            style={{ display: "flex", fontWeight: 400, fontStyle: "italic" }}
          >
            {italic}
          </div>
        ) : null}
      </div>
      {/* Satori lays a fragment out as a row, so the rule and lead stay separate. */}
      {lead ? <Rule /> : null}
      {lead ? (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 6,
            fontSize: 38,
            fontWeight: 300,
            lineHeight: 1.3,
            maxWidth: 820,
          }}
        >
          {lead}
        </div>
      ) : null}
      {chip ? <Chip>{chip}</Chip> : null}
    </div>
  );
}

/**
 * The post canvas: the background and its wash, the brand bar, the
 * template's content under it and the footer at the bottom of the safe area.
 */
export function PostCanvas({
  frame,
  label,
  backdrop,
  wash = PHOTO_WASH,
  children,
}: {
  frame: PostFrame;
  label?: string;
  backdrop: Backdrop;
  /** The wash over an image; PHOTO_WASH unless the template needs more. */
  wash?: string;
  children: ReactNode;
}) {
  const safe = SAFE_AREA[frame.format];
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        position: "relative",
        fontFamily: "Jost",
        color: COLORS.white,
        backgroundColor: COLORS.navy,
      }}
    >
      <Background
        backdrop={backdrop}
        format={frame.format}
        emblem={frame.emblem}
        wash={wash}
      />
      <div
        style={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          width: "100%",
          padding: `${String(safe.top)}px ${String(safe.side)}px ${String(safe.bottom)}px`,
        }}
      >
        <BrandBar emblem={frame.emblem} brand={frame.brand} label={label} />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            flexGrow: 1,
            paddingTop: frame.format === "story" ? 120 : 88,
          }}
        >
          {children}
        </div>
        <div
          style={{ display: "flex", flexDirection: "column", paddingTop: 48 }}
        >
          <Footer host={frame.host} handle={frame.handle} />
        </div>
      </div>
    </div>
  );
}
