import type { PostFrame, TestimonialPost } from "../types";
import { COLORS, fitSize, PHOTO_WASH, PostCanvas, Rule } from "./frame";

const QUOTE_SIZES: [number, number][] = [
  [80, 72],
  [140, 60],
  [200, 52],
  [Infinity, 46],
];

const PORTRAIT = 120;

/** A long quote can run past the corner wash, so the whole photo is darkened too. */
const WASH = `${PHOTO_WASH}, linear-gradient(rgba(8,48,84,0.55), rgba(8,48,84,0.55))`;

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
          border: `3px solid ${COLORS.white}`,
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
        backgroundColor: COLORS.white,
        color: COLORS.secondary,
        fontSize: 46,
        fontWeight: 500,
      }}
    >
      {initials(person)}
    </div>
  );
}

/** IAESTE's testimonial card: the quote, then who said it and where they went. */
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
      wash={WASH}
    >
      <div
        style={{
          display: "flex",
          height: 96,
          fontSize: 200,
          fontWeight: 300,
          lineHeight: 1,
        }}
      >
        “
      </div>
      <div
        style={{
          display: "flex",
          fontSize: fitSize(data.quote, QUOTE_SIZES),
          fontWeight: 300,
          lineHeight: 1.22,
          letterSpacing: -0.5,
        }}
      >
        {data.quote}
      </div>
      <Rule />
      <div style={{ display: "flex", alignItems: "center", gap: 32 }}>
        {/* The initials only stand in for a photo; over an image they add nothing. */}
        {data.photo || data.backdrop.kind !== "image" ? (
          <Portrait photo={data.photo} person={data.name} />
        ) : null}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 4,
            flexShrink: 1,
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: data.name.length > 28 ? 34 : 40,
              fontWeight: 500,
            }}
          >
            {data.name}
          </div>
          {data.detail ? (
            <div style={{ display: "flex", fontSize: 30, fontWeight: 300 }}>
              {data.detail}
            </div>
          ) : null}
        </div>
      </div>
    </PostCanvas>
  );
}
