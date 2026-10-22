import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

import type { CoverBackdrop } from "@/lib/covers/cover";
import type { CoverQuery } from "@/lib/covers/params";
import { Cover } from "@/lib/covers/cover";
import { layoutCover } from "@/lib/covers/layout";
import { loadMeasure } from "@/lib/covers/measure";
import { COVERS, LOGO_ASPECT } from "@/lib/covers/networks";
import { parseCoverQuery } from "@/lib/covers/params";
import { loadEmblem, loadOgFonts } from "@/lib/og/assets";
import { loadLibraryPhoto } from "@/lib/posts/library";
import { renderLimit } from "@/lib/posts/render-limit";
import {
  readUploadBody,
  uploadedBackdrop,
  uploadedLogo,
} from "@/lib/posts/upload";
import { publishedSiteForRequest } from "@/lib/sites/request";

interface RouteContext {
  params: Promise<{ network: string }>;
}

/**
 * A profile cover at the network's exact size, e.g.
 * `/cover/linkedin?title=Prácticas&background=photo&logo=lleida`. The query
 * is in `lib/covers/params.ts`; `download=1` makes the browser save the PNG.
 */
export function GET(request: Request, context: RouteContext) {
  return (
    renderLimit.admit(request) ?? renderLimit.run(() => get(request, context))
  );
}

async function get(request: Request, { params }: RouteContext) {
  const { network } = await params;
  return render(request, network, new URL(request.url).searchParams, {});
}

/**
 * The same cover from a multipart form: the query's fields plus `image`, the
 * background for `background=upload`, and `logoImage`, the logo for
 * `logo=upload` (JPEG, PNG or WebP, up to 8 MB each).
 */
export async function POST(request: Request, context: RouteContext) {
  const refused = renderLimit.admit(request);
  if (refused) return refused;
  const read = await readUploadBody(request, 2);
  if (!read.ok) return new Response(read.error, { status: read.status });
  return renderLimit.run(() => post(request, context, read.body));
}

async function post(
  request: Request,
  { params }: RouteContext,
  body: Uint8Array<ArrayBuffer>,
) {
  const { network } = await params;
  const form = await new Response(body, {
    headers: { "Content-Type": request.headers.get("content-type") ?? "" },
  })
    .formData()
    .catch(() => null);
  if (!form) return new Response("Send multipart/form-data", { status: 400 });
  const fields = new URLSearchParams();
  for (const [key, value] of form) {
    if (typeof value === "string") fields.set(key, value);
  }
  const file = (name: string) => {
    const value = form.get(name);
    return value instanceof Blob ? value : undefined;
  };
  return render(request, network, fields, {
    image: file("image"),
    logo: file("logoImage"),
  });
}

const logos = new Map<string, Promise<string>>();

/** IAESTE Spain's or a committee's white horizontal logo as a data URI. */
function loadLogo(slug: string): Promise<string> {
  let logo = logos.get(slug);
  if (!logo) {
    const file =
      slug === "spain"
        ? "spain-horizontal-white.svg"
        : `committees/${slug}-horizontal-white.svg`;
    logo = readFile(path.join(process.cwd(), "public/brand", file)).then(
      (svg) => `data:image/svg+xml;base64,${svg.toString("base64")}`,
    );
    logos.set(slug, logo);
  }
  return logo;
}

interface Failure {
  ok: false;
  status: number;
  error: string;
}

async function backdropFor(
  query: CoverQuery,
  image: Blob | undefined,
): Promise<{ ok: true; backdrop: CoverBackdrop } | Failure> {
  const spec = COVERS[query.network];
  switch (query.background) {
    case "photo": {
      const src = await loadLibraryPhoto(query.photo, spec);
      return {
        ok: true,
        backdrop: src ? { kind: "image", src } : { kind: "gradient" },
      };
    }
    case "upload": {
      if (!image) {
        return {
          ok: false,
          status: 400,
          error: "Send the image with POST as `image`",
        };
      }
      const checked = await uploadedBackdrop(
        Buffer.from(await image.arrayBuffer()),
        spec,
      );
      return checked.ok
        ? { ok: true, backdrop: { kind: "image", src: checked.src } }
        : checked;
    }
    case "navy":
      return {
        ok: true,
        backdrop: { kind: "navy", emblem: await loadEmblem() },
      };
    case "blue":
      return { ok: true, backdrop: { kind: "gradient" } };
  }
}

async function logoFor(
  query: CoverQuery,
  upload: Blob | undefined,
): Promise<{ ok: true; src: string; aspect: number } | Failure> {
  if (query.logo !== "upload") {
    return { ok: true, src: await loadLogo(query.logo), aspect: LOGO_ASPECT };
  }
  if (!upload) {
    return {
      ok: false,
      status: 400,
      error: "Send the logo with POST as `logoImage`",
    };
  }
  const spec = COVERS[query.network];
  // The largest box the layout gives a logo: the column's width, 1.5 times the IAESTE logo's height.
  return uploadedLogo(Buffer.from(await upload.arrayBuffer()), {
    width: spec.column,
    height: Math.round(spec.logo * 1.5),
  });
}

async function render(
  request: Request,
  network: string,
  fields: URLSearchParams,
  files: { image?: Blob; logo?: Blob },
) {
  const site = await publishedSiteForRequest(request);
  if (!site) return new Response("Not found", { status: 404 });

  const parsed = parseCoverQuery(network, fields);
  if (!parsed.ok) {
    return new Response(parsed.error, {
      status: parsed.error === "Unknown network" ? 404 : 400,
    });
  }
  const { query } = parsed;
  const spec = COVERS[query.network];

  const [backdrop, logo] = await Promise.all([
    backdropFor(query, files.image),
    logoFor(query, files.logo),
  ]);
  if (!backdrop.ok)
    return new Response(backdrop.error, { status: backdrop.status });
  if (!logo.ok) return new Response(logo.error, { status: logo.status });

  const meta = [query.host, query.handle].filter(Boolean).join("  ·  ");
  const [fonts, measure] = await Promise.all([loadOgFonts(), loadMeasure()]);
  const layout = layoutCover(
    spec,
    {
      title: query.italic ? [query.title, query.italic] : [query.title],
      lead: query.lead,
      meta: meta || undefined,
      logoAspect: logo.aspect,
    },
    measure,
  );

  const png = new ImageResponse(
    <Cover
      spec={spec}
      layout={layout}
      backdrop={backdrop.backdrop}
      logo={logo.src}
    />,
    { width: spec.width, height: spec.height, fonts },
  );
  const uploaded = query.background === "upload" || query.logo === "upload";
  const headers = new Headers({
    "Content-Type": "image/png",
    // A cover made from an upload holds someone's own image: keep it out of shared caches.
    "Cache-Control": uploaded ? "private, no-store" : "public, max-age=300",
  });
  if (query.download) {
    headers.set(
      "Content-Disposition",
      `attachment; filename="iaeste-cover-${query.network}.png"`,
    );
  }
  return new Response(await png.arrayBuffer(), { headers });
}
