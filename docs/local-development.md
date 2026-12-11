# Local development

How to run the whole stack on one machine: the site reading from the CMS, the API sending (logged) emails, and the CMS admin views talking to the API. For what each app does, see the [README](../README.md) and [AGENTS.md](../AGENTS.md).

## First run

You need Node.js 22, pnpm 11 and Docker.

```sh
pnpm install
cp .env.example .env
pnpm db:up                                     # Postgres with iaeste_app and iaeste_cms
pnpm --filter @iaeste/api db:migrate </dev/null  # API schema
pnpm --filter @iaeste/cms migrate </dev/null     # CMS schema and content
pnpm --filter @iaeste/cms seed                 # admin user and development examples
pnpm dev                                       # web :3000, cms :3001, api :3002
```

If port 5432 is taken, set `POSTGRES_PORT` in `.env` and change the port in `DATABASE_URL` and `CMS_DATABASE_URL` to match.

Both databases change only through migrations, development included. After pulling, run the two migrate commands again before `pnpm dev`. The `</dev/null` stops Payload from waiting on a prompt if the database was ever pushed to in development mode; if it asks, start from a fresh database.

The migrations write the site's content (`docs/knowledge/site/where-copy-lives.md`). The seed creates the administrator from `CMS_SEED_ADMIN_EMAIL` and a few development examples. It only adds what is missing, so running it again is safe.

## Where things are

| URL                                    | What                                                          |
| -------------------------------------- | ------------------------------------------------------------- |
| http://site.localhost:3000             | The site (`WEB_PUBLIC_URL`). http://localhost:3000 works too. |
| http://localhost:3001/admin            | The CMS admin. Sign in with the seeded administrator.         |
| http://localhost:3001/admin/leads      | Contactos: leads from the form, from the API.                 |
| http://localhost:3001/admin/broadcasts | Envíos: compose, test and send emails to leads.               |
| http://localhost:3002/health           | The API.                                                      |

## Content: CMS or fixtures

`CONTENT_SOURCE` picks where the site reads content. Unset, development uses `fixtures` (sample content built into the site, no CMS needed) and production uses `cms`. To work against the CMS, set `CONTENT_SOURCE=cms` in `.env`.

With `cms`, publishing in the admin calls the site's `/api/revalidate`. Unpublished and deleted content disappears on the next request. Other changes are marked stale, so the first request after an edit can still show the old version while the page regenerates; the next one shows the new one. Nothing needs a restart.

## Email

With `RESEND_API_KEY` empty the API does not send anything: each email (the opt-in, the team notification, broadcasts and tests) is printed in the API's output, with its links. To follow the lead flow, submit the form on `/estudiantes`, copy the confirmation link from the API output, open it and press the button on the page. The unsubscribe link in every broadcast works the same way.

The CMS has no passwords: people sign in with Google or with a link emailed to them from the login page. It also emails a person whose account an administrator creates, saying how to sign in. With `RESEND_API_KEY` empty its output shows only each email's recipient and subject, plus the sign-in link itself, so locally any account signs in by asking for a link and opening the one the CMS prints. «Entrar con Google» shows only with `CMS_GOOGLE_CLIENT_ID` and `CMS_GOOGLE_CLIENT_SECRET` set, from an OAuth client whose redirect URIs include `http://localhost:3001/api/users/google/callback`.

The form allows 60 submissions per address every 15 minutes. Restart the API to reset the counter.

## Draft preview

The "Vista previa" button and the side-by-side live preview open the draft on the site at `WEB_PUBLIC_URL`, in Draft Mode. The live preview panel reloads on every autosave; a page opened with the button shows the latest draft when you reload it.

Keep the site on a different host from the admin, as `.env.example` does (`site.localhost` against `localhost`). Browsers share cookies between ports of the same host, and the CMS, which is also a Next.js app, deletes the site's Draft Mode cookie on its next request. On the same host the preview shows the published page, or "this page does not exist" for a document that was never published. Any `*.localhost` name resolves to your machine in current browsers.

The site is chosen from the host. `site.localhost:3000` is the national site; a committee would be `<slug>.site.localhost:3000` (for example `lleida.site.localhost:3000`). No committee site is published yet, so those hosts send pages that exist only nationally to the national site and answer 404 or an empty `robots.txt` and sitemap for the rest. With curl, pass `--resolve lleida.site.localhost:3000:127.0.0.1` so the URL and the `Host` header match.

Under `next dev` only the button works. The side-by-side panel embeds the site from another host, and in development Next.js sets the Draft Mode cookie with `SameSite=Lax`, which the browser does not send inside that frame. To try the live panel, run the site as a production build (see below). In production the site and the CMS are on separate hosts and the cookie is `SameSite=None`, so both work.

## Running a production build

`pnpm build` does not need the CMS or a database: with `CONTENT_SOURCE=cms` no page is rendered at build time. To try the production server:

```sh
pnpm --filter @iaeste/web build
pnpm --filter @iaeste/web start
```

Pages render on their first request and are cached until the CMS revalidates them or an hour passes. `next dev` renders every request afresh, so check caching and revalidation against `next start`.

If the CMS is down, pages already in the cache keep being served. A page that has never been rendered answers with an error page (in every language) until the CMS is back. If the API is down, the lead form says it could not send the details and points to the office address.

## Several copies at once

To run a second stack next to the first (another worktree, say), give it its own ports and databases in its `.env`: `API_PORT`, the `*_URL` variables that name those ports, and `DATABASE_URL` / `CMS_DATABASE_URL` pointing at new databases. The `dev` scripts fix the web and CMS ports, so start those two with `pnpm with-env next dev --port <port>` from their app folders.
