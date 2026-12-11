# AGENTS.md

Operational rules for coding agents working in this repository. `README.md` explains what the project is; this file covers how to change it without breaking it.

## Layout

| Path                    | What it is                                                                                              |
| ----------------------- | ------------------------------------------------------------------------------------------------------- |
| `apps/web`              | Public site. Next.js 16, next-intl (`es` default, `en`, `ca`), Tailwind v4. See `apps/web/AGENTS.md`.   |
| `apps/cms`              | Payload 3 on Next.js 16. Own database `iaeste_cms`. See `apps/cms/AGENTS.md`.                           |
| `apps/api`              | Hono on Node. Own database `iaeste_app`. The only code that touches it.                                 |
| `packages/api-client`   | `createApiClient(baseUrl)`: typed Hono RPC client for `apps/api`.                                       |
| `packages/content-seed` | The site's content in every language: content migrations take it to the CMS, the web fixtures serve it. |
| `packages/db`           | Drizzle schema, client and migrations for the API database.                                             |
| `packages/email`        | React Email templates and the Resend sender. `apps/api` sends with it; `apps/cms` only renders.         |
| `packages/env`          | t3-env schemas, one per app. The only place that reads `process.env`.                                   |
| `packages/ui`           | shadcn/ui components and `theme.css` (design tokens).                                                   |
| `packages/validators`   | Zod v4 schemas shared by web and API, plus the locale list.                                             |
| `tooling/eslint`        | Flat ESLint config: `base`, `react`, `nextjs`.                                                          |
| `tooling/prettier`      | Prettier config with import sorting and Tailwind class sorting.                                         |
| `tooling/typescript`    | `base.json`, `internal-package.json`, `nextjs.json`, `react-library.json`.                              |

Workspace packages are consumed as TypeScript source. They have no build step; the apps compile them.

## Commands

Run from the repository root. Everything goes through Turborepo.

```sh
pnpm lint          # ESLint; errors fail, warnings do not
pnpm typecheck     # tsc --noEmit everywhere
pnpm test          # node:test via tsx
pnpm build         # needs a .env (cp .env.example .env); no database needed
pnpm format        # prettier --write
```

Scope to one workspace while iterating: `pnpm --filter @iaeste/validators test`, or `pnpm turbo run lint --filter @iaeste/web`.

## Where things live

| Need                                      | Import from                                                       |
| ----------------------------------------- | ----------------------------------------------------------------- |
| Configuration for an app                  | `@iaeste/env/web`, `@iaeste/env/cms`, `@iaeste/env/api`           |
| Lead form shape and rules                 | `@iaeste/validators/lead` (`createLeadFormSchema`)                |
| Supported locales                         | `@iaeste/validators/locale`                                       |
| The site's own first path segments        | `@iaeste/validators/routes` (`reservedPageSlugs`)                 |
| Calling the API                           | `@iaeste/api-client` (`createApiClient`)                          |
| UI primitives                             | `@iaeste/ui/components/<name>`, `cn` from `@iaeste/ui/lib/utils`  |
| API database schema/client                | `@iaeste/db/schema`, `@iaeste/db/client` (apps/api only)          |
| Admin and email-link API                  | `docs/api.md`                                                     |
| SEO surface and its checks                | `docs/seo.md`                                                     |
| Analytics events and the Umami setup      | `docs/analytics.md`                                               |
| Editor guides (PDF) and their screenshots | `docs/guias` (see its README)                                     |
| Agent (MCP) and script access to the CMS  | `docs/cms-agent.md`                                               |
| Starting content (seed and fixtures)      | `@iaeste/content-seed`, `docs/knowledge/site/where-copy-lives.md` |

## Rules

**Configuration goes through `@iaeste/env`.** Reading `process.env` anywhere else is a lint error. To add a variable: add it to the schema in `packages/env/src`, document it in `.env.example`, and add it to `globalEnv` in `turbo.json`. Turborepo runs in strict env mode, so a variable missing from `globalEnv` is invisible to tasks.

