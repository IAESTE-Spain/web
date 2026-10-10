import { renderLlmsTxt } from "@/lib/markdown/llms";
import { absoluteUrl } from "@/lib/site";
import { publishedSiteForRequest } from "@/lib/sites/request";

export async function GET(request: Request) {
  const site = await publishedSiteForRequest(request);
  if (!site) return new Response("Not found", { status: 404 });

  const body = await renderLlmsTxt(
    (path) => absoluteUrl(path, site.key),
    site.key,
  );
  return new Response(body, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control":
        "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
