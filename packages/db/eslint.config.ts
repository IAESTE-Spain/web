import { defineConfig } from "eslint/config";

import { allowDatabaseAccess, baseConfig } from "@iaeste/eslint-config/base";

export default defineConfig(baseConfig, allowDatabaseAccess);
