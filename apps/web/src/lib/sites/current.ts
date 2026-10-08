import { site as rootSite } from "next/root-params";

import type { SiteKey } from "@iaeste/validators/site";

/**
 * The site of the page being rendered, from the `[site]` segment the proxy
 * adds. Server Components only: route handlers and server actions read the
 * host instead (`./host`).
 */
export function currentSiteKey(): Promise<SiteKey> {
  return rootSite();
}