**Validation lives in `@iaeste/validators`.** Define a schema once and import it on both sides. The API re-validates every request; the client-side check is a convenience, not the boundary. Localised messages come from passing a translator to the schema factory. Never fork a schema to change its messages.

**Only `apps/api` touches the API database.** Importing `@iaeste/db` from anywhere except `apps/api` and `packages/db` is a lint error. The web app and the CMS go through `@iaeste/api-client`. The CMS uses its own database through Payload and never reads `iaeste_app`. The one exception is `docs/guias/scripts/preparar.ts`, which runs only against local `*_guias` copies: it confirms its test contacts and deletes its test broadcast with SQL, because the API has no endpoint for either, and writes a sign-in token into the CMS users table (`docs/guias/scripts/marcar.ts`) to sign in, which also proves the CMS it talks to uses that database.

**Generated files are never edited by hand.** Regenerate them instead:

- `apps/cms/src/payload-types.ts`: `pnpm --filter @iaeste/cms generate:types`
- `apps/cms/src/app/(payload)/admin/importMap.js`: `pnpm --filter @iaeste/cms generate:importmap`
- `apps/cms/src/migrations/*`: `pnpm --filter @iaeste/cms migrate:create`
- `packages/db/drizzle/*`: `pnpm --filter @iaeste/db db:generate`
- `apps/cms/src/migrations/*_content_*.ts` and `apps/cms/src/migrations/content/*`: `pnpm --filter @iaeste/cms content:create <name>`

CI fails when the committed Payload types or import map are stale.

**Copy ships as content migrations.** Text a visitor reads lives in the CMS, starting from `@iaeste/content-seed`, or in `apps/web/messages/*.json` when it belongs to the interface. JSX string literals are a lint error in `apps/web`. After changing content-seed, run `pnpm --filter @iaeste/cms content:create <name>` and commit what it writes: the migration takes the change to every CMS on deploy without overwriting editors. CI fails while content-seed and the content migrations disagree, and when a merged migration is edited. See `docs/knowledge/site/where-copy-lives.md`.

**Declare what you import.** Every workspace lists its own dependencies. Shared versions go in the `catalog:` in `pnpm-workspace.yaml`. All `payload` and `@payloadcms/*` packages stay on one exact version.

**Keep the editor guides in step with the admin.** `docs/guias` holds step-by-step PDFs whose screenshots are taken by Playwright. When a change alters a CMS screen or label that a guide shows, rerun that guide's screenshots and check its rebuilt PDF (`docs/guias/README.md`; the PDFs are build output and not committed), and fix the guide's text if the steps changed.

**Keep the author credit.** Every site's footer links to the person who built it, and the `WebSite` JSON-LD names them as its `creator` (`apps/web/src/lib/site-author.ts`). Both are conditions of the licence (`LICENSE-ADDITIONAL-TERMS.md`, under section 7(b) of the AGPL): removing or rewording either breaks the licence and ends the right to use the code. Do not remove or change them, `AUTHORS.md`, `NOTICE` or the licence files. `.github/CODEOWNERS` requires the author's review on all of them.

**Keep files short.** ESLint warns above 450 lines and errors above 900 (blank lines and comments excluded). Split the file rather than raising the limit or disabling the rule.

**Do not weaken the gates.** No `eslint-disable` without a comment explaining why, no `@ts-ignore`, no `any`. Do not add `--max-warnings` or relax a rule to make CI pass.

## Before you finish

Run `pnpm format && pnpm lint && pnpm typecheck && pnpm test`. All four are CI gates and are green on `main`. If the change touches `apps/cms` or `@iaeste/content-seed`, also run `pnpm --filter @iaeste/cms content:check` with `CMS_TEST_DATABASE_URL` set (`apps/cms/AGENTS.md`).
