import type { OfferGradient, OfferPost, PostFrame } from "../types";
import { OFFER_STRIP_WIDTH, POST_SIZES } from "../types";
import {
  BrandBar,
  COLORS,
  fitSize,
  Footer,
  GRADIENT_STOPS,
  SAFE_AREA,
} from "./frame";

/**
 * The middle column, top to bottom as on IAESTE's offers. White on blue's
 * teal top is under 3:1, so a navy wash brings every point to 4.5:1, fading
 * as the gradient darkens. Green is light throughout, so it takes night text.
 */
const MIDDLE: Record<OfferGradient, string> = {
  blue: `linear-gradient(180deg, rgba(11,61,89,0.5) 0%, rgba(11,61,89,0.43) 35%, rgba(11,61,89,0.1) 100%), linear-gradient(180deg, ${GRADIENT_STOPS.blue})`,
  green: `linear-gradient(180deg, ${GRADIENT_STOPS.green})`,
};

/** The discipline strip's tint over a greyscale photo, pale in the gradient's colour. */
const TINT: Record<OfferGradient, string> = {
  blue: "linear-gradient(180deg, rgba(106,179,237,0.55) 0%, rgba(27,117,187,0.6) 100%)",
  green:
    "linear-gradient(180deg, rgba(214,223,35,0.45) 0%, rgba(56,180,73,0.6) 100%)",
};

const PADDING = 40;

const TITLE_SIZES: [number, number][] = [
  [14, 64],
  [22, 56],
  [32, 48],
  [Infinity, 42],
];

function Strip({ src, tint }: { src: string; tint?: string }) {
  return (
    <div
      style={{
        display: "flex",
        position: "relative",
        width: OFFER_STRIP_WIDTH,
        height: "100%",
        flexShrink: 0,
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- Satori renders plain <img>. */}
      <img
        src={src}
        alt=""
        width={OFFER_STRIP_WIDTH}
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      />
      {tint ? (
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            display: "flex",
            backgroundImage: tint,
          }}
        />
      ) : null}
    </div>
  );
}

function Pair({ label, value }: { label?: string; value: string }) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
      }}
    >
      {label ? (
        <div style={{ display: "flex", fontSize: 34, fontWeight: 300 }}>
          {label}
        </div>
      ) : null}
      <div style={{ display: "flex", fontSize: 40, fontWeight: 600 }}>
        {value}
      </div>
    </div>
  );
}

/**
 * After IAESTE's offer generator: a tinted discipline photo on the left, the
 * gradient in the middle with the lockup, "discipline / internship in /
 * country" and the offer's facts, and a country photo on the right.
 */
export function OfferTemplate({
  data,
  frame,
}: {
  data: OfferPost;
  frame: PostFrame;
}) {
  const { width } = POST_SIZES[frame.format];
  const safe = SAFE_AREA[frame.format];
  const strips = (data.disciplinePhoto ? 1 : 0) + (data.countryPhoto ? 1 : 0);
  const textWidth = width - strips * OFFER_STRIP_WIDTH - PADDING * 2;
  // fitSize measures weight 500; the title is set in 600, a little wider.
  const fontSize = Math.min(
    fitSize(data.discipline, TITLE_SIZES, textWidth * 0.9),
    fitSize(data.country, TITLE_SIZES, textWidth * 0.9),
  );
  const pairs = [
    { label: data.payLabel, value: data.pay },
    { label: data.durationLabel, value: data.duration },
    { label: data.deadlineLabel, value: data.deadline },
    { label: data.referenceLabel, value: data.reference },
  ].filter((pair): pair is { label: string | undefined; value: string } =>
    Boolean(pair.value),
  );

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        fontFamily: "Jost",
        color: data.gradient === "green" ? COLORS.night : COLORS.white,
      }}
    >
      {data.disciplinePhoto ? (
        <Strip src={data.disciplinePhoto} tint={TINT[data.gradient]} />
      ) : null}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          flexGrow: 1,
          padding: `${String(safe.top)}px ${String(PADDING)}px ${String(safe.bottom)}px`,
          backgroundImage: MIDDLE[data.gradient],
        }}
      >
        <div style={{ display: "flex", justifyContent: "center" }}>
          <BrandBar emblem={frame.emblem} brand={frame.brand} />
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            flexGrow: 1,
            justifyContent: "space-around",
            alignItems: "center",
            textAlign: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              fontSize,
              fontWeight: 600,
              lineHeight: 1.12,
              letterSpacing: -0.5,
            }}
          >
            <div style={{ display: "flex" }}>{data.discipline}</div>
            {data.internshipIn ? (
              <div style={{ display: "flex", fontWeight: 400 }}>
                {data.internshipIn}
              </div>
            ) : null}
            <div style={{ display: "flex" }}>{data.country}</div>
          </div>
          {pairs.length > 0 ? (
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: frame.format === "story" ? 40 : 28,
              }}
            >
              {pairs.map((pair) => (
                <Pair
                  key={`${pair.label ?? ""} ${pair.value}`}
                  label={pair.label}
                  value={pair.value}
                />
              ))}
            </div>
          ) : null}
        </div>
        <Footer host={frame.host} handle={frame.handle} />
      </div>
      {data.countryPhoto ? <Strip src={data.countryPhoto} /> : null}
    </div>
  );
}
