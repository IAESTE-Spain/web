import { readFile } from "node:fs/promises";
import path from "node:path";
import type { Font } from "opentype.js";
// Named: the bundler loads the ES build, which has no default export.
import { parse } from "opentype.js";

import type { CoverFace, Measure } from "./layout";

const FILES: Record<CoverFace, string> = {
  light: "jost-latin-300-normal.woff",
  italic: "jost-latin-300-italic.woff",
  medium: "jost-latin-500-normal.woff",
};

let measure: Promise<Measure> | undefined;

/**
 * Line widths from the Jost files `loadOgFonts` gives Satori, so a line the
 * layout fits is the line Satori draws.
 */
export function loadMeasure(): Promise<Measure> {
  measure ??= (async () => {
    const entries = await Promise.all(
      Object.entries(FILES).map(async ([face, file]) => {
        const data = await readFile(
          path.join(process.cwd(), "assets/fonts", file),
        );
        const font = parse(
          data.buffer.slice(data.byteOffset, data.byteOffset + data.byteLength),
        );
        return [face, font] as const;
      }),
    );
    const fonts = Object.fromEntries(entries) as Record<CoverFace, Font>;
    return (text, face, size) => fonts[face].getAdvanceWidth(text, size);
  })();
  return measure;
}
