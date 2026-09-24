import type { ValidationTargets } from "hono";
import type { ZodType } from "zod";
import { zValidator } from "@hono/zod-validator";

/**
 * `zValidator` with the API's error shape. Every route validates through this
 * so clients can rely on one 400 body:
 *
 *   { "error": "invalid_request", "issues": [{ "path": [...], "message": "..." }] }
 */
export function validate<
  Target extends keyof ValidationTargets,
  Schema extends ZodType,
>(target: Target, schema: Schema) {
  return zValidator(target, schema, (result, c) => {
    if (!result.success) {
      return c.json(
        {
          error: "invalid_request" as const,
          issues: result.error.issues.map((issue) => ({
            path: issue.path.map(String),
            message: issue.message,
          })),
        },
        400,
      );
    }
  });
}
