import { defineConfig } from "eslint/config";

import { baseConfig } from "@iaeste/eslint-config/base";
import { nextjsConfig } from "@iaeste/eslint-config/nextjs";
import { reactConfig } from "@iaeste/eslint-config/react";

export default defineConfig(
  baseConfig,
  reactConfig,
  nextjsConfig,
  {
    // Text a visitor reads comes from the CMS, so editors can change it, or
    // from messages/*.json, so it is translated. Only punctuation between
    // values and the brand guide's type specimens are written in place.
    files: ["src/**/*.tsx"],
    rules: {
      "react/jsx-no-literals": [
        "error",
        {
          noStrings: true,
          ignoreProps: true,
          allowedStrings: ["“", "”", ":", "(", ")", "·", ".", "Aa", "I"],
        },
      ],
    },
  },
  {
    // Next.js renders this page without the app around it when a request
    // fails, so next-intl is not available; its three languages are written
    // in place on purpose.
    files: ["src/pages/500.tsx"],
    rules: { "react/jsx-no-literals": "off" },
  },
);
