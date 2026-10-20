import type { EventPost, PostFrame } from "../types";
import type { Washes } from "./frame";
import { COLORS, fitSize, GRADIENT_BOTTOM_WASH, PostCanvas } from "./frame";

const TITLE_SIZES: [number, number][] = [
  [20, 104],
  [32, 88],
  [52, 74],
  [80, 62],
  [Infinity, 54],
];

/** The cover fades into night well above the text, unlike the experience photo. */
const COVER_SCRIM =
  "linear-gradient(180deg, rgba(0,24,42,0.6) 0%, rgba(0,24,42,0) 22%, rgba(0,24,42,0.35) 40%, rgba(0,24,42,0.94) 58%, #00182A 72%)";

const WASHES: Washes = { image: COVER_SCRIM, gradient: GRADIENT_BOTTOM_WASH };

export function EventTemplate({
  data,
  frame,
}: {
  data: EventPost;
  frame: PostFrame;
}) {
  const where = [data.city, data.committee].filter(Boolean).join(" · ");
  return (
    <PostCanvas
      frame={frame}
      label={data.label}
      backdrop={data.backdrop}
      washes={WASHES}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
          <div
            style={{
              display: "flex",
              padding: "18px 32px",
              borderRadius: 28,
              backgroundColor: COLORS.white,
              color: COLORS.navy,
              fontSize: 52,
              fontWeight: 700,
              letterSpacing: -1.5,
            }}
          >
            {data.date}
          </div>
          {data.time ? (
            <div
              style={{
                display: "flex",
                fontSize: 48,
                fontWeight: 600,
                letterSpacing: -1,
              }}
            >
              {data.time}
            </div>
          ) : null}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: fitSize(data.title, TITLE_SIZES),
            fontWeight: 700,
            lineHeight: 1.04,
            letterSpacing: -2.5,
          }}
        >
          {data.title}
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 6,
            paddingTop: 28,
            borderTop: `2px solid ${COLORS.hairline}`,
            fontSize: 34,
            lineHeight: 1.3,
          }}
        >
          <div style={{ display: "flex", fontWeight: 600 }}>{data.place}</div>
          {where ? (
            <div
              style={{ display: "flex", fontWeight: 400, color: COLORS.muted }}
            >
              {where}
            </div>
          ) : null}
        </div>
      </div>
    </PostCanvas>
  );
}
