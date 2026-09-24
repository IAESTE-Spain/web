/**
 * The visitor's address as the site's reverse proxy saw it: the last entry of
 * `X-Forwarded-For`, which the proxy appends. Earlier entries come from the
 * client and are not trusted. This mirrors how the API reads its own
 * requests, so the address the site forwards is the one the API records as
 * the consent IP and rate-limits on.
 */
export function clientIpFromHeaders(headers: Headers): string | undefined {
  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) {
    const last = forwarded.split(",").at(-1)?.trim();
    if (last) return last;
  }
  const realIp = headers.get("x-real-ip")?.trim();
  return realIp === "" ? undefined : realIp;
}
