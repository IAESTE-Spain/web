/** @typedef {import("prettier").Config} PrettierConfig */
/** @typedef {import("prettier-plugin-tailwindcss").PluginOptions} TailwindConfig */
/** @typedef {import("@ianvs/prettier-plugin-sort-imports").PluginConfig} SortImportsConfig */

import { fileURLToPath } from "node:url";

/**
 * Prettier resolves plugin names from the directory it runs in, not from this
 * package, so plugins are passed as absolute paths.
 *
 * @param {string} name
 */
const plugin = (name) => fileURLToPath(import.meta.resolve(name));

/** @type { PrettierConfig | SortImportsConfig | TailwindConfig } */
const config = {
  plugins: [
    plugin("@ianvs/prettier-plugin-sort-imports"),
    // Must come last: it wraps the other printers.
    plugin("prettier-plugin-tailwindcss"),
  ],
  tailwindFunctions: ["cn", "cva"],
  importOrder: [
    "<TYPES>",
    "^(react/(.*)$)|^(react$)",
    "^(next/(.*)$)|^(next$)",
    "<THIRD_PARTY_MODULES>",
    "",
    "<TYPES>^@iaeste",
    "^@iaeste/(.*)$",
    "",
    "<TYPES>^[.|..|~|@/]",
    "^~/",
    "^@/",
    "^[../]",
    "^[./]",
  ],
  importOrderParserPlugins: ["typescript", "jsx", "decorators-legacy"],
  importOrderTypeScriptVersion: "5.9.0",
};

export default config;
