# Deployment

Three applications have production images, built from the repository root
and pushed to GHCR by `.github/workflows/deploy.yml` on every push to `main`
that affects them. They run on a self-hosted Coolify instance behind a
reverse proxy that terminates TLS with Let's Encrypt certificates.

| Image                  | Dockerfile          | Port | Health path   | Host           |
| ----------------------- | -------------------- | ---- | ------------- | -------------- |
| `ghcr.io/jtayped/iaeste-spain-web` | `apps/web/Dockerfile` | 3000 | `/`         | `iaeste.es`, `www.` |
| `ghcr.io/jtayped/iaeste-spain-cms` | `apps/cms/Dockerfile` | 3001 | `/api/health` | `cms.iaeste.es` |
| `ghcr.io/jtayped/iaeste-spain-api` | `apps/api/Dockerfile` | 3002 | `/health`     | `api.iaeste.es` |

Ports match the schemas in `packages/env`: `API_PORT` defaults to `3002`,
and `apps/web`/`apps/cms` bind the same ports their `pnpm dev` scripts use
(3000 and 3001).

A deploy is a rolling update. Coolify starts the new container beside the
old one, runs its health check, and removes the old container only once the
new one passes, so a container that never turns healthy never takes traffic
and the previous release keeps serving. The check is a command,
`node /app/healthcheck.mjs http://127.0.0.1:<port><health path>`, every 5s
with 10 retries after a 10s start period (15s on the API and CMS, which
migrate as they start). The `node:22-slim` images carry no `curl` or `wget`
for Coolify's default HTTP check, and its command check refuses quotes and
parentheses, which is why `docker/healthcheck.mjs` exists. Every
Dockerfile's `HEALTHCHECK` runs the same script.

Each resource's labels also route its HTTPS routers through
`deploy-retry@file` and its services through `fast-dial@file`, both defined
in `rolling-deploys.yaml` in the proxy's dynamic configuration on the host.
They cover the fraction of a second after the old container is removed in
which Traefik still sends it requests:

```
traefik.http.routers.https-<n>-<resource uuid>.middlewares=gzip,deploy-retry@file
traefik.http.services.https-<n>-<resource uuid>.loadbalancer.serverstransport=fast-dial@file
```

One pair per domain, `<n>` counting from 0 in the order the domains are
listed. Coolify regenerates the labels when a resource's domains change,
which drops these lines, so put them back after any domain change. A deploy
that changes the labels answers 503 for a few seconds anyway, while old and
new containers define the same router differently; deploys that leave them
alone do not.

## Image layout

Build every image from the repository root. pnpm workspaces need the root
lockfile, and each application imports TypeScript source from workspace
packages.

```sh
docker build -f apps/web/Dockerfile -t iaeste-spain-web .
docker build -f apps/cms/Dockerfile -t iaeste-spain-cms .
docker build -f apps/api/Dockerfile -t iaeste-spain-api .
```

Each Dockerfile starts with `turbo prune <workspace> --docker`, which trims
the workspace down to exactly what that app needs — `apps/web` pulls in
`apps/api` too, because `@iaeste/api-client` re-exports Hono's RPC types
from it, even though nothing calls the API at build time. The pruned
package manifests and lockfile form a cacheable `pnpm install` layer, with
the content-addressable store on a BuildKit cache mount so an unchanged
lockfile reinstalls from local cache instead of the registry. The root
`.dockerignore` excludes Git data, dependency directories, build output,
local environment files and editor files from the build context; it keeps
one exception, `.env.example`, which carries only non-secret placeholders
and lets every build produce a schema-valid `@iaeste/env` configuration
without any real value touching an image layer.

`apps/web` uses Next's `output: "standalone"` and runs the traced server
from `.next/standalone`. It runs as uid 1001 and binds `0.0.0.0`.

