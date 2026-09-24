import { defineConfig } from "eslint/config";

import { baseConfig } from "@iaeste/eslint-config/base";
import { reactConfig } from "@iaeste/eslint-config/react";

export default defineConfig(baseConfig, reactConfig);
