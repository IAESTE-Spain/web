import { Hono } from "hono";
import { z } from "zod";

import { defaultLocale } from "@iaeste/validators/locale";

import type { LinkConfig } from "../lib/links";
import type { LeadService } from "../services/leads";
import { webResultUrl } from "../lib/links";
import { validate } from "../lib/validate";

export interface UnsubscribeRouteDependencies {
  leadService: LeadService;
  links: LinkConfig;
}

const tokenQuerySchema = z.object({ token: z.string().max(200).default("") });

/**
 * Unsubscribe links from broadcasts.
 *
 * - `POST` is the RFC 8058 one-click endpoint named in `List-Unsubscribe`:
 *   mail clients post `List-Unsubscribe=One-Click` to it and read only the
 *   status code.
 * - `GET` is the footer link a person clicks. It unsubscribes and redirects
 *   to the website, which shows the result.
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
      const result = await leadService.unsubscribe(c.req.valid("query").token);
      return c.redirect(
        webResultUrl(
          links,
          "unsubscribed",
          result.ok ? result.locale : defaultLocale,
          result.ok ? "unsubscribed" : "invalid",
        ),
        303,
      );
    });
}
