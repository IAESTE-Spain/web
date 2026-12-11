# syntax=docker/dockerfile:1
#
# Production image for apps/cms (Payload 3 on Next.js 16).
#
# Build from the repository root:
#
#   docker build -f apps/cms/Dockerfile -t iaeste-spain-cms .
#
# This image deliberately does NOT use Next's `output: "standalone"` file
# tracing (see the comment on `next.config.ts`). Next's tracer only follows
# imports it can see statically, and `payload`'s CLI entry (`payload/bin.js`,
# used by `payload migrate`) and large parts of `payload/dist` are reached
# only through dynamic requires the tracer does not walk — a standalone
# runtime built from this image cannot run the migration the entrypoint
# depends on. Shipping the full pruned production `node_modules` instead and
# running `next start` avoids the gap entirely, at the cost of a larger image
# than apps/web's. Verified against a real Postgres: `payload migrate` fails
# under the traced tree and succeeds against this one (see docs/deployment.md).
#
# Stages:
#   1. pruner      - `turbo prune` trims the workspace to exactly what
#                     apps/cms needs.
#   2. installer    - `pnpm install` against the pruned source, with the
#                     content-addressable store on a cache mount.
#   3. builder      - runs `next build` through `turbo run build`.
#   4. prod-deps    - strips devDependencies out of the installed tree.
#   5. runner       - slim runtime image with the production node_modules,
#                     the Next build output and the migrate-then-serve
#                     entrypoint, run as a non-root user.
FROM node:22-slim AS base
ENV PNPM_HOME="/pnpm" \
    PATH="/pnpm:$PATH"
RUN corepack enable && corepack prepare pnpm@11.26.0 --activate

# ---------------------------------------------------------------------------
FROM base AS pruner
WORKDIR /app
RUN npm install -g turbo@2.11.3
COPY . .
RUN turbo prune @iaeste/cms --docker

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

# `next build` executes every server module it reaches while "Collecting
# page data", including apps/cms/src/collections/Media.ts, which resolves
# CMS_MEDIA_DIR to an absolute path at module scope — SKIP_ENV_VALIDATION
# alone is not enough there, since it makes @iaeste/env return `undefined`
# for an unset variable instead of its schema default, and `path.resolve`
# rejects that outright. `.env.example` is the same complete, non-secret
# placeholder set CI builds with (see .github/workflows/ci.yml); copying it
# in gives every var a schema-valid value without any real config touching
# an image layer. Never pass real secrets as build args; they end up
# readable in the image's history.
COPY --from=pruner /app/.env.example ./.env
ENV TURBO_TELEMETRY_DISABLED=1 \
    NEXT_TELEMETRY_DISABLED=1

RUN pnpm turbo run build --filter=@iaeste/cms

# .next/cache is Next's incremental build cache (webpack/SWC artifacts kept
# across builds) — real weight (~200 MB here) that `next start` never reads.
# Every build in this image is a fresh container from a clean checkout, so
# there is no later build for it to speed up. Server source maps (~50 MB)
# are a debugging aid `next start` never reads either; nothing here uploads
# them to an error tracker, so they would just be dead weight in the image.
RUN rm -rf apps/cms/.next/cache \
  && find apps/cms/.next/server -name '*.map' -delete

# No public/ directory is committed yet. Guarantee it exists so the COPY
# below never fails on a workspace that has not added static assets yet.
RUN mkdir -p apps/cms/public

# ---------------------------------------------------------------------------
FROM installer AS prod-deps
WORKDIR /app
# CI=true: pnpm refuses to remove node_modules without a TTY otherwise.
RUN CI=true pnpm prune --prod

# `pnpm prune --prod` correctly drops apps/cms's own devDependency on
# @iaeste/eslint-config, but leaves that package's *own* production
# dependencies (turbo, by way of eslint-plugin-turbo and a peerDependency
# on turbo itself, plus a handful of other eslint plugins) as orphaned
# entries in the pnpm store — nothing links to them any more, but pnpm
# does not sweep them. Confirmed via `pnpm why turbo --prod`: the only path
# to any of these is through @iaeste/eslint-config, which nothing at
# runtime ever imports (ESLint config is read by the `eslint` CLI, never
# by `next start` or `payload migrate`). turbo's native platform binary
# alone accounts for ~40 MB.
RUN find node_modules/.pnpm -maxdepth 1 \
      \( -iname 'turbo@*' -o -iname '@turbo+*' -o -iname 'eslint-plugin-turbo@*' \
         -o -iname 'eslint-plugin-react@*' -o -iname 'eslint-plugin-react-hooks@*' \
         -o -iname 'eslint-plugin-import@*' -o -iname 'typescript-eslint@*' \
         -o -iname '@next+eslint-plugin-next@*' \) \
      -exec rm -rf {} +

# ---------------------------------------------------------------------------
FROM base AS runner
WORKDIR /app

# sharp (Payload's image processor) needs libvips at runtime; the slim base
# does not ship it. gosu lets the entrypoint start as root just long enough
# to fix the media volume's ownership, then drop to the unprivileged user.
RUN apt-get update \
  && apt-get install -y --no-install-recommends libvips42 gosu \
  && rm -rf /var/lib/apt/lists/*

RUN groupadd --gid 1001 nodejs \
  && useradd --uid 1001 --gid nodejs --create-home nextjs

ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    PORT=3001 \
    HOSTNAME=0.0.0.0

COPY --from=prod-deps --chown=nextjs:nodejs /app/node_modules ./node_modules
COPY --from=prod-deps --chown=nextjs:nodejs /app/apps/cms/node_modules ./apps/cms/node_modules
# The pruned workspace package (@iaeste/env) is symlinked from node_modules;
# its real source has to travel too.
COPY --from=builder --chown=nextjs:nodejs /app/packages ./packages
COPY --from=builder --chown=nextjs:nodejs /app/apps/cms/package.json ./apps/cms/package.json
COPY --from=builder --chown=nextjs:nodejs /app/apps/cms/tsconfig.json ./apps/cms/tsconfig.json
COPY --from=builder --chown=nextjs:nodejs /app/apps/cms/next.config.ts ./apps/cms/next.config.ts
COPY --from=builder --chown=nextjs:nodejs /app/apps/cms/.next ./apps/cms/.next
COPY --from=builder --chown=nextjs:nodejs /app/apps/cms/public ./apps/cms/public
# Config, collections, generated types and committed migrations, so the
# entrypoint's `payload migrate` can load the config and apply them.
COPY --from=builder --chown=nextjs:nodejs /app/apps/cms/src ./apps/cms/src
COPY --from=builder --chown=nextjs:nodejs /app/apps/cms/docker-entrypoint.sh ./apps/cms/docker-entrypoint.sh
# Content migrations upload new images and brand files from the web app's
# public folder (src/content/collections.ts), which `turbo prune` leaves out.
COPY --from=pruner --chown=nextjs:nodejs /app/apps/web/public/images ./apps/web/public/images
COPY --from=pruner --chown=nextjs:nodejs /app/apps/web/public/brand/files ./apps/web/public/brand/files

# The entrypoint runs as root only to chown the mounted media volume, then
# hands every long-lived process to `nextjs` via gosu.

COPY docker/healthcheck.mjs ./healthcheck.mjs

EXPOSE 3001

# The health endpoint runs a bounded Postgres query, so an unhealthy
# database keeps the container from going ready — which is what we want
# after a failed migration.
HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --retries=3 \
  CMD ["node", "/app/healthcheck.mjs", "http://127.0.0.1:3001/api/health"]

ENTRYPOINT ["apps/cms/docker-entrypoint.sh"]
