# IAESTE Spain

Source for [iaeste.es](https://iaeste.es), the website of IAESTE Spain. IAESTE places students of science, engineering and applied arts in paid internships abroad.

The site is a public Next.js front end, a Payload CMS that the marketing team uses to edit content, and a small Hono API that collects and manages leads from the sign-up form.

## Layout

| Path                    | What it is                                                                             |
| ----------------------- | -------------------------------------------------------------------------------------- |
| `apps/web`              | Public site. Next.js 16 App Router, next-intl (`es` default, `en`, `ca`), Tailwind v4. |
| `apps/cms`              | Payload 3 on Next.js 16. Content, media and the admin for leads.                       |
| `apps/api`              | Hono on Node. Leads, double opt-in, unsubscribe and email broadcasts.                  |
| `packages/api-client`   | Typed Hono RPC client for `apps/api`.                                                  |
| `packages/content-seed` | The site's starting content, used by the CMS seed and the development fixtures.        |
| `packages/db`           | Drizzle schema and migrations for the API database.                                    |
| `packages/env`          | Validated environment variables for every app.                                         |
| `packages/ui`           | shadcn/ui components and the design tokens.                                            |
| `packages/validators`   | Zod schemas shared by the site and the API.                                            |
| `tooling/*`             | Shared ESLint, Prettier and TypeScript configuration.                                  |

The API and the CMS each own a Postgres database (`iaeste_app` and `iaeste_cms`). Neither reads the other's.

## Getting started

You need Node.js 22 (see `.nvmrc`), pnpm 11 and Docker.

```sh
pnpm install
cp .env.example .env
pnpm db:up                                       # Postgres on localhost:5432 with both databases
pnpm --filter @iaeste/api db:migrate </dev/null  # API schema
pnpm --filter @iaeste/cms migrate </dev/null     # CMS schema and content
pnpm --filter @iaeste/cms seed                   # CMS administrator and development examples
pnpm dev                                         # web :3000, cms :3001, api :3002
```

If port 5432 is taken, set `POSTGRES_PORT` in `.env` and change the port in `DATABASE_URL` and `CMS_DATABASE_URL` to match.

Sign in at http://localhost:3001/admin with the `CMS_SEED_ADMIN_EMAIL` account: ask for a link, and the CMS prints it in its output. Both databases change only through migrations, so run the two migrate commands again after pulling. [docs/local-development.md](docs/local-development.md) covers the full stack: reading from the CMS, the logged emails, draft preview and production builds.

## Commands

Run these from the repository root. They go through Turborepo, so only what changed is rebuilt.

| Command             | What it does                                    |
| ------------------- | ----------------------------------------------- |
| `pnpm dev`          | Start every app in watch mode.                  |
| `pnpm build`        | Build every app.                                |
| `pnpm lint`         | ESLint. Errors fail, warnings do not.           |
| `pnpm lint:fix`     | ESLint with autofix.                            |
| `pnpm typecheck`    | `tsc --noEmit` in every workspace.              |
| `pnpm test`         | Unit tests (`node:test` through `tsx`).         |
| `pnpm format`       | Format with Prettier.                           |
| `pnpm format:check` | Check formatting without writing.               |
| `pnpm clean`        | Delete build output, caches and `node_modules`. |
| `pnpm db:up`        | Start the local Postgres container.             |
| `pnpm db:down`      | Stop it.                                        |

To work on one workspace, filter: `pnpm --filter @iaeste/web dev`.

To check the SEO surface of a running site (titles, `hreflang`, social cards, sitemap, markdown, redirects), run `pnpm --filter @iaeste/web check:seo <base-url>`. See [docs/seo.md](docs/seo.md).

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Coding agents should also read [AGENTS.md](AGENTS.md).

## Documentation

- [docs/local-development.md](docs/local-development.md): running the site, the CMS and the API together on one machine.
- [docs/api.md](docs/api.md): the `apps/api` contract used by the web app and the CMS.
- [docs/deployment.md](docs/deployment.md): images, Coolify resources, DNS and the deploy pipeline.
- [docs/guia-marketing.md](docs/guia-marketing.md): guide to the CMS panel for the marketing team (Spanish).
- [docs/launch-checklist.md](docs/launch-checklist.md): what IAESTE Spain must provide and the go-live steps.
- [docs/knowledge/](docs/knowledge/README.md): what we know about IAESTE and IAESTE Spain, the exchange rules, and the decisions behind the site's copy.

## License

Copyright (C) 2026 Joel Taylor Pedrós and the contributors listed in [AUTHORS.md](AUTHORS.md).

Free software under the [GNU Affero General Public License, version 3 only](LICENSE), with [additional terms](LICENSE-ADDITIONAL-TERMS.md) that require every copy and every site built from it to keep the author credit. IAESTE's names and logos, the photos and texts quoted from others are not covered: see [NOTICE](NOTICE).
