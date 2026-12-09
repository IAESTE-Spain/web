import { isLocale } from "@iaeste/validators/locale";

import { localizedPath } from "@/lib/routes";
import { renderCoconMarkdown } from "../../markdown";
import { coconUrl } from "../../site";

/** The page's markdown version, where the proxy rewrites `/index.md`. */
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ locale: string }> },
) {
  const { locale } = await params;
  if (!isLocale(locale)) return new Response("# Not found\n", { status: 404 });

  return new Response(await renderCoconMarkdown(locale), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      Vary: "Accept",
      "Cache-Control":
        "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
      Link: `<${coconUrl(localizedPath(locale, "/"))}>; rel="canonical"`,
      "X-Robots-Tag": "noindex",
    },
  });
}
