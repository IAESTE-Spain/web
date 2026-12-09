import { renderMarkdown } from "@/lib/markdown/render";
import { localizedPath, matchPath } from "@/lib/routes";
import { absoluteUrl } from "@/lib/site";
import { publishedSiteForRequest } from "@/lib/sites/request";

/**
 * Markdown versions of pages. Reached through `proxy.ts`, which rewrites
 * `/foo.md` and `Accept: text/markdown` requests to `/md/<locale>/foo`.
 */
export async function GET(
  request: Request,
  { params }: { params: Promise<{ path: string[] }> },
) {
  const site = await publishedSiteForRequest(request);
  const { path } = await params;
  const match = matchPath(`/${path.join("/")}`);
  const urlOf = (target: string) => absoluteUrl(target, site?.key);
  const markdown =
    site && match ? await renderMarkdown(match, urlOf, site.key) : null;

  const headers = {
    "Content-Type": "text/markdown; charset=utf-8",
    Vary: "Accept",
  };

  if (!match || !markdown) {
    return new Response("# Not found\n", { status: 404, headers });
  }

  return new Response(markdown, {
    headers: {
      ...headers,
      "Cache-Control":
        "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
      Link: `<${urlOf(localizedPath(match.locale, match.route, match.params))}>; rel="canonical"`,
      "X-Robots-Tag": "noindex",
    },
  });
}
