import type { OfferPost, PostFrame } from "../types";
import type { Washes } from "./frame";
import { COLORS, fitSize, PostCanvas } from "./frame";

/**
 * The headline sits mid-post, over the gradients' lighter stops, so they get
 * a light wash (3:1 for its large text) and an image one of at least 60%
 * (enough for white on a white sky).
 */
const WASHES: Washes = {
  gradient:
    "linear-gradient(180deg, rgba(0,24,42,0.1) 0%, rgba(0,24,42,0.25) 40%, rgba(0,24,42,0.25) 100%)",
  image:
    "linear-gradient(180deg, rgba(0,24,42,0.72) 0%, rgba(0,24,42,0.6) 30%, rgba(0,24,42,0.62) 60%, rgba(0,24,42,0.85) 100%)",
};

const DISCIPLINE_SIZES: [number, number][] = [
  [18, 128],
  [28, 112],
  [44, 96],
  [64, 80],
  [Infinity, 68],
];

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "baseline",
        gap: 32,
        padding: "22px 0",
        borderBottom: `2px solid ${COLORS.hairline}`,
      }}
    >
      <div
        style={{
          display: "flex",
          fontSize: 30,
          fontWeight: 400,
          color: COLORS.sky,
        }}
      >
        {label}
      </div>
      <div
        style={{
          display: "flex",
          fontSize: 36,
          fontWeight: 600,
          textAlign: "right",
        }}
      >
        {value}
      </div>
    </div>
  );
}

export function OfferTemplate({
  data,
  frame,
}: {
  data: OfferPost;
  frame: PostFrame;
}) {
  const facts = [
    { label: data.labels.duration, value: data.duration },
    { label: data.labels.pay, value: data.pay },
    { label: data.labels.deadline, value: data.deadline },
  ].filter((fact): fact is { label: string; value: string } =>
    Boolean(fact.value),
  );

  return (
    <PostCanvas
      frame={frame}
      backdrop={data.backdrop}
      washes={WASHES}
      footer={false}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          flexGrow: 1,
          justifyContent: "center",
          gap: 20,
        }}
      >
        <div style={{ display: "flex", fontSize: 38, fontWeight: 600 }}>
          {data.labels.heading}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: fitSize(data.discipline, DISCIPLINE_SIZES),
            fontWeight: 700,
            lineHeight: 1.02,
            letterSpacing: -2.5,
          }}
        >
          {data.discipline}
        </div>
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          marginTop: 48,
          padding: "20px 48px 48px",
          borderRadius: 40,
          backgroundColor: COLORS.night,
          // Without an edge the card melts into the navy background.
          border: `2px solid ${data.backdrop.kind === "navy" ? COLORS.hairline : COLORS.night}`,
        }}
      >
        {facts.map((fact) => (
          <Fact key={fact.label} label={fact.label} value={fact.value} />
        ))}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 24,
            marginTop: 40,
          }}
        >
          <div
            style={{
              display: "flex",
              padding: "20px 36px",
              borderRadius: 999,
              backgroundColor: COLORS.white,
              color: COLORS.night,
              fontSize: 32,
              fontWeight: 700,
              letterSpacing: -0.5,
            }}
          >
            {data.labels.cta}
          </div>
          {frame.handle ? (
            <div
              style={{
                display: "flex",
                fontSize: 26,
                fontWeight: 600,
                color: COLORS.muted,
              }}
            >
              {frame.handle}
            </div>
          ) : null}
        </div>
      </div>
    </PostCanvas>
  );
}
