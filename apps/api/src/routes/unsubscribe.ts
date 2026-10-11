import { Hono } from "hono";
import { z } from "zod";

import { defaultLocale } from "@iaeste/validators/locale";

import type { LinkConfig } from "../lib/links";
import type { LeadService } from "../services/leads";
import { unsubscribeUrl } from "../lib/links";
import { validate } from "../lib/validate";

export interface UnsubscribeRouteDependencies {
  leadService: LeadService;
  links: LinkConfig;
}

const tokenQuerySchema = z.object({ token: z.string().max(200).default("") });

/**
 * Unsubscribing from broadcasts.
 *
 * - `POST` unsubscribes. It is the RFC 8058 one-click endpoint named in
 *   `List-Unsubscribe`: mail clients post `List-Unsubscribe=One-Click` to it
 *   and read only the status code. The website's unsubscribe page calls it
 *   too, when the person presses its button.
 * - `GET` only sends the browser to that page, so a mail scanner that opens
 *   the link unsubscribes nobody.
 */
export function createUnsubscribeRoutes({
  leadService,
  links,
}: UnsubscribeRouteDependencies) {
  return new Hono()
    .post("/", validate("query", tokenQuerySchema), async (c) => {
      const result = await leadService.unsubscribe(c.req.valid("query").token);
      return result.ok
        ? c.json({ status: "unsubscribed" as const }, 200)
        : c.json({ error: "invalid_token" as const }, 404);
    })
    .get("/", validate("query", tokenQuerySchema), async (c) => {
      const { token } = c.req.valid("query");
      const locale =
        (await leadService.unsubscribeTokenLocale(token)) ?? defaultLocale;
      return c.redirect(unsubscribeUrl(links, locale, token), 303);
    });
}
