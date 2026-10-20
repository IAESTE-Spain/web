import type { PostFrame, TestimonialPost } from "../types";
import type { Washes } from "./frame";
import { COLORS, fitSize, PostCanvas } from "./frame";

const QUOTE_SIZES: [number, number][] = [
  [80, 76],
  [140, 64],
  [200, 56],
  [Infinity, 50],
];

const PORTRAIT = 128;

/** The quote fills the middle of the post, so the washes cover all of it. */
const WASHES: Washes = {
  navy: `radial-gradient(110% 70% at 0% 100%, ${COLORS.secondary} 0%, ${COLORS.navy} 45%, ${COLORS.night} 85%)`,
  gradient:
    "linear-gradient(180deg, rgba(0,24,42,0.22) 0%, rgba(0,24,42,0.32) 50%, rgba(0,24,42,0.5) 100%)",
  image:
    "linear-gradient(180deg, rgba(0,24,42,0.75) 0%, rgba(0,24,42,0.62) 35%, rgba(0,24,42,0.7) 65%, rgba(0,24,42,0.9) 100%)",
};

/** First and last name initials, so "María de los Ángeles Ruiz" gives "MR". */
function initials(name: string): string {
  const words = name.split(/\s+/).filter(Boolean);
  const last = words.length > 1 ? (words.at(-1) ?? "") : "";
  return `${words[0]?.[0] ?? ""}${last[0] ?? ""}`;
}

function Portrait({ photo, person }: { photo?: string; person: string }) {
  if (photo) {
    return (
      // eslint-disable-next-line @next/next/no-img-element -- Satori renders plain <img>.
      <img
        src={photo}
        alt=""
        width={PORTRAIT}
        height={PORTRAIT}
        style={{
          width: PORTRAIT,
          height: PORTRAIT,
          borderRadius: 999,
          objectFit: "cover",
        }}
      />
    );
  }
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: PORTRAIT,
        height: PORTRAIT,
        borderRadius: 999,
        backgroundColor: COLORS.blue,
        fontSize: 48,
        fontWeight: 700,
        letterSpacing: -1,
      }}
    >
      {initials(person)}
    </div>
  );
}

export function TestimonialTemplate({
  data,
  frame,
}: {
  data: TestimonialPost;
  frame: PostFrame;
}) {
  return (
    <PostCanvas
      frame={frame}
      label={data.label}
      backdrop={data.backdrop}
      washes={WASHES}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          flexGrow: 1,
          justifyContent: "center",
        }}
      >
        <div
          style={{
            display: "flex",
            height: 120,
            fontSize: 240,
            fontWeight: 700,
            lineHeight: 1,
            color: COLORS.sky,
          }}
        >
          “
        </div>
        <div
          style={{
            display: "flex",
            fontSize: fitSize(data.quote, QUOTE_SIZES),
            fontWeight: 600,
            lineHeight: 1.18,
            letterSpacing: -1.5,
          }}
        >
          {data.quote}
        </div>
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 32,
          paddingTop: 48,
        }}
      >
        {/* The initials only stand in for a photo; over an image they add nothing. */}
        {data.photo || data.backdrop.kind !== "image" ? (
          <Portrait photo={data.photo} person={data.person} />
        ) : null}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 6,
            flexShrink: 1,
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: data.person.length > 28 ? 32 : 38,
              fontWeight: 700,
              letterSpacing: -0.5,
            }}
          >
            {data.person}
          </div>
          {data.detail ? (
            <div
              style={{
                display: "flex",
                fontSize: 28,
                fontWeight: 400,
                color: COLORS.muted,
              }}
            >
              {data.detail}
            </div>
          ) : null}
        </div>
      </div>
    </PostCanvas>
  );
}
