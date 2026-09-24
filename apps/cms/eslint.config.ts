import { defineConfig } from "eslint/config";

import { baseConfig } from "@iaeste/eslint-config/base";
import { nextjsConfig } from "@iaeste/eslint-config/nextjs";
import { reactConfig } from "@iaeste/eslint-config/react";

export default defineConfig(baseConfig, reactConfig, nextjsConfig, {
  // Written by `payload generate:*` and the Payload installer; kept as
  // generated so upgrades can overwrite them.
  ignores: ["src/app/(payload)/**"],
});
