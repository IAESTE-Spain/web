import { ImageResponse } from "next/og";

import type { PostUploads } from "@/lib/posts/data";
import { contentFor } from "@/lib/content";
import { loadEmblem, loadOgFonts } from "@/lib/og/assets";
import { siteFrameTexts } from "@/lib/posts/content-texts";
import { buildPost } from "@/lib/posts/data";
import { parsePostQuery } from "@/lib/posts/params";
import { renderLimit } from "@/lib/posts/render-limit";
import { OFFER_STRIP_WIDTH, POST_SIZES } from "@/lib/posts/types";
import { readUploadBody, uploadedBackdrop } from "@/lib/posts/upload";
import { publishedSiteForRequest } from "@/lib/sites/request";

interface RouteContext {
  params: Promise<{ template: string }>;
}

/**
 * Social media post images from the site's content, e.g.
 * `/post/experience?slug=ana&format=story&locale=en`. Query parameters per
 * template are in `lib/posts/params.ts`; a text left out comes from the
 * content or a default, so every valid query draws a post. `download=1` makes
 * the browser save the PNG.
 */
export function GET(request: Request, context: RouteContext) {
  return (
    renderLimit.admit(request) ?? renderLimit.run(() => get(request, context))
  );
}

async function get(request: Request, { params }: RouteContext) {
  const { template } = await params;
  return render(request, template, new URL(request.url).searchParams);
}

type UploadName = keyof PostUploads;

/**
 * The same post from a multipart form: the query's fields plus images (JPEG,
 * PNG or WebP, up to 8 MB each): `image`, the background for
 * `background=upload`, and the offer's `disciplinePhoto` and `countryPhoto`.
 */
export async function POST(request: Request, context: RouteContext) {
  const refused = renderLimit.admit(request);
  if (refused) return refused;
  // An offer takes two images; the other templates one.
  const read = await readUploadBody(request, 2);
  if (!read.ok) return new Response(read.error, { status: read.status });
  return renderLimit.run(() => post(request, context, read.body));
}

async function post(
  request: Request,
  { params }: RouteContext,
  body: Uint8Array<ArrayBuffer>,
) {
  const { template } = await params;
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
  const files: Partial<Record<UploadName, Blob>> = {};
  for (const name of ["image", "disciplinePhoto", "countryPhoto"] as const) {
    const file = form.get(name);
    if (file instanceof Blob) files[name] = file;
  }
  return render(request, template, fields, files);
}

async function render(
  request: Request,
  template: string,
  fields: URLSearchParams,
  files: Partial<Record<UploadName, Blob>> = {},
) {
  const site = await publishedSiteForRequest(request);
  if (!site) return new Response("Not found", { status: 404 });

  const parsed = parsePostQuery(template, fields);
  if (!parsed.ok) {
    return new Response(parsed.error, {
      status: parsed.error === "Unknown template" ? 404 : 400,
    });
  }
  const { format, locale, download, background } = parsed.query;

  const strip = { width: OFFER_STRIP_WIDTH, height: POST_SIZES[format].height };
  const sizes: Record<UploadName, typeof strip | undefined> = {
    image: background === "upload" ? POST_SIZES[format] : undefined,
    disciplinePhoto: parsed.template === "offer" ? strip : undefined,
    countryPhoto: parsed.template === "offer" ? strip : undefined,
  };
  const uploads: PostUploads = {};
  for (const name of ["image", "disciplinePhoto", "countryPhoto"] as const) {
    const file = files[name];
    const size = sizes[name];
    if (!file || !size) continue;
    const checked = await uploadedBackdrop(
      Buffer.from(await file.arrayBuffer()),
      size,
      // The template tints the discipline strip blue.
      name === "disciplinePhoto",
    );
    if (!checked.ok)
      return new Response(checked.error, { status: checked.status });
    uploads[name] = checked.src;
  }
  const upload = Object.keys(uploads).length > 0;

  const settings = await contentFor(site.key)
    .getSiteSettings(locale)
    .catch(() => null);

  const [fonts, emblem] = await Promise.all([loadOgFonts(), loadEmblem()]);
  const post = await buildPost(
    parsed,
    site.key,
    {
      format,
      emblem,
      ...siteFrameTexts(site.key, settings),
    },
    uploads,
  );

  const png = new ImageResponse(post.element, {
    ...POST_SIZES[format],
    fonts,
  });
  const headers = new Headers({
    "Content-Type": "image/png",
    // A post made from an upload holds someone's own image: keep it out of shared caches.
    "Cache-Control": upload ? "private, no-store" : "public, max-age=300",
  });
  if (download) {
    headers.set(
      "Content-Disposition",
      `attachment; filename="iaeste-${template}-${post.name || "post"}-${format}.png"`,
    );
  }
  return new Response(await png.arrayBuffer(), { headers });
}