`apps/cms` deliberately does **not** use standalone output (see the comment
on `apps/cms/next.config.ts`). Next's file tracer only follows imports it
can see statically, and `payload`'s CLI entry (`payload/bin.js`, used by
`payload migrate`) and large parts of `payload/dist` are reached only
through dynamic requires the tracer does not walk. A standalone runtime
built from this image cannot run the migration the entrypoint depends on.
This was verified directly against this image: the standalone tree traces
`payload/dist` down to 24 files (from 2,814 in the full install) and drops
`node_modules/.bin/payload` entirely, so `payload migrate` fails with "not
found" before it can even start; the same command against the full pruned
production `node_modules` applies cleanly. The CMS image ships that full
production install instead and runs `next start`, at the cost of a
noticeably larger image than `apps/web`'s (roughly 1.7 GB against 400 MB).
Most of that gap is Payload's own production dependency tree — `next`
itself, its native compiler binary, `monaco-editor` (the admin's code-field
editor), and `drizzle-kit` (a genuine, if surprising, runtime dependency of
`@payloadcms/db-postgres`) — none of which a traced build could drop
without losing `payload migrate`. What the build *does* trim: `.next/cache`
(Next's incremental build cache, ~200 MB, never read by `next start`),
server source maps (~50 MB, no error tracker consumes them here), and the
node_modules left behind by `apps/cms`'s own devDependency on
`@iaeste/eslint-config` (~50 MB of eslint plugins and turbo's native
binary, orphaned once `pnpm prune --prod` drops the dependency edge but
never swept from the pnpm store). It also runs as uid 1001, dropped from an
initial root step (via `gosu`) that only exists to fix the mounted media
volume's ownership on boot.

`apps/api` compiles `server.ts` with `tsup`; its workspace imports are
bundled in, and third-party production dependencies remain in a pruned
`node_modules` produced by `pnpm prune --prod` — source files and
devDependencies never enter the runtime image. Its entrypoint
(`apps/api/docker-entrypoint.sh`) runs `node apps/api/dist/migrate.js`
unconditionally before starting Hono; `dist/migrate.js` resolves its
migrations folder relative to itself (`../../../packages/db/drizzle`, see
`apps/api/src/migrate.ts`), which is why the runner image copies
`packages/db/drizzle` to that same relative path. A migration or connection
failure exits the container before it can become healthy.
`SIGTERM`/`SIGINT` stop new HTTP connections and close the shared
PostgreSQL pool, with a ten-second forced-exit limit.

## Configuration boundary

Never pass real secrets as Docker build arguments — Docker records them in
the image's build history in plain text. Every Dockerfile builds with the
same non-secret `.env.example` placeholders CI already uses
(`.github/workflows/ci.yml`), so `@iaeste/env`'s schemas validate cleanly
without any real configuration touching a layer.

### apps/web

One value is fixed when the image is built, so changing it means building
a new image: `next.config.ts` turns `CMS_PUBLIC_URL` into the image
optimiser's allowed remote pattern for CMS uploads (with the placeholder,
every CMS image on the site fails to load). Pass the real public CMS origin
as the build argument and set the same origin at runtime.

Set the rest on the Coolify resource:

- `WEB_PUBLIC_URL` — canonical public origin, e.g. `https://iaeste.es`
- `CMS_INTERNAL_URL` — internal address of `apps/cms`, e.g. `http://iaeste-cms:3001`
- `API_INTERNAL_URL` — internal address of `apps/api`, e.g. `http://iaeste-api:3002`, where the lead form posts
- `CMS_PUBLIC_URL` — `https://cms.iaeste.es`, for `next/image` media URLs
- `WEB_REVALIDATE_SECRET`, `CMS_PREVIEW_SECRET` — shared with `apps/cms`
- `WEB_NOINDEX` — `true` on a provisional or staging deployment: robots.txt
  disallows everything and every page is sent with `X-Robots-Tag: noindex`
- `UMAMI_URL`, `UMAMI_WEBSITE_ID` — Umami instance origin and website id;
  without both the site sends no analytics (`docs/analytics.md`)

### apps/cms

`apps/cms` is a Payload CMS with its **own** PostgreSQL database
(`iaeste_cms`) and its **own** media volume — never the API's
`DATABASE_URL`, and the API never reads `iaeste_cms`. Set the real values
on the Coolify resource:

