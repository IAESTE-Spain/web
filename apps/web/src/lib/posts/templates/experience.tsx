import type { ExperiencePost, PostFrame } from "../types";
import type { Washes } from "./frame";
import {
  COLORS,
  fitSize,
  GRADIENT_BOTTOM_WASH,
  PHOTO_SCRIM,
  PostCanvas,
} from "./frame";

const WASHES: Washes = { image: PHOTO_SCRIM, gradient: GRADIENT_BOTTOM_WASH };

const NAME_SIZES: [number, number][] = [
  [16, 112],
  [24, 96],
  [36, 80],
  [52, 66],
  [Infinity, 56],
];

export function ExperienceTemplate({
  data,
  frame,
}: {
  data: ExperiencePost;
  frame: PostFrame;
}) {
  const place = [data.city, data.country].filter(Boolean).join(", ");
  return (
    <PostCanvas
      frame={frame}
      label={data.label}
      backdrop={data.backdrop}
      washes={WASHES}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        {place ? (
          <div
            style={{
              display: "flex",
              fontSize: 34,
              fontWeight: 600,
              // Sky blue on the gradients' light stops is under 3:1.
              color:
                data.backdrop.kind === "gradient"
                  ? "rgba(255,255,255,0.9)"
                  : COLORS.sky,
            }}
          >
            {place}
          </div>
        ) : null}
        <div
          style={{
            display: "flex",
            fontSize: fitSize(data.person, NAME_SIZES),
            fontWeight: 700,
            lineHeight: 1.02,
            letterSpacing: -2.5,
          }}
        >
          {data.person}
        </div>
        {data.role ? (
          <div
            style={{
              display: "flex",
              fontSize: data.role.length > 70 ? 34 : 40,
              fontWeight: 400,
              lineHeight: 1.25,
              color: "rgba(255,255,255,0.9)",
            }}
          >
            {data.role}
          </div>
        ) : null}
        {data.hostOrganisation || data.committee ? (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 6,
              marginTop: 20,
              paddingTop: 28,
              borderTop: `2px solid ${COLORS.hairline}`,
              fontSize: 30,
              lineHeight: 1.3,
            }}
          >
            {data.hostOrganisation ? (
              <div style={{ display: "flex", fontWeight: 600 }}>
                {data.hostOrganisation}
              </div>
            ) : null}
            {data.committee ? (
              <div
                style={{
                  display: "flex",
                  fontWeight: 400,
                  color: COLORS.muted,
                }}
              >
                {data.committee}
              </div>
            ) : null}
          </div>
        ) : null}
      </div>
    </PostCanvas>
  );
}
