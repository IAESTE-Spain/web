import { ImageResponse } from "next/og";

import { contentFor } from "@/lib/content";
import { loadEmblem, loadOgFonts } from "@/lib/og/assets";
import { buildPost } from "@/lib/posts/data";
import { parsePostQuery } from "@/lib/posts/params";
import { POST_SIZES } from "@/lib/posts/types";
import { readUploadBody, uploadedBackdrop } from "@/lib/posts/upload";
import { siteOrigin } from "@/lib/site";
import { publishedSiteForRequest } from "@/lib/sites/request";

interface RouteContext {
  params: Promise<{ template: string }>;
}

/**
 * Social media post images from the site's content, e.g.
 * `/post/experience?slug=ana&format=story&locale=en`. Query parameters per
 * template are in `lib/posts/params.ts`. `download=1` makes the browser save
 * the PNG.
 */
export async function GET(request: Request, { params }: RouteContext) {
  const { template } = await params;
  return render(request, template, new URL(request.url).searchParams);
}

/**
 * The same post from a multipart form: the query's fields plus `image`, the
 * background for `background=upload` (JPEG, PNG or WebP, up to 8 MB).
 */
export async function POST(request: Request, { params }: RouteContext) {
  const { template } = await params;
  const read = await readUploadBody(request);
  if (!read.ok) return new Response(read.error, { status: read.status });
  const form = await new Response(read.body, {
    headers: { "Content-Type": request.headers.get("content-type") ?? "" },
  })
    .formData()
    .catch(() => null);
  if (!form) return new Response("Send multipart/form-data", { status: 400 });
  const fields = new URLSearchParams();
  for (const [key, value] of form) {
    if (typeof value === "string") fields.set(key, value);
  }
  const image = form.get("image");
  return render(
    request,
    template,
    fields,
    image instanceof Blob ? image : undefined,
  );
}

async function render(
  request: Request,
  template: string,
  fields: URLSearchParams,
  image?: Blob,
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

  let upload: string | undefined;
  if (background === "upload") {
    if (!image) {
      return new Response("Send the image with POST as `image`", {
        status: 400,
      });
    }
    const checked = await uploadedBackdrop(
      Buffer.from(await image.arrayBuffer()),
      POST_SIZES[format],
    );
    if (!checked.ok)
      return new Response(checked.error, { status: checked.status });
    upload = checked.src;
  }

  const settings = await contentFor(site.key)
    .getSiteSettings(locale)
    .catch(() => null);
  const instagram = settings?.socials.find((s) => s.network === "instagram");
  const handle = instagram?.handle
    ? `@${instagram.handle.replace(/^@/, "")}`
    : undefined;

  const [fonts, emblem] = await Promise.all([loadOgFonts(), loadEmblem()]);
  const post = await buildPost(
    parsed,
    site.key,
    {
      format,
      emblem,
      host: new URL(siteOrigin(site.key)).host,
      handle,
    },
    upload,
  );
  if (!post) return new Response("Not found", { status: 404 });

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
