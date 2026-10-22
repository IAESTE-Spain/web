import type { ExperiencePost, PostFrame } from "../types";
import { POST_SIZES } from "../types";
import { BrandBar, COLORS, fitSize, GRADIENTS, SAFE_AREA } from "./frame";

/**
 * The panel's blue, a little deeper than the brand blue so white text keeps
 * 4.5:1 even where a white photo shows through it.
 */
const PANEL = "rgba(22,104,170,0.93)";

/** How far the panel reaches across the post: at its widest, and at the top and bottom edges. */
const PANEL_REACH = { middle: 0.68, edge: 0.48 };

/** The text column, which stays clear of the panel's curve from top to bottom. */
const TEXT_WIDTH = 520;

const NAME_SIZES: [number, number][] = [
  [10, 108],
  [18, 88],
  [Infinity, 72],
];

const QUOTE_SIZES: [number, number][] = [
  [90, 50],
  [160, 44],
  [Infinity, 38],
];

/** Material Symbols' filled "home" and "flight", on a 24px grid. */
const ICONS = {
  home: "M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z",
  flight:
    "M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z",
};

function Place({ icon, name }: { icon: keyof typeof ICONS; name: string }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
      <svg
        width={46}
        height={46}
        viewBox="0 0 24 24"
        style={
          icon === "flight"
            ? { flexShrink: 0, transform: "rotate(90deg)" }
            : { flexShrink: 0 }
        }
      >
        <path d={ICONS[icon]} fill={COLORS.white} />
      </svg>
      <div style={{ display: "flex", fontSize: 48, fontWeight: 600 }}>
        {name}
      </div>
    </div>
  );
}

/**
 * After IAESTE's intern spotlights: the photo, a curved blue panel over its
 * left side with the name, home and host countries and the quote, and the
 * tagline up the right edge.
 */
export function ExperiencePortrait({
  data,
  frame,
}: {
  data: ExperiencePost;
  frame: PostFrame;
}) {
  const { width, height } = POST_SIZES[frame.format];
  const safe = SAFE_AREA[frame.format];

  // A circle through the panel's top, widest and bottom points.
  const sag = (PANEL_REACH.middle - PANEL_REACH.edge) * width;
  const radius = ((height / 2) ** 2 + sag ** 2) / (2 * sag);
  const centreX = PANEL_REACH.middle * width - radius;

  // The photo sits right of centre, so the person stays clear of the panel.
  const photoShift = Math.round(width * 0.22);

  const taglineLength = height - safe.top - safe.bottom;
  // "Work. Experience. Discover." spans nine tenths of the edge; a longer
  // tagline shrinks to fit, a shorter one keeps that size.
  const taglineSize = Math.round(
    (taglineLength * 0.9) / (Math.max(data.tagline?.length ?? 0, 27) * 0.5),
  );
  const taglineBand = Math.round(taglineSize * 1.25);

  const quote = data.quote ? `“${data.quote}”` : undefined;

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        position: "relative",
        overflow: "hidden",
        fontFamily: "Jost",
        color: COLORS.white,
        backgroundColor: COLORS.navy,
        ...(data.backdrop.kind === "gradient" && {
          backgroundImage: GRADIENTS[data.backdrop.gradient],
        }),
      }}
    >
      {data.backdrop.kind === "image" ? (
        // eslint-disable-next-line @next/next/no-img-element -- Satori renders plain <img>.
        <img
          src={data.backdrop.src}
          alt=""
          width={width}
          height={height}
          style={{
            position: "absolute",
            top: 0,
            left: photoShift,
            width,
            height,
            objectFit: "cover",
          }}
        />
      ) : null}
      {/* Fades the shifted photo's left edge, which the panel only half hides. */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: photoShift,
          width: 240,
          height,
          display: "flex",
          backgroundImage: `linear-gradient(90deg, ${COLORS.navy} 0%, rgba(11,61,89,0) 100%)`,
        }}
      />
      {/* Keeps the tagline legible over a light photo. */}
      <div
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          width: 280,
          height,
          display: "flex",
          backgroundImage:
            "linear-gradient(270deg, rgba(0,24,42,0.45) 0%, rgba(0,24,42,0) 100%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: Math.round(centreX - radius),
          top: Math.round(height / 2 - radius),
          width: Math.round(radius * 2),
          height: Math.round(radius * 2),
          borderRadius: Math.round(radius),
          display: "flex",
          backgroundColor: PANEL,
        }}
      />
      {data.tagline ? (
        <div
          style={{
            position: "absolute",
            top: Math.round(safe.top + taglineLength / 2 - taglineBand / 2),
            left: Math.round(width - 36 - taglineBand / 2 - taglineLength / 2),
            width: taglineLength,
            height: taglineBand,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transform: "rotate(-90deg)",
            fontSize: taglineSize,
            fontWeight: 600,
            letterSpacing: -1,
            whiteSpace: "nowrap",
          }}
        >
          {data.tagline}
        </div>
      ) : null}
      <div
        style={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          width: TEXT_WIDTH + safe.side,
          height: "100%",
          padding: `${String(safe.top)}px 0 ${String(safe.bottom)}px ${String(safe.side)}px`,
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            flexGrow: 1,
            justifyContent: frame.format === "story" ? "center" : "flex-start",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: fitSize(data.name, NAME_SIZES, TEXT_WIDTH),
              fontWeight: 600,
              lineHeight: 1.05,
              letterSpacing: -1,
            }}
          >
            {data.name}
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 10,
              marginTop: 28,
            }}
          >
            {data.home ? <Place icon="home" name={data.home} /> : null}
            {data.country ? <Place icon="flight" name={data.country} /> : null}
          </div>
          {quote ? (
            <div
              style={{
                display: "flex",
                marginTop: 48,
                fontSize: fitSize(quote, QUOTE_SIZES, TEXT_WIDTH),
                fontWeight: 400,
                lineHeight: 1.35,
              }}
            >
              {quote}
            </div>
          ) : null}
        </div>
        <BrandBar emblem={frame.emblem} brand={frame.brand} />
      </div>
    </div>
  );
}
