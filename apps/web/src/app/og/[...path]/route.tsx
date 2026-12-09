import { ogImageResponse } from "@/lib/og/response";
import { resolvePage } from "@/lib/pages";
import { matchPath } from "@/lib/routes";
import { publishedSiteForRequest } from "@/lib/sites/request";

/**
 * Social card for a page: `/og/es/experiencias/ana` renders the card for
 * `/es/experiencias/ana`. Title, label and photo come from the page's content.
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

  return ogImageResponse(request, page);
}
