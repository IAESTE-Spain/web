import { isLocale } from "@iaeste/validators/locale";

import { prefixedPath } from "@/lib/routes";
import { absoluteUrl, siteOrigin } from "@/lib/site";
import { coconPageOf } from "./pages";

/** The CoCon site's subdomain, and the folder its pages live in. */
export const COCON_SITE = "cocon";

export function coconUrl(path = "/"): string {
  return absoluteUrl(path, COCON_SITE);
}

/** Its home per language (with its markdown), its pages and each workshop's. */
function servesPath(pathname: string): boolean {
  const bare = pathname.replace(/\.md$/, "");
  const [locale = "", page, workshop, ...rest] = prefixedPath(
    bare === "/index" ? "/" : bare,
  )
    .slice(1)
    .split("/");
  if (!isLocale(locale) || rest.length > 0) return false;
  if (page === undefined) return true;
  if (pathname.endsWith(".md")) return false;
  const key = coconPageOf(page);
  return workshop === undefined ? key !== undefined : key === "workshops";
}

/**
 * Where a request to the CoCon host belongs when it is not for its one page
 * per language: the national site. Null when CoCon serves it.
 */
export function coconRedirect(
  site: string,
  { pathname, search }: URL,
): URL | null {
  if (site !== COCON_SITE) return null;
  if (servesPath(pathname)) return null;
  return new URL(`${pathname}${search}`, siteOrigin());
}
