import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import path from "node:path";
import { notFound } from "next/navigation";

/**
 * MapLibre parses map data in a Web Worker that it loads as a separate ES
 * module, next to its own script. The bundler inlines the library but not the
 * worker, so the site serves the worker and the chunk it imports from the
 * installed package, under the package version so they can be cached forever.
 */
const require = createRequire(import.meta.url);
const packageDir = path.dirname(require.resolve("maplibre-gl/package.json"));
const { version } = require("maplibre-gl/package.json") as { version: string };

const FILES = ["maplibre-gl-worker.mjs", "maplibre-gl-shared.mjs"];

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return FILES.map((file) => ({ version, file }));
}

export async function GET(
  _request: Request,
  { params }: RouteContext<"/vendor/maplibre/[version]/[file]">,
) {
  const { version: requested, file } = await params;
  if (requested !== version || !FILES.includes(file)) notFound();

  const source = await readFile(path.join(packageDir, "dist", file), "utf8");
  return new Response(source, {
    headers: {
      "Content-Type": "text/javascript; charset=utf-8",
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