- `CMS_DATABASE_URL` — the isolated `iaeste_cms` database
- `CMS_PAYLOAD_SECRET` — ≥ 32 random bytes (`openssl rand -hex 32`)
- `CMS_PUBLIC_URL` — `https://cms.iaeste.es`
- `CMS_MEDIA_DIR` — `/data/media`, the persistent volume mount
- `CMS_PREVIEW_SECRET` — shared with `apps/web`, for signed draft-preview links
- `CMS_EMAIL_FROM`, `RESEND_API_KEY` — the invitation a new account gets and the sign-in links the login page sends. Both are required in production: without the key the CMS, and its `payload migrate` step, refuse to start. In development an empty key makes Payload log each email's recipient and subject instead of sending it.
- `CMS_GOOGLE_CLIENT_ID`, `CMS_GOOGLE_CLIENT_SECRET` — a Google OAuth web client for «Entrar con Google», with `https://cms.iaeste.es/api/users/google/callback` as an authorised redirect URI. Optional: without them the login page and the invitation email leave Google out, and people sign in with an emailed link
- `WEB_PUBLIC_URL`, `WEB_INTERNAL_URL`, `WEB_REVALIDATE_SECRET` — the public site's origin and its protected revalidation endpoint
- `API_INTERNAL_URL`, `API_ADMIN_TOKEN` — the API's internal address and admin bearer token, for the CMS's admin views

Mount the media volume at `/data/media` through Coolify persistent storage
and verify uid 1001 can create, read and delete files before inviting
editors. A database backup without its matching media backup is
incomplete — configure daily backups of both `iaeste_cms` and
`/data/media` together, with enough retention to survive a bad migration
being noticed late, and run one restore drill (an imported article, its
cover image and an older draft version must all survive).

