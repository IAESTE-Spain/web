import { headers } from "next/headers";

import type { Site } from "./registry";
import { siteFromHost, siteFromRequest } from "./host";
import { resolveSite } from "./registry";

/** The published site a route handler's request is for, or null. */
export function publishedSiteForRequest(
  request: Request,
): Promise<Site | null> {
  return resolveSite(siteFromRequest(request));
}

/** The published site of the request being served, or null. */
export async function publishedSiteForHeaders(): Promise<Site | null> {
  return resolveSite(siteFromHost((await headers()).get("host")));
}
