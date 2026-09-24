import { createEnv } from "@t3-oss/env-core";
import { z } from "zod";

/**
 * Configuration for test suites. Everything is optional: tests that need a
 * database skip themselves when `TEST_DATABASE_URL` is not set.
 */
export const env = createEnv({
  server: {
    /**
     * A throwaway database for integration tests. Its schema is dropped and
     * recreated on every run, so never point it at real data.
     */
    TEST_DATABASE_URL: z.url().optional(),
  },
  runtimeEnv: process.env,
  emptyStringAsUndefined: true,
});
