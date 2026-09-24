import type { Context } from "hono";
import { getConnInfo } from "@hono/node-server/conninfo";

/**
 * The address the request came from. In production the API sits behind one
 * reverse proxy, which appends the client address to `X-Forwarded-For`, so
 * the last entry is the one the proxy saw. Earlier entries are whatever the
 * client sent and are not trusted.
 */
export function clientIp(c: Context): string | undefined {
  const forwarded = c.req.header("x-forwarded-for");
  if (forwarded) {
    const last = forwarded.split(",").at(-1)?.trim();
    if (last) return last;
  }

  const realIp = c.req.header("x-real-ip")?.trim();
  if (realIp) return realIp;

  try {
    return getConnInfo(c).remote.address;
  } catch {
    // `app.request()` in tests has no socket.
    return undefined;
  }
}
