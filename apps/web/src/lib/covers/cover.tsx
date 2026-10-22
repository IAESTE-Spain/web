import type { CoverLayout } from "./layout";
import type { CoverSpec } from "./networks";
import { coverWash } from "./wash";

/** What the cover sits on; `src` is a JPEG data URI cropped to the cover. */
export type CoverBackdrop =
  | { kind: "image"; src: string }
  | { kind: "gradient" }
  | { kind: "navy"; emblem: string };

const FACE = {
  light: { fontWeight: 300, fontStyle: "normal" },
  italic: { fontWeight: 300, fontStyle: "italic" },
  medium: { fontWeight: 500, fontStyle: "normal" },
} as const;

/**
 * A profile cover for Satori: the background washed in IAESTE blue from the
 * text side, the logo, a light headline with an optional italic second line,
 * a short rule and the lead, each at the position `layoutCover` gave it.
 */
export function Cover({
  spec,
  layout,
  backdrop,
  logo,
}: {
  spec: CoverSpec;
  layout: CoverLayout;
  backdrop: CoverBackdrop;
  /** The logo as a data URI, white or light. */
  logo: string;
}) {
  const { width, height } = spec;
  const textEdge = Math.min(1, (layout.textRight + spec.inset) / width);
  const full = {
    position: "absolute",
    top: 0,
    left: 0,
    width,
    height,
  } as const;
  return (
    <div
      style={{
        ...full,
        display: "flex",
        fontFamily: "Jost",
        color: "#FFFFFF",
        backgroundColor: "#00182A",
        // Satori throws on a style key set to undefined, so the key is left out instead.
        ...(backdrop.kind === "image"
          ? {}
          : { backgroundImage: coverWash(backdrop.kind, textEdge) }),
      }}
    >
      {backdrop.kind === "image" ? (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element -- Satori renders plain <img>. */}
          <img
            src={backdrop.src}
            alt=""
            width={width}
            height={height}
            style={{ ...full, objectFit: "cover" }}
          />
          <div
            style={{
              ...full,
              display: "flex",
              backgroundImage: coverWash("image", textEdge),
            }}
          />
        </>
      ) : null}
      {backdrop.kind === "navy" ? (
        // The emblem, large and faint on the far side, so the cover is not a flat field.
        // eslint-disable-next-line @next/next/no-img-element -- Satori renders plain <img>.
        <img
          src={backdrop.emblem}
          alt=""
          width={Math.round(height * 1.5 * (602 / 647))}
          height={Math.round(height * 1.5)}
          style={{
            position: "absolute",
            right: -Math.round(height * 0.3),
            top: -Math.round(height * 0.2),
            opacity: 0.07,
          }}
        />
      ) : null}
      {/* eslint-disable-next-line @next/next/no-img-element -- Satori renders plain <img>. */}
      <img
        src={logo}
        alt=""
        width={layout.logo.width}
        height={layout.logo.height}
        style={{
          position: "absolute",
          left: layout.logo.x,
          top: layout.logo.y,
          objectFit: "contain",
          objectPosition: "left center",
        }}
      />
      {layout.lines.map((line, index) => (
        <div
          key={index}
          style={{
            position: "absolute",
            left: line.box.x,
            top: line.box.y,
            height: line.box.height,
            display: "flex",
            alignItems: "center",
            fontSize: line.size,
            lineHeight: 1,
            whiteSpace: "nowrap",
            ...FACE[line.face],
          }}
        >
          {line.text}
        </div>
      ))}
      {layout.rule ? (
        <div
          style={{
            position: "absolute",
            left: layout.rule.x,
            top: layout.rule.y,
            width: layout.rule.width,
            height: layout.rule.height,
            backgroundColor: "rgba(255,255,255,0.8)",
          }}
        />
      ) : null}
    </div>
  );
}
