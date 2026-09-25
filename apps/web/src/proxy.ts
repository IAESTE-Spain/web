import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import createMiddleware from "next-intl/middleware";

import { env } from "@iaeste/env/web";

import { routing } from "./i18n/routing";
import { serializeUtm, UTM_COOKIE, utmFromSearchParams } from "./lib/leads/utm";
import { markdownRewrite } from "./lib/markdown/negotiate";

const handleI18nRouting = createMiddleware(routing);

/**
 * 1. Markdown: `/es/foo.md`, or `/es/foo` requested with
 *    `Accept: text/markdown`, is rewritten to the markdown route handler.
 * 2. Everything else goes through next-intl, which negotiates `/` and keeps
 *    the locale prefix.
 * 3. The first page of a session that carries `utm_*` parameters stores them
 *    in a session cookie, so a lead sent later credits the campaign that
 *    brought the visitor.
 *
 * Pages answer differently depending on `Accept`, so every response varies on
 * it and caches keep the HTML and markdown versions apart. With `WEB_NOINDEX`
 * every response also tells crawlers not to index it.
 */
export default function proxy(request: NextRequest) {
  const response = route(request);
  if (env.WEB_NOINDEX)
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
  return response;
}

function route(request: NextRequest): NextResponse {
  const { pathname } = request.nextUrl;
  const target = markdownRewrite(pathname, request.headers.get("accept"));

  if (target) {
    const url = request.nextUrl.clone();
    url.pathname = target;
    const response = NextResponse.rewrite(url);
    response.headers.set("Vary", "Accept");
    return response;
  }

  // A `.md` URL that is not a page: let it 404 rather than add a locale.
  if (pathname.endsWith(".md")) return NextResponse.next();

  const response = handleI18nRouting(request);
  response.headers.append("Vary", "Accept");

  const utm = utmFromSearchParams(request.nextUrl.searchParams);
  if (utm && !request.cookies.has(UTM_COOKIE)) {
    // No `maxAge`: the cookie ends with the browser session.
    response.cookies.set(UTM_COOKIE, serializeUtm(utm), {
      httpOnly: true,
      sameSite: "lax",
      secure: request.nextUrl.protocol === "https:",
      path: "/",
    });
  }
  return response;
}

export const config = {
  matcher: [
    // Pages: everything except API routes, generated images, the markdown
    // handler, Next internals and files with an extension.
    "/((?!api/|og/|md/|_next|_vercel|.*\\..*).*)",
    // Markdown versions of pages.
    "/(.*\\.md)",
  ],
};
