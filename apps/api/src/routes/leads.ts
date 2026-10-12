import { Hono } from "hono";
import { z } from "zod";

import { leadFormSchema } from "@iaeste/validators/lead";
import { defaultLocale } from "@iaeste/validators/locale";

import type { LinkConfig } from "../lib/links";
import type { RateLimiter } from "../lib/rate-limit";
import type { LeadService } from "../services/leads";
import { clientIp } from "../lib/client-ip";
import { confirmUrl } from "../lib/links";
import { validate } from "../lib/validate";

export interface LeadRouteDependencies {
  leadService: LeadService;
  links: LinkConfig;
  submitLimiter: RateLimiter;
}

const confirmQuerySchema = z.object({ token: z.string().max(200).default("") });

/**
 * Lead capture and the opt-in.
 *
 * `POST /` answers 202 whether the address is new, pending or already
 * confirmed, so the form cannot be used to test which addresses are on the
 * list. A filled honeypot gets the same answer and nothing is stored.
 *
 * `POST /confirm` confirms; the website calls it when the person presses its
 * button. `GET /confirm` only sends the browser to that page, so a mail
 * scanner that opens the link confirms nothing.
 */
export function createLeadRoutes({
  leadService,
  links,
  submitLimiter,
}: LeadRouteDependencies) {
  return new Hono()
    .post(
      "/",
      async (c, next) => {
        const verdict = submitLimiter.check(clientIp(c) ?? "unknown");
        if (!verdict.allowed) {
          c.header("Retry-After", String(verdict.retryAfterSeconds));
          return c.json(
            {
              error: "rate_limited" as const,
              retryAfterSeconds: verdict.retryAfterSeconds,
            },
            429,
          );
        }
        await next();
      },
      validate("json", leadFormSchema),
      async (c) => {
        const result = await leadService.submit(c.req.valid("json"), {
          ip: clientIp(c),
        });
        if (!result.ok) {
          return c.json({ error: "email_failed" as const }, 502);
        }
        return c.json({ status: "accepted" as const }, 202);
      },
    )
    .post("/confirm", validate("query", confirmQuerySchema), async (c) => {
      const result = await leadService.confirm(c.req.valid("query").token);
      if (result.ok) {
        return c.json(
          { status: "confirmed" as const, locale: result.locale },
          200,
        );
      }
      return result.error === "expired"
        ? c.json({ error: "expired" as const, locale: result.locale }, 410)
        : c.json({ error: "invalid" as const, locale: result.locale }, 404);
    })
    .get("/confirm", validate("query", confirmQuerySchema), async (c) => {
      const { token } = c.req.valid("query");
      const locale =
        (await leadService.confirmTokenLocale(token)) ?? defaultLocale;
      return c.redirect(confirmUrl(links, locale, token), 303);
    });
}
