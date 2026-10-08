# syntax=docker/dockerfile:1
#
# Production image for apps/web (the public site).
#
# Build from the repository root — this is a pnpm workspace, and apps/web
# imports @iaeste/api-client, @iaeste/env, @iaeste/ui and @iaeste/validators
# as TypeScript source:
#
#   docker build -f apps/web/Dockerfile -t iaeste-spain-web .
#
# Stages:
#   1. pruner      - `turbo prune` trims the workspace to exactly what
#                     apps/web needs. @iaeste/api-client re-exports Hono's
#                     RPC types from apps/api, so that workspace is pulled
#                     in too even though nothing here calls it at runtime.
#   2. installer    - `pnpm install` against the pruned source, with the
#                     content-addressable store on a cache mount.
#   3. builder      - runs `next build` through `turbo run build`.
#   4. runner       - slim runtime image containing only the standalone
#                     server output, static assets and public/, run as a
#                     non-root user. Unlike apps/cms, standalone tracing is
#                     safe here — nothing in this app needs a CLI entry
#                     point the tracer cannot see.
FROM node:22-slim AS base
ENV PNPM_HOME="/pnpm" \
    PATH="/pnpm:$PATH"
RUN corepack enable && corepack prepare pnpm@11.26.0 --activate

# ---------------------------------------------------------------------------
FROM base AS pruner
WORKDIR /app
RUN npm install -g turbo@2.11.3
COPY . .
RUN turbo prune @iaeste/web --docker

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
# page data", and @iaeste/env validates its schema eagerly on import — the
# build needs a complete, schema-valid set of values or it fails before it
# gets anywhere near a real environment. `.env.example` is the same
# non-secret placeholder set CI builds with (see .github/workflows/ci.yml).
# Two values need a real value at build time, so changing either means a new
# image: NEXT_PUBLIC_API_URL, which Next.js inlines into the client bundle,
# and CMS_PUBLIC_URL, which next.config.ts turns into the image optimiser's
# allowed remote pattern for CMS uploads. Never pass real secrets as build
# args; they end up readable in the image's history.
ARG NEXT_PUBLIC_API_URL=http://localhost:3002
ARG CMS_PUBLIC_URL=http://localhost:3001
COPY --from=pruner /app/.env.example ./.env
ENV NEXT_PUBLIC_API_URL=$NEXT_PUBLIC_API_URL \
    CMS_PUBLIC_URL=$CMS_PUBLIC_URL \
    TURBO_TELEMETRY_DISABLED=1 \
    NEXT_TELEMETRY_DISABLED=1

RUN pnpm turbo run build --filter=@iaeste/web

# No public/ directory is committed yet. Guarantee it exists so the COPY
# below never fails on a workspace that has not added static assets yet.
RUN mkdir -p apps/web/public

# ---------------------------------------------------------------------------
FROM base AS runner
WORKDIR /app

ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    PORT=3000 \
    HOSTNAME=0.0.0.0

RUN groupadd --gid 1001 nodejs \
  && useradd --uid 1001 --gid nodejs --create-home nextjs

# Standalone output does not include public/ or .next/static — Next.js
# expects the Dockerfile to copy them in manually.
COPY --from=builder --chown=nextjs:nodejs /app/apps/web/public ./apps/web/public
COPY --from=builder --chown=nextjs:nodejs /app/apps/web/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/apps/web/.next/static ./apps/web/.next/static

USER nextjs

COPY docker/healthcheck.mjs ./healthcheck.mjs

EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=5s --start-period=15s --retries=3 \
  CMD ["node", "/app/healthcheck.mjs", "http://127.0.0.1:3000/es"]

CMD ["node", "apps/web/server.js"]
