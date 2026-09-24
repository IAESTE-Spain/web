import { createMiddleware } from "hono/factory";

import { secretsMatch } from "../../lib/tokens";

/**
 * Guards `/v1/admin/*` with the service token only the CMS server holds.
 * The CMS checks the editor's role before calling; the API trusts the token.
 */
export function requireAdminToken(expected: string) {
  return createMiddleware(async (c, next) => {
    const header = c.req.header("authorization") ?? "";
    const [scheme, token] = header.split(" ", 2);
    if (
      scheme?.toLowerCase() !== "bearer" ||
      !token ||
      !secretsMatch(token, expected)
    ) {
      c.header("WWW-Authenticate", 'Bearer realm="admin"');
      return c.json({ error: "unauthorized" as const }, 401);
    }
    await next();
  });
}
