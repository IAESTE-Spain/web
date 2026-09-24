import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import createMiddleware from "next-intl/middleware";

import { routing } from "./i18n/routing";
import { markdownRewrite } from "./lib/markdown/negotiate";

const handleI18nRouting = createMiddleware(routing);

/**
 * 1. Markdown: `/es/foo.md`, or `/es/foo` requested with
 *    `Accept: text/markdown`, is rewritten to the markdown route handler.
 * 2. Everything else goes through next-intl, which negotiates `/` and keeps
 *    the locale prefix.
 *
 * Pages answer differently depending on `Accept`, so every response varies on
 * it and caches keep the HTML and markdown versions apart.
 */
export default function proxy(request: NextRequest) {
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
