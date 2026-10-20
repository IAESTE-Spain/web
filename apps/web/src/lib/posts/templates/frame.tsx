import type { ReactNode } from "react";

import type { Backdrop, OfferGradient, PostFormat, PostFrame } from "../types";
import { OG_COLORS } from "@/lib/og/card";
import { POST_SIZES } from "../types";

/**
 * Shared pieces of the post templates. Satori supports a subset of CSS
 * (flexbox, no grid, no classes), so everything is inline styles and the
 * hex values are the official IAESTE colours.
 */
export const COLORS = {
  ...OG_COLORS,
  secondary: "#1B75BB",
  white: "#FFFFFF",
  muted: "rgba(255,255,255,0.74)",
  hairline: "rgba(255,255,255,0.22)",
} as const;

/** Instagram draws its own UI over a story's top ~250px and bottom ~340px. */
const SAFE_AREA: Record<
  PostFormat,
  { top: number; bottom: number; side: number }
> = {
  feed: { top: 72, bottom: 72, side: 72 },
  story: { top: 264, bottom: 360, side: 80 },
};

/** The narrower content width of the two formats (the story's). */
const CONTENT_WIDTH = 920;

/**
 * The first size whose length limit fits `text`, else the smallest, capped
 * so the longest word fits on one line: Satori wraps at spaces only, so a long
 * compound word would run off the post. Geist bold measures about 0.5em a glyph.
 */
export function fitSize(
  text: string,
  steps: readonly [number, number][],
): number {
  const size =
    steps.find(([max]) => text.length <= max)?.[1] ??
    Math.min(...steps.map(([, step]) => step));
  const longestWord = Math.max(...text.split(/\s+/).map((word) => word.length));
  return Math.min(size, Math.floor(CONTENT_WIDTH / (longestWord * 0.54)));
}

export const NIGHT_GRADIENT = `radial-gradient(120% 75% at 90% 0%, ${COLORS.blue} 0%, ${COLORS.navy} 42%, ${COLORS.night} 82%)`;

/**
 * IAESTE's official offer gradients, run from the light stop at the bottom
 * right to the dark stop at the top left, where the brand bar sits. White on
 * the green's dark stop is still under 3:1, so green gets a navy wash over
 * that corner.
 */
export const GRADIENTS: Record<OfferGradient, string> = {
  blue: "linear-gradient(315deg, #49C0B5 0%, #27A9E1 35%, #1B75BB 100%)",
  green:
    "linear-gradient(315deg, rgba(0,24,42,0) 20%, rgba(0,24,42,0.6) 100%), linear-gradient(315deg, #D6DF23 0%, #8CC63E 35%, #38B449 100%)",
};

/** A scrim that keeps white text at the bottom of a photo legible. */
export const PHOTO_SCRIM =
  "linear-gradient(180deg, rgba(0,24,42,0.6) 0%, rgba(0,24,42,0) 24%, rgba(0,24,42,0.1) 42%, rgba(0,24,42,0.82) 68%, rgba(0,24,42,0.97) 100%)";

/**
 * A navy wash for the gradients under text at the bottom: white on their
 * light stops is under 3:1 without it.
 */
export const GRADIENT_BOTTOM_WASH =
  "linear-gradient(180deg, rgba(0,24,42,0.2) 0%, rgba(0,24,42,0) 22%, rgba(0,24,42,0.45) 52%, rgba(0,24,42,0.6) 100%)";

/** How a template darkens each kind of background for its white text. */
export interface Washes {
  /** Over a photo or an uploaded image. */
  image: string;
  /** Over the gradients; none leaves them as they are. */
  gradient?: string;
  /** The navy look; NIGHT_GRADIENT if not given. */
  navy?: string;
}

/** A full-bleed photo under a scrim. */
function PhotoBackdrop({
  src,
  format,
  scrim,
}: {
  src: string;
  format: PostFormat;
  scrim?: string;
}) {
  const { width, height } = POST_SIZES[format];
  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width,
        height,
        display: "flex",
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- Satori renders plain <img>. */}
      <img
        src={src}
        alt=""
        width={width}
        height={height}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width,
          height,
          objectFit: "cover",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width,
          height,
          display: "flex",
          backgroundImage: scrim,
        }}
      />
    </div>
  );
}

/** The emblem, large and faint, so a post without a photo is not a flat field. */
function EmblemWatermark({
  emblem,
  format,
}: {
  emblem: string;
  format: PostFormat;
}) {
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
        top: format === "story" ? 140 : 40,
        opacity: 0.06,
      }}
    />
  );
}

function BrandBar({ emblem, label }: { emblem: string; label?: string }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        {/* eslint-disable-next-line @next/next/no-img-element -- Satori renders plain <img>. */}
        <img src={emblem} alt="" width={64} height={69} />
        <div
          style={{
            display: "flex",
            fontSize: 34,
            fontWeight: 700,
            letterSpacing: -0.5,
          }}
        >
          IAESTE España
        </div>
      </div>
      {label ? (
        <div
          style={{
            display: "flex",
            fontSize: 26,
            fontWeight: 600,
            padding: "10px 24px",
            borderRadius: 999,
            border: `2px solid ${COLORS.hairline}`,
            backgroundColor: "rgba(0,24,42,0.28)",
          }}
        >
          {label}
        </div>
      ) : null}
    </div>
  );
}

export function Footer({ host, handle }: { host: string; handle?: string }) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        fontSize: 26,
        fontWeight: 600,
        color: COLORS.muted,
      }}
    >
      <div style={{ display: "flex" }}>{host}</div>
      {handle ? <div style={{ display: "flex" }}>{handle}</div> : null}
    </div>
  );
}

/**
 * The post canvas: background, brand bar, the template's content pushed to
 * the bottom of the safe area, and the footer. `footer={false}` lets a
 * template place host and handle itself.
 */
export function PostCanvas({
  frame,
  label,
  backdrop,
  washes,
  footer = true,
  children,
}: {
  frame: PostFrame;
  label?: string;
  backdrop: Backdrop;
  washes: Washes;
  footer?: boolean;
  children: ReactNode;
}) {
  const safe = SAFE_AREA[frame.format];
  const backgroundImage =
    backdrop.kind === "gradient"
      ? [washes.gradient, GRADIENTS[backdrop.gradient]]
          .filter(Boolean)
          .join(", ")
      : backdrop.kind === "navy"
        ? (washes.navy ?? NIGHT_GRADIENT)
        : undefined;
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        position: "relative",
        fontFamily: "Geist",
        color: COLORS.white,
        backgroundColor: COLORS.night,
        ...(backgroundImage ? { backgroundImage } : {}),
      }}
    >
      {backdrop.kind === "image" ? (
        <PhotoBackdrop
          src={backdrop.src}
          format={frame.format}
          scrim={washes.image}
        />
      ) : null}
      {backdrop.kind === "navy" ? (
        <EmblemWatermark emblem={frame.emblem} format={frame.format} />
      ) : null}
      <div
        style={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          width: "100%",
          padding: `${String(safe.top)}px ${String(safe.side)}px ${String(safe.bottom)}px`,
        }}
      >
        <BrandBar emblem={frame.emblem} label={label} />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            flexGrow: 1,
            justifyContent: "flex-end",
            paddingTop: 48,
          }}
        >
          {children}
        </div>
        {footer ? (
          <div
            style={{ display: "flex", flexDirection: "column", paddingTop: 56 }}
          >
            <Footer host={frame.host} handle={frame.handle} />
          </div>
        ) : null}
      </div>
    </div>
  );
}
