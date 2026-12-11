/**
 * The social card layout, rendered by Satori. Satori supports a subset of
 * CSS (flexbox, no grid, hex colours), so this does not use the site's
 * Tailwind tokens; the hex values are the official IAESTE colours.
 */
export const OG_COLORS = {
  night: "#00182A",
  navy: "#0B3D59",
  blue: "#1A84D7",
  sky: "#6AB3ED",
} as const;

export interface OgCardProps {
  siteName: string;
  title: string;
  eyebrow: string;
  emblem: string;
  photo?: string;
  host: string;
}

const TEXT_WIDTH = 720;

/**
 * Navy over the left of the photo, dark enough up to the text's right edge
 * (792px, 66%) for the text to read on a white photo, then clearing.
 */
const SCRIM =
  "linear-gradient(90deg, rgba(0,24,42,0.94) 0%, rgba(0,24,42,0.86) 40%, rgba(0,24,42,0.64) 66%, rgba(0,24,42,0.1) 100%)";

function titleSize(title: string): number {
  if (title.length <= 28) return 88;
  if (title.length <= 48) return 76;
  if (title.length <= 72) return 64;
  if (title.length <= 96) return 54;
  return 46;
}

export function OgCard({
  siteName,
  title,
  eyebrow,
  emblem,
  photo,
  host,
}: OgCardProps) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        position: "relative",
        backgroundColor: OG_COLORS.night,
        // Satori fails on a style property set to undefined, so the gradient
        // is only spread in when there is no photo.
        ...(photo
          ? {}
          : {
              backgroundImage: `radial-gradient(120% 90% at 85% 0%, ${OG_COLORS.blue} 0%, ${OG_COLORS.navy} 40%, ${OG_COLORS.night} 80%)`,
            }),
        fontFamily: "Jost",
        color: "white",
      }}
    >
      {photo ? (
        // eslint-disable-next-line @next/next/no-img-element -- Satori renders plain <img>.
        <img
          src={photo}
          alt=""
          width={1200}
          height={630}
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: 1200,
            height: 630,
            objectFit: "cover",
          }}
        />
      ) : null}
      {photo ? (
        <div
          style={{
            position: "absolute",
            // Satori gives a box positioned with `inset` no size.
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            display: "flex",
            backgroundImage: SCRIM,
          }}
        />
      ) : null}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: 12,
          display: "flex",
          backgroundColor: OG_COLORS.blue,
        }}
      />
      <div
        style={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          padding: "56px 72px 72px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- Satori renders plain <img>. */}
          <img src={emblem} alt="" width={92} height={99} />
          <div
            style={{
              display: "flex",
              fontWeight: 700,
              fontSize: 36,
              letterSpacing: -0.5,
            }}
          >
            {siteName}
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {eyebrow === siteName ? null : (
            <div
              style={{
                display: "flex",
                fontSize: 28,
                fontWeight: 600,
                color: OG_COLORS.sky,
              }}
            >
              {eyebrow}
            </div>
          )}
          <div
            style={{
              display: "flex",
              fontWeight: 700,
              fontSize: titleSize(title),
              lineHeight: 1.02,
              letterSpacing: -1,
              maxWidth: TEXT_WIDTH,
            }}
          >
            {title}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 24,
              fontWeight: 600,
              color: "rgba(255,255,255,0.72)",
            }}
          >
            {host}
          </div>
        </div>
      </div>
    </div>
  );
}
