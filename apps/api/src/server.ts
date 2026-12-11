import { serve } from "@hono/node-server";

import { createDb } from "@iaeste/db/client";
import { createConsoleSender, createResendSender } from "@iaeste/email";
import { env } from "@iaeste/env/api";

import { createApp } from "./app";
import { createCommitteeDirectory } from "./lib/committee-directory";
import { consoleLogger } from "./lib/logger";
import { createDrizzleBroadcastRepository } from "./repositories/drizzle-broadcasts";
import { createDrizzleLeadRepository } from "./repositories/drizzle-leads";
import { applyRetention } from "./services/retention";

const DAY_MS = 24 * 60 * 60 * 1000;

const database = createDb(env.DATABASE_URL);

if (!env.RESEND_API_KEY) {
  if (env.NODE_ENV === "production") {
    throw new Error("RESEND_API_KEY is required in production.");
  }
  consoleLogger.info("RESEND_API_KEY is not set: emails are printed here");
}

const leads = createDrizzleLeadRepository(database.db);

const app = createApp({
  adminToken: env.API_ADMIN_TOKEN,
  links: { apiPublicUrl: env.API_PUBLIC_URL, webPublicUrl: env.WEB_PUBLIC_URL },
  leadsNotifyTo: env.LEADS_NOTIFY_TO,
  committees: createCommitteeDirectory({
    cmsUrl: env.CMS_INTERNAL_URL,
    logger: consoleLogger,
  }),
  leads,
  broadcasts: createDrizzleBroadcastRepository(database.db),
  email: env.RESEND_API_KEY
    ? createResendSender({ apiKey: env.RESEND_API_KEY, from: env.EMAIL_FROM })
    : createConsoleSender(),
});

const server = serve({ fetch: app.fetch, port: env.API_PORT }, (info) => {
  console.log(`[api] listening on http://localhost:${info.port}`);
});

// Also on start, since a deploy or restart resets the timer.
const removeOldData = () =>
  void applyRetention(leads, new Date(), consoleLogger);
removeOldData();
setInterval(removeOldData, DAY_MS).unref();

function shutdown(signal: NodeJS.Signals) {
  console.log(`[api] received ${signal}, shutting down`);
  server.close((error) => {
    void database.close().finally(() => {
      if (error) {
        console.error("[api] failed to close the server", error);
        process.exit(1);
      }
      process.exit(0);
    });
  });
  setTimeout(() => process.exit(1), 10_000).unref();
}

process.once("SIGINT", shutdown);
process.once("SIGTERM", shutdown);
