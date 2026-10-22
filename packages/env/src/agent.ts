import { createEnv } from "@t3-oss/env-core";
import { z } from "zod";

import { skipValidation } from "./shared";

/**
 * A CMS reached over HTTP as the user that owns an API key. Used by the
 * scripts in `apps/cms/scripts`, which can target any CMS, production
 * included.
 */
export const env = createEnv({
  server: {
    CMS_URL: z.url().default("http://localhost:3001"),
    CMS_API_KEY: z.string().min(1),
  },
  runtimeEnv: process.env,
  emptyStringAsUndefined: true,
  skipValidation,
});
