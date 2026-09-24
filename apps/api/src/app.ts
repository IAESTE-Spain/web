import { Hono } from "hono";
import { cors } from "hono/cors";
import { logger } from "hono/logger";
import { secureHeaders } from "hono/secure-headers";

import { healthRoutes } from "./routes/health";
import { leadRoutes } from "./routes/leads";

export interface AppOptions {
  /** Browser origins allowed to call `/v1/*`. */
  corsOrigins: string[];
  /** Log each request. Off in tests. */
  logRequests?: boolean;
}

/**
 * Builds the HTTP app. Configuration is passed in rather than read from the
 * environment, so tests can build an app without a `.env`.
 */
export function createApp({ corsOrigins, logRequests = true }: AppOptions) {
  const app = new Hono();

  if (logRequests) app.use(logger());
  app.use(secureHeaders());
  app.use(
    "/v1/*",
    cors({
      origin: corsOrigins,
      allowMethods: ["GET", "POST", "OPTIONS"],
      maxAge: 600,
    }),
  );

  app.notFound((c) => c.json({ error: "not_found" as const }, 404));
  app.onError((error, c) => {
    console.error("[api] unhandled error", error);
    return c.json({ error: "internal_error" as const }, 500);
  });

  // Routes are chained so their types flow into `AppType` for the RPC client.
  return app.route("/health", healthRoutes).route("/v1/leads", leadRoutes);
}

/** The API's route types. Import with `import type` only. */
export type AppType = ReturnType<typeof createApp>;
