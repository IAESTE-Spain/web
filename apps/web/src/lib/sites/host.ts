import type { SiteKey } from "@iaeste/validators/site";
import { env } from "@iaeste/env/web";
import { siteKeyFromHost } from "@iaeste/validators/site";

/** The site a `Host` header asks for. Safe in the proxy and route handlers. */
export function siteFromHost(host: string | null | undefined): SiteKey {
  return siteKeyFromHost(host, env.WEB_PUBLIC_URL);
}

/** The site a route handler's request is for. */
export function siteFromRequest(request: Request): SiteKey {
  return siteFromHost(request.headers.get("host"));
}
