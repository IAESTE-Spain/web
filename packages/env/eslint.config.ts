import { defineConfig } from "eslint/config";

import { baseConfig } from "@iaeste/eslint-config/base";

export default defineConfig(baseConfig, {
  // This package is the one place allowed to read process.env.
  rules: { "no-restricted-syntax": "off" },
});
