export type TransitMode = "metro" | "bus" | "train";

export type TransitToken =
  | { kind: "text"; text: string }
  /** The first word in a text that names a mode, such as "Metro" or "autobús". */
  | { kind: "mode"; mode: TransitMode; text: string }
  /** A line or the SUMA fare card shown with its own icon. `text` is the code as written, such as "L5", "99" or "SUMA". */
  | {
      kind: "icon";
      system: "metro" | "emt" | "cercanias" | "suma";
      text: string;
      src: string;
    }
  /** A line with no official icon file, drawn as a badge in the operator's colours. */
  | {
      kind: "badge";
      system: "emt";
      text: string;
      fill: string;
      ink: string;
    };

/** Lines with an icon in `public/images/transit`. */
const METRO_LINES = new Set("1 2 3 4 5 6 7 8 9 10".split(" "));
/** EMT's numbered lines in its GTFS feed of 2026-05-31; any other number gets a drawn badge. */
const EMT_LINES = new Set(
  "4 6 7 8 9 10 11 12 13 14 16 18 19 23 24 25 26 27 28 30 31 32 35 40 59 60 62 63 64 67 70 71 72 73 81 92 93 94 95 98 99".split(
    " ",
  ),
);

/** `route_color` and `route_text_color` of every line in EMT València's GTFS feed, for lines without an icon. */
export const EMT_COLOURS = { fill: "#FE0000", ink: "#FFFFFF" };

/** Cercanías lines with an icon in `public/images/transit`. */
const CERCANIAS_LINES = new Set(["C1"]);

const NOT_WORD = "[\\p{L}\\p{N}]";
const TOKEN_RE = new RegExp(
  `(?<!${NOT_WORD})(?:` +
    // An elided article ("l'AVE", "l'autobús") stays with its word so the pictogram goes before both.
    `(?<elided>[lLdD]['’])?(?:` +
    `(?<bus>[Bb]us|[Aa]utob[uú]s)(?:(?<gap>\\s+)(?<busLine>\\d{1,3}))?` +
    `|(?<metro>[Mm]etro)` +
    `|(?<train>Cercan[ií]as|Rodalies|AVE|[Tt]rains?|[Tt]ren(?:s|es)?))` +
    `|(?<suma>SUMA)` +
    `|L(?<metroLine>\\d{1,2})` +
    `|(?<cercaniasLine>C\\d{1,2})` +
    `)(?!${NOT_WORD})`,
  "gu",
);
const CERCANIAS_RE = /Cercan[ií]as|Rodalies/u;

/**
 * Splits transport copy such as "Metro L6 · Bus 99" into the words that name
 * a mode, line codes it has an icon or colours for, and plain text. Joining every
 * token's `text` gives back the input unchanged.
 */
export function transitTokens(text: string): TransitToken[] {
  const tokens: TransitToken[] = [];
  const seen = new Set<TransitMode>();
  // A bare "C6" is also a bus route (Alicante's airport bus), so C codes only count next to the word Cercanías.
  const mentionsCercanias = CERCANIAS_RE.test(text);

  const pushText = (piece: string) => {
    if (!piece) return;
    const previous = tokens.at(-1);
    if (previous?.kind === "text") previous.text += piece;
    else tokens.push({ kind: "text", text: piece });
  };
  const pushMode = (mode: TransitMode, word: string) => {
    if (seen.has(mode)) {
      pushText(word);
      return;
    }
    seen.add(mode);
    tokens.push({ kind: "mode", mode, text: word });
  };
  let last = 0;
  for (const match of text.matchAll(TOKEN_RE)) {
    const {
      elided = "",
      bus,
      gap,
      busLine,
      metro,
      train,
      metroLine,
      cercaniasLine,
      suma,
    } = match.groups ?? {};
    pushText(text.slice(last, match.index));
    last = match.index + match[0].length;

    if (bus) {
      pushMode("bus", elided + bus);
      if (gap && busLine) {
        pushText(gap);
        // shortcut: every numbered bus is taken for an EMT València line; give other cities' buses their own look if the copy ever names one.
        tokens.push(
          EMT_LINES.has(busLine)
            ? {
                kind: "icon",
                system: "emt",
                text: busLine,
                src: `/images/transit/emt-${busLine}.png`,
              }
            : { kind: "badge", system: "emt", text: busLine, ...EMT_COLOURS },
        );
      }
    } else if (metro) pushMode("metro", elided + metro);
    else if (train) pushMode("train", elided + train);
    else if (suma)
      tokens.push({
        kind: "icon",
        system: "suma",
        text: suma,
        src: "/images/transit/suma.png",
      });
    else if (metroLine && METRO_LINES.has(metroLine))
      tokens.push({
        kind: "icon",
        system: "metro",
        text: match[0],
        src: `/images/transit/metrovalencia-l${metroLine}.svg`,
      });
    else if (
      cercaniasLine &&
      mentionsCercanias &&
      CERCANIAS_LINES.has(cercaniasLine)
    )
      tokens.push({
        kind: "icon",
        system: "cercanias",
        text: cercaniasLine,
        src: `/images/transit/cercanias-${cercaniasLine.toLowerCase()}.svg`,
      });
    else pushText(match[0]);
  }
  pushText(text.slice(last));
  return tokens;
}
