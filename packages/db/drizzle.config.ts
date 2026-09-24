import type { Config } from "drizzle-kit";

import { env } from "@iaeste/env/db";

export default {
  schema: "./src/schema.ts",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: { url: env.DATABASE_URL },
  strict: true,
  verbose: true,
} satisfies Config;
