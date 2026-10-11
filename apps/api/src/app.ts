import { Hono } from "hono";
import { cors } from "hono/cors";
import { logger as requestLogger } from "hono/logger";
import { secureHeaders } from "hono/secure-headers";

import type { EmailSender } from "@iaeste/email";

import type { CommitteeDirectory } from "./lib/committee-directory";
import type { LinkConfig } from "./lib/links";
import type { Logger } from "./lib/logger";
import type { RateLimitOptions } from "./lib/rate-limit";
import type { BroadcastRepository, LeadRepository } from "./repositories/types";
import { consoleLogger } from "./lib/logger";
import { createRateLimiter } from "./lib/rate-limit";
import { createAdminRoutes } from "./routes/admin";
import { healthRoutes } from "./routes/health";
import { createLeadRoutes } from "./routes/leads";
import { createUnsubscribeRoutes } from "./routes/unsubscribe";
import { createBroadcastService } from "./services/broadcasts";
import { createLeadService } from "./services/leads";

export interface AppOptions {
  /** Browser origins allowed to call `/v1/*`. */
  corsOrigins: string[];
  /** Log each request. Off in tests. */
  logRequests?: boolean;
  /** Bearer token for `/v1/admin/*`. */
  adminToken: string;
  links: LinkConfig;
  /** Inbox told about leads without a committee that has an email. */
  leadsNotifyTo: string;
  /** Matches a lead's university to its local committee. */
  committees: CommitteeDirectory;
  leads: LeadRepository;
  broadcasts: BroadcastRepository;
  email: EmailSender;
  /** Per-IP limit on `POST /v1/leads`. */
  leadRateLimit?: RateLimitOptions;
  logger?: Logger;
  now?: () => Date;
}

/**
 * Sized for a lecture hall filling in the form at once behind one
 * university IP, not for a single person.
 */
const defaultLeadRateLimit: RateLimitOptions = {
  limit: 60,
  windowMs: 15 * 60 * 1000,
};

/**
 * Builds the HTTP app. Configuration and storage are passed in rather than
 * read from the environment, so tests can build an app without a `.env` or a
 * database.
 */
export function createApp(options: AppOptions) {
  const logger = options.logger ?? consoleLogger;
  const now = options.now ?? (() => new Date());
  const services = { logger, now, links: options.links, email: options.email };

  const leadService = createLeadService({
    ...services,
    leads: options.leads,
    committees: options.committees,
    notifyTo: options.leadsNotifyTo,
  });
  const broadcastService = createBroadcastService({
    ...services,
    leads: options.leads,
    broadcasts: options.broadcasts,
  });

  const app = new Hono();

  if (options.logRequests ?? true) {
    // Query strings carry opt-in and unsubscribe tokens and admin searches.
    app.use(
      requestLogger((line) => {
        console.log(line.replace(/\?\S*/, ""));
      }),
    );
  }
  app.use(secureHeaders());
  app.use(
    "/v1/*",
    cors({
      origin: options.corsOrigins,
      allowMethods: ["GET", "POST", "OPTIONS"],
      maxAge: 600,
    }),
  );

  app.notFound((c) => c.json({ error: "not_found" as const }, 404));
  app.onError((error, c) => {
    logger.error("unhandled error", { path: c.req.path, error });
    return c.json({ error: "internal_error" as const }, 500);
  });

  // Routes are chained so their types flow into `AppType` for the RPC client.
  return app
    .route("/health", healthRoutes)
    .route(
      "/v1/leads",
      createLeadRoutes({
        leadService,
        links: options.links,
        submitLimiter: createRateLimiter(
          options.leadRateLimit ?? defaultLeadRateLimit,
        ),
      }),
    )
    .route(
      "/v1/unsubscribe",
      createUnsubscribeRoutes({ leadService, links: options.links }),
    )
    .route(
      "/v1/admin",
      createAdminRoutes({
        adminToken: options.adminToken,
        leads: options.leads,
        broadcasts: options.broadcasts,
        broadcastService,
      }),
    );
}

/** The API's route types. Import with `import type` only. */
export type AppType = ReturnType<typeof createApp>;
