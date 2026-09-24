import { serve } from "@hono/node-server";

import { env } from "@iaeste/env/api";

import { createApp } from "./app";

const app = createApp({ corsOrigins: env.CORS_ALLOWED_ORIGINS });

const server = serve({ fetch: app.fetch, port: env.API_PORT }, (info) => {
  console.log(`[api] listening on http://localhost:${info.port}`);
});

function shutdown(signal: NodeJS.Signals) {
  console.log(`[api] received ${signal}, shutting down`);
  server.close((error) => {
    if (error) {
      console.error("[api] failed to close the server", error);
      process.exit(1);
    }
    process.exit(0);
  });
  setTimeout(() => process.exit(1), 10_000).unref();
}

process.once("SIGINT", shutdown);
process.once("SIGTERM", shutdown);
