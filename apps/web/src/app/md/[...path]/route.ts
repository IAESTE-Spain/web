import { renderMarkdown } from "@/lib/markdown/render";
import { matchPath } from "@/lib/routes";
import { absoluteUrl } from "@/lib/site";

/**
 * Markdown versions of pages. Reached through `proxy.ts`, which rewrites
 * `/es/foo.md` and `Accept: text/markdown` requests to `/md/es/foo`.
 */
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ path: string[] }> },
) {
  const { path } = await params;
  const pathname = `/${path.join("/")}`;
  const match = matchPath(pathname);
  const markdown = match ? await renderMarkdown(match, absoluteUrl) : null;

  const headers = {
    "Content-Type": "text/markdown; charset=utf-8",
    Vary: "Accept",
  };

  if (!markdown) {
    return new Response("# Not found\n", { status: 404, headers });
  }

  return new Response(markdown, {
    headers: {
      ...headers,
      "Cache-Control":
        "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
      Link: `<${absoluteUrl(pathname)}>; rel="canonical"`,
      "X-Robots-Tag": "noindex",
    },
  });
}
