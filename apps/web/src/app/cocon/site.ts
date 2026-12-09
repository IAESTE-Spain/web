import { isLocale } from "@iaeste/validators/locale";

import { absoluteUrl, siteOrigin } from "@/lib/site";

/** The CoCon site's subdomain, and the folder its pages live in. */
export const COCON_SITE = "cocon";

export function coconUrl(path = "/"): string {
  return absoluteUrl(path, COCON_SITE);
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
  const home = pathname.slice(1).replace(/\.md$/, "");
  if (home === "" || home === "index" || isLocale(home)) return null;
  return new URL(`${pathname}${search}`, siteOrigin());
}
