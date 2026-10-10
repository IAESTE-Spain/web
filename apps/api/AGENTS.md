# apps/api

Hono on Node. It owns the `iaeste_app` database and sends every lead and broadcast email. Read the root `AGENTS.md` first. The HTTP contract, including the admin endpoints the CMS calls, is in `docs/api.md`.

## Layout

| Path                | What it holds                                                                                     |
| ------------------- | ------------------------------------------------------------------------------------------------- |
| `src/app.ts`        | `createApp(options)`. Takes storage, the email sender and config as arguments. Exports `AppType`. |
| `src/server.ts`     | Wires the real database, Resend (or the console sender) and `@iaeste/env/api`, then listens.      |
| `src/migrate.ts`    | Applies `packages/db/drizzle` under a Postgres advisory lock, then exits.                         |
| `src/routes/`       | Thin HTTP layer. Validates with `@iaeste/validators` and maps service results to status codes.    |
| `src/services/`     | Lead opt-in and broadcast sending. They return typed results and throw only on bugs or a lost DB. |
| `src/repositories/` | `types.ts` defines the storage interfaces. `drizzle-*.ts` implements them.                        |
| `src/test-support/` | In-memory repositories and `createTestApp()` for route tests.                                     |

## Rules

- Routes are chained (`new Hono().get(...).post(...)`) so their types reach `@iaeste/api-client`. A route written as a separate statement disappears from the client's types.
- Every request body, query and param goes through `validate()` from `src/lib/validate.ts` with a schema from `@iaeste/validators`. Response shapes live there too.
- A failure the caller can act on is a typed result (`{ ok: false, error: "..." }`) and gets its own status code. Nothing is caught and dropped. The one exception is the team notification after a lead submits, which is logged and does not fail the request.
- A change to a repository goes in both `drizzle-*.ts` and `test-support/memory-repositories.ts`. `src/repositories/contract.test.ts` runs the same cases against both, and CI runs it against Postgres.

## Running it

```sh
pnpm --filter @iaeste/api db:migrate   # apply migrations to DATABASE_URL
pnpm --filter @iaeste/api dev          # watch mode on API_PORT
```

Without `RESEND_API_KEY`, emails are printed to the terminal with their plain-text part, so you can follow the opt-in link by hand. Production refuses to start without the key.

A lead's committee comes from the CMS on `CMS_INTERNAL_URL` (`src/lib/committee-directory.ts`). Without a running CMS the API still takes leads: it logs the error and routes with the last committee list it read, or sends every notification to `LEADS_NOTIFY_TO` if it has none.

`pnpm start` runs `dist/migrate.js` and then `dist/server.js`. The migrator reads its SQL from `packages/db/drizzle`, three directories above `dist/`, so a container image needs that folder at the same relative path. Two containers starting together are safe: the second waits on the lock and finds nothing to apply.

## Tests

`pnpm --filter @iaeste/api test` needs no database. Set `TEST_DATABASE_URL` to a throwaway database (the compose Postgres creates `iaeste_app_test`) to run the repository contract tests against Postgres as well. They drop and recreate its schema on every run.

## Email templates under tsx

`@iaeste/email` templates start with `@jsxRuntime automatic` and `@jsxImportSource react` pragmas. `tsx` applies only this app's `tsconfig.json`, and only to files inside it, so without the pragmas the templates compile to `React.createElement` and fail at runtime with "React is not defined". Keep the pragmas on new templates.
