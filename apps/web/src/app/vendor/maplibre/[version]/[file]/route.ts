import { readFile } from "node:fs/promises";
import path from "node:path";
import { notFound } from "next/navigation";

/**
 * MapLibre parses map data in a Web Worker that it loads as a separate ES
 * module, next to its own script. The bundler inlines the library but not the
 * worker, so the site serves the worker and the chunk it imports from the
 * installed package, under the package version so they can be cached forever.
 *
 * The route is static: it runs once, during `next build`, from `apps/web`.
 * The package is located from there on disk because the bundler replaces
 * `require.resolve` with a module id.
 */
const packageDir = path.join(process.cwd(), "node_modules", "maplibre-gl");

const FILES = ["maplibre-gl-worker.mjs", "maplibre-gl-shared.mjs"];

async function installedVersion(): Promise<string> {
  const manifest = JSON.parse(
    await readFile(path.join(packageDir, "package.json"), "utf8"),
  ) as { version: string };
  return manifest.version;
}

export const dynamic = "force-static";
export const dynamicParams = false;

export async function generateStaticParams() {
  const version = await installedVersion();
  return FILES.map((file) => ({ version, file }));
}

export async function GET(
  _request: Request,
  { params }: RouteContext<"/vendor/maplibre/[version]/[file]">,
) {
  const { version, file } = await params;
  if (version !== (await installedVersion()) || !FILES.includes(file)) {
    notFound();
  }

  const source = await readFile(path.join(packageDir, "dist", file), "utf8");
  return new Response(source, {
    headers: {
      "Content-Type": "text/javascript; charset=utf-8",
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
