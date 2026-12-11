import { NextRequest, NextResponse } from "next/server";
import createMiddleware from "next-intl/middleware";

import type { SiteKey } from "@iaeste/validators/site";
import { env } from "@iaeste/env/web";
import { isCommitteeSite } from "@iaeste/validators/site";

import { COCON_SITE, coconRedirect } from "./app/cocon/site";
import { routing } from "./i18n/routing";
import { CONSENT_COOKIE } from "./lib/consent";
import { serializeUtm, UTM_COOKIE, utmFromSearchParams } from "./lib/leads/utm";
import { markdownRewrite } from "./lib/markdown/negotiate";
import { localizedPath, matchPath, prefixedPath } from "./lib/routes";
import { servedWithPrefix } from "./lib/seo/legacy-redirects";
import { siteOrigin } from "./lib/site";
import { siteFromHost } from "./lib/sites/host";
import { isCommitteeOnly, isNationalOnly } from "./lib/sites/routes";

const handleI18nRouting = createMiddleware(routing);

/**
 * 1. The host picks the site: the national one, or a local committee's on
 *    its subdomain. A committee host sends pages only the national site has
 *    to the national origin, and the CoCon host does so with all but its page.
 *    The national host sends the join page, which only committees have, to
 *    the students page.
 * 2. Markdown: `/foo.md`, or `/foo` requested with
 *    `Accept: text/markdown`, is rewritten to the markdown route handler,
 *    which reads the host itself.
 * 3. Everything else goes through next-intl, which reads the locale from the
 *    path (Spanish when there is none) and redirects `/es/foo` to `/foo`,
 *    except the paths in `servedWithPrefix`. Its result is then rewritten
 *    under `/<site>`, the first segment of every page route, so each site is
 *    rendered and cached on its own.
 * 4. Once the visitor has accepted cookies, the first page of a session that
 *    carries `utm_*` parameters stores them in a session cookie, so a lead
 *    sent later credits the campaign that brought the visitor.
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
  const { pathname, search } = request.nextUrl;
  const site = siteFromHost(request.headers.get("host"));

  const match = matchPath(pathname.replace(/\.md$/, ""));
  if (match && isCommitteeSite(site) && isNationalOnly(match.route)) {
    return NextResponse.redirect(new URL(`${pathname}${search}`, siteOrigin()));
  }
  if (match && !isCommitteeSite(site) && isCommitteeOnly(match.route)) {
    const url = request.nextUrl.clone();
    const suffix = pathname.endsWith(".md") ? ".md" : "";
    url.pathname = localizedPath(match.locale, "/students") + suffix;
    return NextResponse.redirect(url, 308);
  }

  const moved = coconRedirect(site, request.nextUrl);
  if (moved) return NextResponse.redirect(moved);

  const target = markdownRewrite(pathname, request.headers.get("accept"));

  if (target) {
    const url = request.nextUrl.clone();
    url.pathname = site === COCON_SITE ? `/cocon${target}` : target;
    const response = NextResponse.rewrite(url);
    response.headers.set("Vary", "Accept");
    return response;
  }

  const page = servedWithPrefix.has(pathname)
    ? new NextRequest(
        new URL(`${pathname.slice("/es".length)}${search}`, request.url),
        { headers: request.headers },
      )
    : request;
  const response = underSite(handleI18nRouting(page), page, site);
  response.headers.append("Vary", "Accept");

  const accepted = request.cookies.get(CONSENT_COOKIE)?.value === "accepted";
  const utm = utmFromSearchParams(request.nextUrl.searchParams);
  if (accepted && utm && !request.cookies.has(UTM_COOKIE)) {
    // No `maxAge`: the cookie ends with the browser session. Readable from
    // the page so the cookie banner can delete it when consent is withdrawn.
    response.cookies.set(UTM_COOKIE, serializeUtm(utm), {
      sameSite: "lax",
      secure: request.nextUrl.protocol === "https:",
      path: "/",
    });
  }
  return response;
}

/**
 * Moves next-intl's answer under the `[site]` segment. Redirects pass
 * through. A rewrite or a pass-through keeps every header next-intl set (the
 * locale it resolved, its cookie, the `Link` alternates) and gets a new
 * rewrite target; the pass-through marker is dropped, because one response
 * cannot both continue and rewrite.
 */
function underSite(
  response: NextResponse,
  request: NextRequest,
  site: SiteKey,
): NextResponse {
  if (response.headers.has("location")) return response;

  const target = new URL(
    response.headers.get("x-middleware-rewrite") ?? request.url,
  );
  // next-intl passes a path it cannot decode through without its locale.
  target.pathname = `/${site}${prefixedPath(target.pathname)}`;

  const headers = new Headers(response.headers);
  headers.delete("x-middleware-next");
  headers.delete("x-middleware-rewrite");
  return NextResponse.rewrite(target, { headers });
}

export const config = {
  matcher: [
    // Pages: everything except API routes, generated images, the markdown
    // handler, Next internals and files with an extension.
    "/((?!api/|og/|post/|cover/|md/|_next|_vercel|.*\\..*).*)",
    // Markdown versions of pages.
    "/(.*\\.md)",
  ],
};
