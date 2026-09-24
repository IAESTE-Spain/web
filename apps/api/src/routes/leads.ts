import { Hono } from "hono";

import { leadFormSchema } from "@iaeste/validators/lead";

import { validate } from "../lib/validate";

/**
 * Lead capture. The request is validated against the shared schema; storing
 * the lead and sending the opt-in email are not implemented yet.
 */
export const leadRoutes = new Hono().post(
  "/",
  validate("json", leadFormSchema),
  (c) => c.json({ error: "not_implemented" as const }, 501),
);
