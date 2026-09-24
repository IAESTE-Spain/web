import { createEnv } from "@t3-oss/env-core";
import { z } from "zod";

import { skipValidation } from "./shared";

/** Connection to the API database (`iaeste_app`). Used by drizzle-kit. */
export const env = createEnv({
  server: {
    DATABASE_URL: z.url(),
  },
  runtimeEnv: process.env,
  emptyStringAsUndefined: true,
  skipValidation,
});
