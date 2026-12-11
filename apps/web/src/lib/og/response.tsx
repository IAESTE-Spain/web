import { ImageResponse } from "next/og";
import sharp from "sharp";

import type { SiteKey } from "@iaeste/validators/site";

import type { Media } from "@/lib/content";
import { loadEmblem, loadOgFonts, loadPhoto } from "@/lib/og/assets";
import { OgCard } from "@/lib/og/card";
import { OG_IMAGE_SIZE } from "@/lib/seo/metadata";
import { SITE_NAME, siteOrigin } from "@/lib/site";

/**
 * Renders a social card.
 *
 * Satori renders a PNG; sharp re-encodes it as a progressive JPEG at q80,
 * which keeps cards well under the 300 KB that WhatsApp and LinkedIn accept.
 * Metadata links here with a `?v=` content hash, so the response can be
 * cached as immutable.
 */
export async function ogImageResponse(
  request: Request,
  page: {
    siteName?: string;
    title: string;
    eyebrow: string;
    image?: Media;
    site: SiteKey;
  },
): Promise<Response> {
  const [fonts, emblem, photo] = await Promise.all([
    loadOgFonts(),
    loadEmblem(),
    page.image
      ? loadPhoto((page.image.sizes?.wide ?? page.image).url, page.site)
      : undefined,
  ]);
  const png = new ImageResponse(
    <OgCard
      siteName={page.siteName ?? SITE_NAME}
      title={page.title}
      eyebrow={page.eyebrow}
      emblem={emblem}
      photo={photo}
      host={new URL(siteOrigin(page.site)).host}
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
