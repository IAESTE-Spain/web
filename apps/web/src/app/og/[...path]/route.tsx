import { ImageResponse } from "next/og";
import sharp from "sharp";

import { loadEmblem, loadOgFonts, loadPhoto } from "@/lib/og/assets";
import { OgCard } from "@/lib/og/card";
import { resolvePage } from "@/lib/pages";
import { matchPath } from "@/lib/routes";
import { OG_IMAGE_SIZE } from "@/lib/seo/metadata";
import { absoluteUrl, siteOrigin } from "@/lib/site";
import { publishedSiteForRequest } from "@/lib/sites/request";

/**
 * Social card for a page: `/og/es/experiencias/ana` renders the card for
 * `/es/experiencias/ana`. Title, label and photo come from the page's content.
 *
 * Satori renders a PNG; sharp re-encodes it as a progressive JPEG at q80,
 * which keeps cards well under the 300 KB that WhatsApp and LinkedIn accept.
 * Metadata links here with a `?v=` content hash, so the response can be
 * cached as immutable.
 */
export async function GET(
  request: Request,
  { params }: { params: Promise<{ path: string[] }> },
) {
  const site = await publishedSiteForRequest(request);
  if (!site) return new Response("Not found", { status: 404 });

  const { path } = await params;
  const match = matchPath(`/${path.join("/")}`);
  const page = match ? await resolvePage(match, site.key) : null;
  if (!page) return new Response("Not found", { status: 404 });

  const [fonts, emblem, photo] = await Promise.all([
    loadOgFonts(),
    loadEmblem(),
    page.image
      ? loadPhoto(
          absoluteUrl((page.image.sizes?.wide ?? page.image).url, site.key),
        )
      : undefined,
  ]);
  const png = new ImageResponse(
    <OgCard
      title={page.title}
      eyebrow={page.eyebrow}
      emblem={emblem}
      photo={photo}
      host={new URL(siteOrigin(site.key)).host}
    />,
    { ...OG_IMAGE_SIZE, fonts },
  );

  const jpeg = await sharp(Buffer.from(await png.arrayBuffer()))
    .jpeg({ quality: 80, progressive: true, mozjpeg: true })
    .toBuffer();

  const versioned = new URL(request.url).searchParams.has("v");
  return new Response(new Uint8Array(jpeg), {
    headers: {
      "Content-Type": "image/jpeg",
      "Content-Length": String(jpeg.byteLength),
      "Cache-Control": versioned
        ? "public, max-age=31536000, immutable"
        : "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800",
    },
  });
}
