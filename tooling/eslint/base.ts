import * as path from "node:path";
import type { Rule } from "eslint";
import { includeIgnoreFile } from "@eslint/config-helpers";
import eslint from "@eslint/js";
import importPlugin from "eslint-plugin-import";
import turboPlugin from "eslint-plugin-turbo";
import { defineConfig } from "eslint/config";
import { builtinRules } from "eslint/use-at-your-own-risk";
import tseslint from "typescript-eslint";

/**
 * Files that tools write for us. They are never hand-edited, so they are
 * never linted either. Patterns start with `**` because ESLint resolves them
 * against each workspace's own directory.
 */
const generatedFiles = [
  "**/payload-types.ts",
  "**/importMap.js",
  "**/migrations/**",
  "**/drizzle/**",
  "**/.next/**",
  "**/dist/**",
  "**/next-env.d.ts",
];

// `builtinRules` is marked deprecated but is still the only public handle on a
// core rule's implementation, which the soft limit below needs.
// eslint-disable-next-line @typescript-eslint/no-deprecated
const maxLinesRule = builtinRules.get("max-lines");
if (!maxLinesRule) {
  throw new Error("ESLint no longer ships the core `max-lines` rule.");
}

/**
 * The core `max-lines` rule registered a second time under a different name,
 * so one file-length limit can warn while a higher one errors. ESLint keys
 * severity by rule name, which is why a plain second entry is not enough.
 */
const localPlugin = {
  meta: { name: "local" },
  rules: { "max-lines-soft": maxLinesRule satisfies Rule.RuleModule },
};

const maxLinesOptions = { skipBlankLines: true, skipComments: true };

/**
 * Configuration comes from `@iaeste/env`, which validates it once at startup.
 * `packages/env` switches this off; nothing else should.
 */
export const restrictEnvAccess = defineConfig({
  files: ["**/*.js", "**/*.mjs", "**/*.ts", "**/*.tsx"],
  rules: {
    "no-restricted-syntax": [
      "error",
      {
        selector:
          "MemberExpression[object.name='process'][property.name='env']",
        message:
          "Read configuration from @iaeste/env instead of process.env, and add the variable to the schema there.",
      },
      {
        selector:
          "ImportDeclaration[source.value=/^(node:)?process$/] > ImportSpecifier[imported.name='env']",
        message:
          "Read configuration from @iaeste/env instead of process.env, and add the variable to the schema there.",
      },
    ],
  },
});

/**
 * `@iaeste/db` opens a Postgres pool and is reserved for `apps/api`. Other
 * workspaces go through the API. `apps/api` and `packages/db` spread
 * `allowDatabaseAccess` to lift this.
 */
export const restrictDatabaseAccess = defineConfig({
  files: ["**/*.js", "**/*.mjs", "**/*.ts", "**/*.tsx"],
  rules: {
    "no-restricted-imports": [
      "error",
      {
        patterns: [
          {
            group: ["@iaeste/db", "@iaeste/db/*"],
            message:
              "@iaeste/db is only for apps/api. Add or extend an API route and call it through @iaeste/api-client.",
          },
        ],
      },
    ],
  },
});

export const allowDatabaseAccess = defineConfig({
  files: ["**/*.js", "**/*.mjs", "**/*.ts", "**/*.tsx"],
  rules: { "no-restricted-imports": "off" },
});

export const baseConfig = defineConfig(
  // `.gitignore` covers build output and caches; the list above covers files
  // that are committed but generated.
  includeIgnoreFile(path.join(import.meta.dirname, "../../.gitignore")),
  { ignores: generatedFiles },
  {
    files: ["**/*.js", "**/*.mjs", "**/*.ts", "**/*.tsx"],
    plugins: {
      import: importPlugin,
      turbo: turboPlugin,
      local: localPlugin,
    },
    extends: [
      eslint.configs.recommended,
      tseslint.configs.strictTypeChecked,
      tseslint.configs.stylisticTypeChecked,
    ],
    rules: {
      "turbo/no-undeclared-env-vars": "error",

      "max-lines": ["error", { max: 900, ...maxLinesOptions }],
      "local/max-lines-soft": ["warn", { max: 450, ...maxLinesOptions }],

      "@typescript-eslint/no-unused-vars": [
        "error",
        { argsIgnorePattern: "^_", varsIgnorePattern: "^_" },
      ],
      "@typescript-eslint/consistent-type-imports": [
        "error",
        { prefer: "type-imports", fixStyle: "separate-type-imports" },
      ],
      "@typescript-eslint/no-floating-promises": [
        "error",
        {
          // `describe` and `it` return promises the runner already tracks.
          allowForKnownSafeCalls: [
            {
              from: "package",
              package: "node:test",
              name: ["describe", "it", "suite", "test"],
            },
          ],
        },
      ],
      "@typescript-eslint/no-misused-promises": [
        "error",
        { checksVoidReturn: { attributes: false } },
      ],
      "@typescript-eslint/no-unnecessary-condition": [
        "error",
        { allowConstantLoopConditions: true },
      ],
      "@typescript-eslint/restrict-template-expressions": [
        "error",
        { allowNumber: true },
      ],
      "@typescript-eslint/no-non-null-assertion": "error",
      "import/consistent-type-specifier-style": ["error", "prefer-top-level"],
      "import/no-duplicates": ["error", { "prefer-inline": false }],
      "import/no-self-import": "error",
    },
  },
  {
    linterOptions: { reportUnusedDisableDirectives: true },
    languageOptions: {
      parserOptions: { projectService: true },
    },
  },
  restrictEnvAccess,
  restrictDatabaseAccess,
);