The entrypoint runs `payload migrate` before Next starts and only starts
Next once the command has logged `Done.`. The command can exit 0 without
output and without migrating (payloadcms/payload#17757), so a run without
that line is retried, twice at most, and then the container exits before it
can become healthy; so does a migration that fails. `/api/health` also
returns 503 while any file in `apps/cms/src/migrations` has no row in
`payload_migrations`, so a container whose code is newer than the schema
never turns healthy, however it started. This is independent of the API's
Drizzle migrator — neither touches the other's schema.

### apps/api

Set the real values on the Coolify resource:

- `DATABASE_URL` — the `iaeste_app` database
- `API_PUBLIC_URL` — public origin, used in the one-click `List-Unsubscribe` header of broadcasts
- `API_ADMIN_TOKEN` — bearer token for `/v1/admin/*`, shared only with `apps/cms`
- `WEB_PUBLIC_URL` — public site origin, for links in emails, including the confirmation and unsubscribe pages
- `RESEND_API_KEY` — **required** when `NODE_ENV=production` (which the
  image sets); `apps/api/src/server.ts` refuses to start without it, and so
  does `apps/cms`
- `EMAIL_FROM`, `LEADS_NOTIFY_TO` — sender, and the inbox for leads that have no committee with an email
- `CMS_INTERNAL_URL` — internal address of `apps/cms`, where the API reads each committee's universities and email

The image fixes `API_PORT=3002`.

## GitHub Actions and GHCR

`.github/workflows/deploy.yml` runs on every push to `main` and on manual
rollback. Pull requests run `.github/workflows/ci.yml`, which builds the
Docker image for every affected app without logging in to GHCR, pushing
images, or calling Coolify. When every job passes, ci.yml uploads an
artifact named `ci-passed-<tree sha>` for the pull request's merge commit.

A push to `main` does not run ci.yml again for a tree that already passed.
deploy.yml's first job looks that artifact up for the pushed commit's tree.
A merge of an up-to-date branch finds it, and the builds start at once. A
direct push, or a merge onto a `main` that moved after the pull request's
last run, does not, and deploy.yml calls ci.yml in full before anything is
built. A failed CI stops every build and deploy, and leaves the `deployed`
tag where it was.

### Which images get rebuilt

A production deploy diffs against the last commit that deployed
successfully — recorded as the `deployed` git tag, moved forward by the
`mark-deployed` job once every app the push affected has deployed and
passed its health check — not against the previous push. That distinction
matters whenever two pushes land close together or a run fails partway
through: diffing against the immediately preceding commit could silently
skip a change that never actually reached production.

A tag was chosen over asking the GitHub API for the previous successful
run: the workflow already checks out full history, so the tag needs no
extra permission scope beyond the `contents: write` the `mark-deployed`
job already holds, and moving it is one `git push`. The alternative — a
paginated scan of past workflow runs and their per-job conclusions,
filtered to pushes and to jobs that actually deployed something — is a
meaningfully more complex query for the same answer.

`.github/scripts/detect-affected.mjs` computes the affected set from
turbo's own dependency graph (`turbo ls --affected`, scoped with
`TURBO_SCM_BASE`), plus two checks outside that graph: a changed
`apps/<app>/Dockerfile` marks its own app directly (a Dockerfile is not a
build input to any turbo task, so turbo cannot see it), and a changed
`pnpm-lock.yaml` or `.dockerignore` marks every app (a lockfile can change
without the `package.json` that caused it — a transitive dependency
re-resolving within its existing range — which is invisible to turbo's
graph entirely). Unable to resolve a base, or an unexpected error from
either check, marks every app affected rather than silently skipping one.
`.github/workflows/ci.yml` reuses the same script for pull requests, with
an explicit `BASE_SHA` (the PR's base branch tip) in place of the
`deployed` tag.

### Building and tagging

On a push, only the affected images build, in a matrix so a slow
`apps/cms` build never blocks `apps/api` from being ready to deploy. Each
image receives two tags:

- `main`, the moving tag of the newest build;
- `sha-<full commit SHA>`, the immutable tag that deploys and rollbacks use.

`docker/metadata-action` also attaches OCI source and revision labels.
Each image has its own GitHub Actions layer cache (`type=gha`, scoped per
app). A push to `main` reads what earlier `main` builds wrote, and a pull
request's build in `ci.yml` reads that too; GitHub does not let `main` read
cache entries a pull request wrote. Build jobs have
only `contents: read` and `packages: write`; deploy jobs have only
`contents: read`, except `mark-deployed`, which needs `contents: write` to
move the tag.

### Deploying

After the affected builds finish, the workflow deploys in this order:

1. `apps/api`, if affected;
2. `apps/cms`, if affected, after `apps/api` reports a finished deployment and passes its health check (or is skipped because it was not affected);
3. `apps/web`, if affected, after `apps/cms` reports the same.

The API gate matters because its entrypoint applies the shared Drizzle
migrations; the CMS gate before web matters because the CMS entrypoint
applies its own Payload migrations and `apps/web` reads the CMS at request
time. A failed image build, migration, Coolify deployment, or health check
anywhere on that chain blocks the deployments downstream of it. An
unaffected app is skipped, not treated as a failure, so it never blocks the
apps after it.

`.github/scripts/deploy-coolify.mjs` first sets the resource's image tag in
Coolify to this commit's `sha-` tag, so Coolify always names the exact image
it runs. It then triggers the resource's authenticated Coolify deploy webhook
and polls `GET /api/v1/deployments/{uuid}`. An
accepted webhook is not treated as a successful deployment. Once Coolify
reports `finished`, the script also polls the resource's public health URL
until it responds `ok`.

## GitHub repository setup

Add these Actions secrets:

| Secret | Purpose |
| --- | --- |
| `COOLIFY_TOKEN` | Coolify API token with write and deploy permissions: each deploy updates the resource's image tag |
| `COOLIFY_API_DEPLOY_WEBHOOK` | Deploy webhook copied from the API resource |
| `COOLIFY_CMS_DEPLOY_WEBHOOK` | Deploy webhook copied from the CMS resource |
| `COOLIFY_WEB_DEPLOY_WEBHOOK` | Deploy webhook copied from the web resource |

Add these repository variables:

| Variable | Value |
| --- | --- |
| `DEPLOY_ENABLED` | `true` to build and deploy on every push to `main`; while unset, pushes deploy nothing (manual rollbacks still run) |
| `CMS_PUBLIC_URL` | public CMS origin, e.g. `https://cms.iaeste.es` |
| `COOLIFY_API_HEALTH_URL` | public API health URL, e.g. `https://api.iaeste.es/health` |
| `COOLIFY_CMS_HEALTH_URL` | public CMS health URL, e.g. `https://cms.iaeste.es/api/health` |
| `COOLIFY_WEB_HEALTH_URL` | public web health URL, e.g. `https://iaeste.es/` |

`GITHUB_TOKEN` handles the GHCR login. If GHCR keeps the packages private,
add a registry credential with `read:packages` to the Coolify server.
`mark-deployed` pushes a tag with the repository's default `GITHUB_TOKEN`,
which needs the repository's Actions setting **Read and write
permissions** enabled (Settings → Actions → General → Workflow
permissions) — the job's own `permissions: contents: write` is necessary
but not sufficient if that repository-wide setting is more restrictive.

## Coolify resources

Create one **Docker Image** resource per application. Do not choose a
source repository, Dockerfile, Nixpacks, or another source-build option.
Configure:

| Resource | Image | Port | Health path |
| --- | --- | --- | --- |
| web | `ghcr.io/jtayped/iaeste-spain-web:main` | 3000 | `/` |
| cms | `ghcr.io/jtayped/iaeste-spain-cms:main` | 3001 | `/api/health` |
| api | `ghcr.io/jtayped/iaeste-spain-api:main` | 3002 | `/health` |

Set each hostname, enable automatic TLS and HTTP-to-HTTPS redirects,
disable Coolify's own healthcheck (see the intro), and copy the
authenticated deploy webhook into the matching GitHub secret. Put database
and email credentials only on the resource that owns that database —
`apps/api` never sees `iaeste_cms`, `apps/cms` never sees `iaeste_app`.
Keep both databases on Coolify's managed network rather than exposing
PostgreSQL publicly. Give the CMS resource a `/data/media` persistent
volume and a stable `iaeste-cms` network alias, since `apps/web` reaches
it at `http://iaeste-cms:3001`; give the API resource a stable
`iaeste-api` alias the same way, for `apps/cms`'s admin views and
`apps/web`'s lead form.

### DNS

Point these records at the Coolify server (or its load balancer):

| Host | Type | Target |
| --- | --- | --- |
| `iaeste.es` | A | Coolify server |
| `www.iaeste.es` | CNAME | `iaeste.es` |
| `cms.iaeste.es` | A or CNAME | Coolify server |
| `api.iaeste.es` | A or CNAME | Coolify server |

### Committee sites

A local committee's site is served by the same web resource on
`<slug>.iaeste.es`, where `<slug>` is the committee's identifier in the CMS
(`lleida`). The proxy reads the host; nothing is deployed per committee.
To publish one:

1. In the CMS, under «Red de comités» → «Webs de comités», create the
   committee's site, write its pages and publish them. Tick «Web
   activada» once it is ready.
2. Under «Usuarios», create the committee's accounts with the role
   «Editor» and their «Comité local» set. They see and edit only that
   committee's content and site.
3. Add an A record for `<slug>.iaeste.es` pointing at the Coolify server,
   like `iaeste.es`.
4. Add `https://<slug>.iaeste.es` to the web resource's domains in Coolify
   and redeploy it, so Traefik routes the host and requests its
   certificate.
5. Check it: `pnpm --filter @iaeste/web check:seo https://<slug>.iaeste.es
   --committee`.

A committee host without an active, published site redirects to the
national committee finder. Turning «Web activada» off has the same effect.
The committee's posts, events and experiences ticked for iaeste.es are then
served from the national site; the unticked ones are not shown anywhere
until the site is back on.

### CoCon site

The same web resource serves the CoCon page on `cocon.iaeste.es`, with its
own header. It needs steps 3 and 4 above with `cocon` as the slug, and
nothing in the CMS: the page is the «CoCon» document. The national menu
links to this host, so its A record has to exist whenever the national site
is up. Every other page on the host redirects to the national site. No committee can use the identifier `cocon`.

## Rollback

Open the **Deploy** workflow in GitHub Actions and choose **Run workflow**.
Enter an existing `sha-<40 lowercase hex characters>` tag and select one
resource, or `all`. The run points each resource at that tag and deploys
it through the same path as a forward deploy, health checks included.
Coolify's own rollback endpoint is not used: it accepts only images Coolify
has already deployed or still holds locally. `all` runs the API rollback
first and waits for
migration, deployment completion and health before rolling back `apps/cms`
and then `apps/web`. The workflow rejects `main` and malformed tags, so a
rollback can never silently select the moving image.

A rollback does **not** move the `deployed` tag. That tag records what a
forward push last deployed, not what happens to be running at any given
moment — a rollback is a stopgap for one resource, and treating it as the
new baseline would make the next push's affected-set diff either too
narrow (if the rollback went backward past changes that still need
shipping) or misleading about what is actually in production. The
permanent fix belongs in a new forward commit, which redeploys whatever
that commit actually touches through the normal path.

## Local verification

Build every image and run it against the Postgres from the repository's
`docker-compose.yml` (`pnpm db:up`):

```sh
docker build -f apps/api/Dockerfile -t iaeste-spain-api .
docker build -f apps/cms/Dockerfile -t iaeste-spain-cms .
docker build -f apps/web/Dockerfile -t iaeste-spain-web .

docker run --rm -d --name iaeste-api --network host \
  -e DATABASE_URL=postgres://iaeste:iaeste@localhost:5432/iaeste_app \
  -e API_PUBLIC_URL=http://localhost:3002 \
  -e API_ADMIN_TOKEN=dev-admin-token-change-me-0000000000000 \
  -e WEB_PUBLIC_URL=http://localhost:3000 \
  -e EMAIL_FROM="IAESTE Spain <hola@iaeste.es>" \
  -e LEADS_NOTIFY_TO=dev@example.com \
  -e CMS_INTERNAL_URL=http://localhost:3001 \
  iaeste-spain-api
curl -fsS http://localhost:3002/health

docker run --rm -d --name iaeste-cms --network host \
  -e CMS_DATABASE_URL=postgres://iaeste:iaeste@localhost:5432/iaeste_cms \
  -e CMS_PAYLOAD_SECRET=dev-payload-secret-change-me-0000000000 \
  -e CMS_PUBLIC_URL=http://localhost:3001 \
  -e CMS_PREVIEW_SECRET=dev-preview-secret-change-me-0000000000 \
  -e WEB_PUBLIC_URL=http://localhost:3000 \
  -e WEB_INTERNAL_URL=http://localhost:3000 \
  -e WEB_REVALIDATE_SECRET=dev-revalidate-secret-change-me-000000 \
  -e API_INTERNAL_URL=http://localhost:3002 \
  -e API_ADMIN_TOKEN=dev-admin-token-change-me-0000000000000 \
  iaeste-spain-cms
curl -fsS http://localhost:3001/api/health

docker run --rm -d --name iaeste-web --network host \
  -e WEB_PUBLIC_URL=http://localhost:3000 \
  -e CMS_INTERNAL_URL=http://localhost:3001 \
  -e CMS_PUBLIC_URL=http://localhost:3001 \
  -e WEB_REVALIDATE_SECRET=dev-revalidate-secret-change-me-000000 \
  -e CMS_PREVIEW_SECRET=dev-preview-secret-change-me-0000000000 \
  -e API_INTERNAL_URL=http://localhost:3002 \
  iaeste-spain-web
curl -fsS http://localhost:3000/
```

The CMS log should print the applied migration(s) — or `No migrations to
run` on a database already at the latest schema — before `starting next`.
The API log should print `[migrate] database schema is current` (or the
applied migration(s)) before its listening message. Stopping either
container should log the relevant shutdown message and exit cleanly.
