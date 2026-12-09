import { isLocale } from "@iaeste/validators/locale";

import { absoluteUrl, siteOrigin } from "@/lib/site";

/** The CoCon site's subdomain, and the folder its pages live in. */
export const COCON_SITE = "cocon";

export function coconUrl(path = "/"): string {
  return absoluteUrl(path, COCON_SITE);
}

/**
 * Where a request belongs when the host it came to does not serve it, or
 * null when it does. CoCon is one page per language: the rest of its host
 * leads to the national site, and `/es/cocon` on any host leads to it.
 */
export function coconRedirect(
  site: string,
  { pathname, search }: URL,
): URL | null {
  const page = /^\/([^/]+)\/cocon(\.md)?$/.exec(pathname);
  if (page && isLocale(page[1])) {
    return new URL(coconUrl(`/${page[1]}${page[2] ?? ""}${search}`));
  }
  if (site !== COCON_SITE) return null;

  const home = pathname.slice(1).replace(/\.md$/, "");
  if (home === "" || isLocale(home)) return null;
  return new URL(`${pathname}${search}`, siteOrigin());
}
