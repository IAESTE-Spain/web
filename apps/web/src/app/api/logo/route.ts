import { readFile } from "node:fs/promises";
import path from "node:path";
import type { Font } from "opentype.js";
// Named: the bundler loads the ES build, which has no default export.
import { parse } from "opentype.js";

import type { LogoFonts } from "@/lib/brand/logo-generator";
import type { LogoWeight } from "@/lib/brand/logo-options";
import { drawLogo } from "@/lib/brand/logo-generator";
import { logoWeights, parseLogoQuery } from "@/lib/brand/logo-options";
import { publishedSiteForRequest } from "@/lib/sites/request";

let fonts: Promise<LogoFonts> | undefined;
const bases = new Map<string, Promise<string>>();

// Read from disk rather than import: the bundler has no loader for .woff,
// and `outputFileTracingIncludes` ships these files.
function loadFonts(): Promise<LogoFonts> {
  fonts ??= Promise.all(
    logoWeights.map(async (weight): Promise<[LogoWeight, Font]> => {
      const file = await readFile(
        path.join(
          process.cwd(),
          `assets/fonts/geist-sans-latin-${String(weight)}-normal.woff`,
        ),
      );
      return [
        weight,
        parse(
          file.buffer.slice(file.byteOffset, file.byteOffset + file.byteLength),
        ),
      ];
    }),
  ).then((entries) => Object.fromEntries(entries) as LogoFonts);
  return fonts;
}

function loadBase(file: string): Promise<string> {
  let base = bases.get(file);
  if (!base) {
    base = readFile(path.join(process.cwd(), "public/brand", file), "utf8");
    bases.set(file, base);
  }
  return base;
}

/**
 * A committee logo as SVG, e.g. `/api/logo?name=LC%20Lleida&layout=vertical`.
 * The options are in `lib/brand/logo-options.ts`.
 */
export async function GET(request: Request) {
  const site = await publishedSiteForRequest(request);
  if (!site) return new Response("Not found", { status: 404 });

  const parsed = parseLogoQuery(new URL(request.url).searchParams);
  if (!parsed.ok) return new Response(parsed.error, { status: 400 });
  const { options } = parsed;

  const svg = drawLogo(
    await loadFonts(),
    await loadBase(`spain-${options.layout}-${options.colour}.svg`),
    options,
  );
  return new Response(svg, {
    headers: {
      "Content-Type": "image/svg+xml",
      "Cache-Control": "public, max-age=86400",
    },
  });
}
