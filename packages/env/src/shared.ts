import { z } from "zod";

/**
 * Skip validation where the real values are not available and not needed:
 * linting, route type generation (which loads `next.config.ts`), and Docker
 * image builds (which set `SKIP_ENV_VALIDATION=1` and get the real values at
 * runtime).
 */
export const skipValidation =
  ["1", "true"].includes(process.env.SKIP_ENV_VALIDATION ?? "") ||
  ["lint", "typegen"].includes(process.env.npm_lifecycle_event ?? "");

export const nodeEnv = z
  .enum(["development", "test", "production"])
  .default("development");

/** A shared secret. 32 characters is the floor, e.g. `openssl rand -hex 32`. */
export const secret = z.string().min(32);

/** A comma-separated list of origins, e.g. `https://iaeste.es,https://cms.iaeste.es`. */
export const originList = z
  .string()
  .transform((value) =>
    value
      .split(",")
      .map((origin) => origin.trim())
      .filter(Boolean),
  )
  .pipe(z.array(z.url()).min(1));

/** A sender such as `IAESTE Spain <hola@iaeste.es>` or a bare address. */
export const sender = z.string().min(3);
