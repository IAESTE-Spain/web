# syntax=docker/dockerfile:1
#
# Production image for apps/api (the Hono server).
#
# Build from the repository root — this is a pnpm workspace, and apps/api
# imports @iaeste/db, @iaeste/env and @iaeste/validators as TypeScript source:
#
#   docker build -f apps/api/Dockerfile -t iaeste-spain-api .
#
# Stages:
#   1. pruner       - `turbo prune` trims the workspace to exactly what
#                      apps/api needs, so later stages never see apps/web's
#                      or apps/cms's dependencies.
#   2. installer     - `pnpm install` against the pruned source, with the
#                      content-addressable store on a cache mount so an
#                      unchanged lockfile reinstalls from local cache instead
#                      of the registry.
#   3. builder       - runs `turbo run build`, which bundles server.ts with
#                      tsup. No database or secret is needed: tsup only
#                      transpiles, it never executes the code it bundles.
#   4. prod-deps     - strips devDependencies (turbo, eslint, tsx, ...) out
#                      of the installed tree, so they never reach the
#                      runtime image.
#   5. runner        - slim runtime image containing only the compiled
#                      output, production node_modules and the entrypoint,
#                      run as a non-root user.
FROM node:22-slim AS base
ENV PNPM_HOME="/pnpm" \
    PATH="/pnpm:$PATH"
# Pinned to the version in package.json's `packageManager` field, so the
# image can never silently drift onto a different pnpm release.
RUN corepack enable && corepack prepare pnpm@11.26.0 --activate

# ---------------------------------------------------------------------------
FROM base AS pruner
WORKDIR /app
RUN npm install -g turbo@2.11.3
COPY . .
RUN turbo prune @iaeste/api --docker

# ---------------------------------------------------------------------------
FROM base AS installer
WORKDIR /app
COPY --from=pruner /app/out/full/ .
COPY --from=pruner /app/out/pnpm-lock.yaml ./pnpm-lock.yaml
RUN --mount=type=cache,id=pnpm-store,target=/pnpm/store \
    pnpm install --frozen-lockfile

# ---------------------------------------------------------------------------
FROM installer AS builder
WORKDIR /app

# @iaeste/env skips runtime validation entirely when this is set, which is
# what the schemas in packages/env are built for (see packages/env/src/shared.ts).
# Nothing here needs a real value: tsup bundles server.ts without executing
# it, so no database connection or secret is ever touched at build time.
# Never pass real secrets as build args — they end up readable in the
# image's history.
ENV SKIP_ENV_VALIDATION=1 \
    TURBO_TELEMETRY_DISABLED=1

RUN pnpm turbo run build --filter=@iaeste/api

# ---------------------------------------------------------------------------
# Reuses the installer's already-resolved node_modules and strips
# devDependencies out of it, rather than a second install filtered to
# `--prod` — that second resolution pass is not guaranteed to be servable
# from the same store cache and can fall back to the registry.
FROM installer AS prod-deps
WORKDIR /app
# CI=true: pnpm refuses to remove node_modules without a TTY otherwise.
RUN CI=true pnpm prune --prod

# ---------------------------------------------------------------------------
FROM base AS runner
WORKDIR /app
RUN groupadd --gid 1001 nodejs \
  && useradd --uid 1001 --gid nodejs --create-home api

ENV NODE_ENV=production \
    API_PORT=3002 \
    HOSTNAME=0.0.0.0

COPY --from=prod-deps --chown=api:nodejs /app/node_modules ./node_modules
COPY --from=prod-deps --chown=api:nodejs /app/apps/api/node_modules ./apps/api/node_modules
COPY --from=builder --chown=api:nodejs /app/apps/api/dist ./apps/api/dist
COPY --from=builder --chown=api:nodejs /app/apps/api/package.json ./apps/api/package.json
# Committed Drizzle migrations, copied to the same relative path
# apps/api/dist/migrate.js resolves them from at runtime (see
# apps/api/docker-entrypoint.sh).
COPY --from=builder --chown=api:nodejs /app/packages/db/drizzle ./packages/db/drizzle
COPY --from=builder --chown=api:nodejs /app/apps/api/docker-entrypoint.sh ./apps/api/docker-entrypoint.sh

USER api

COPY docker/healthcheck.mjs ./healthcheck.mjs

EXPOSE 3002

HEALTHCHECK --interval=30s --timeout=5s --start-period=15s --retries=3 \
  CMD ["node", "/app/healthcheck.mjs", "http://127.0.0.1:3002/health"]

ENTRYPOINT ["apps/api/docker-entrypoint.sh"]
