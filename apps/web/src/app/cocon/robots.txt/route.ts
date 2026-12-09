import { env } from "@iaeste/env/web";

/** The CoCon host's `/robots.txt`, rewritten here in `next.config.ts`. */
export function GET() {
  const rule = env.WEB_NOINDEX ? "Disallow: /" : "Allow: /\nDisallow: /api/";
  return new Response(`User-Agent: *\n${rule}\n`);
}

export const dynamic = "force-dynamic";
