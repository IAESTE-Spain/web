/**
 * Pure helpers over the route table in `@/i18n/routing`. They turn an
 * internal route plus params into a public URL path and back, without
 * importing Next, so sitemaps, metadata, markdown and tests share one
 * implementation.
 */
import type { Locale } from "@iaeste/validators/locale";
import { defaultLocale, isLocale } from "@iaeste/validators/locale";

import type { AppPathname, StaticPathname } from "@/i18n/routing";
import { pathnames } from "@/i18n/routing";

export type RouteParams = Record<string, string>;

export interface RouteMatch {
  locale: Locale;
  route: AppPathname;
  params: RouteParams;
}

function template(route: AppPathname, locale: Locale): string {
  const entry = pathnames[route];
  return typeof entry === "string" ? entry : entry[locale];
}

/**
 * `/experiences/[slug]` + `{ slug }` → `/experiencias/<slug>` in `es`,
 * `/en/experiences/<slug>` in `en`.
 */
export function localizedPath(
  locale: Locale,
  route: AppPathname,
  params: RouteParams = {},
): string {
  const path = template(route, locale).replace(
    /\[(\w+)\]/g,
    (_, name: string) => {
      const value = params[name];
      if (value === undefined) {
        throw new Error(`Missing param "${name}" for route ${route}`);
      }
      return encodeURIComponent(value);
    },
  );
  if (locale === defaultLocale) return path;
  return path === "/" ? `/${locale}` : `/${locale}${path}`;
}

/** A public path with its locale always spelled out: `/blog` → `/es/blog`. */
export function prefixedPath(pathname: string): string {
  const segments = pathname.split("/").filter(Boolean);
  if (!isLocale(segments[0])) segments.unshift(defaultLocale);
  return `/${segments.join("/")}`;
}

/**
 * The inverse of `localizedPath`. Returns null for unknown paths. Spanish
 * paths are read with and without `/es`.
 */
export function matchPath(pathname: string): RouteMatch | null {
  const [first, ...rest] = prefixedPath(pathname).split("/").slice(1);
  if (!isLocale(first)) return null;

  for (const route of Object.keys(pathnames) as AppPathname[]) {
    const params = matchTemplate(template(route, first), rest);
    if (params) return { locale: first, route, params };
  }
  return null;
}

function matchTemplate(
  template: string,
  segments: string[],
): RouteParams | null {
  const parts = template.split("/").filter(Boolean);
  if (parts.length !== segments.length) return null;
  const params: RouteParams = {};
  const matches = parts.every((part, index) => {
    const segment = segments[index] ?? "";
    const param = /^\[(\w+)\]$/.exec(part);
    if (param?.[1]) {
      try {
        params[param[1]] = decodeURIComponent(segment);
      } catch {
        // Malformed percent-encoding such as `%E0` names no document.
        return false;
      }
      return true;
    }
    return part === segment;
  });
  return matches ? params : null;
}

/**
 * The route a browser path or a rendered path belongs to. The browser sees
 * the public path (`/comites`); a page rendered on the server sees the
 * path after the proxy's rewrite (`/national/es/committees`), with the site
 * segment and the internal route name. Returns null for unknown paths.
 */
export function routeOfPath(pathname: string): AppPathname | null {
  const segments = pathname.split("/").filter(Boolean);
  if (segments.length >= 2 && !isLocale(segments[0]) && isLocale(segments[1])) {
    segments.shift();
  }
  const path = prefixedPath(segments.join("/"));
  const rest = path.split("/").slice(2);

  // Any single segment matches a committee page, so a rendered path such as
  // `/lleida/es/about` is checked against the internal route names first.
  const public_ = matchPath(path);
  if (public_ && public_.route !== "/[slug]") return public_.route;
  const routes = Object.keys(pathnames) as AppPathname[];
  return routes.find((route) => matchTemplate(route, rest)) ?? null;
}

/** Internal routes without params: the fixed pages and collection indexes. */
export const staticRoutes = (Object.keys(pathnames) as AppPathname[]).filter(
  (route): route is StaticPathname => !route.includes("["),
);

/**
 * Content stores links as internal routes (`/students`, `/students#apply`) or
 * full URLs. Returns the public path for internal routes and leaves anything
 * else untouched.
 */
export function publicHref(locale: Locale, href: string): string {
  if (!href.startsWith("/")) return href;
  const [path = "/", hash] = href.split("#");
  if (!(path in pathnames) || path.includes("[")) return href;
  const localized = localizedPath(locale, path as AppPathname);
  return hash ? `${localized}#${hash}` : localized;
}

/** The internal route for an internal href, or null for external links. */
export function internalRoute(
  href: string,
): { route: StaticPathname; hash?: string } | null {
  if (!href.startsWith("/")) return null;
  const [path = "/", hash] = href.split("#");
  if (!(path in pathnames) || path.includes("[")) return null;
  return { route: path as StaticPathname, hash };
}
