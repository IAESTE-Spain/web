import { renderLlmsTxt } from "@/lib/markdown/llms";
import { absoluteUrl } from "@/lib/site";

export async function GET() {
  return new Response(await renderLlmsTxt(absoluteUrl), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control":
        "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
