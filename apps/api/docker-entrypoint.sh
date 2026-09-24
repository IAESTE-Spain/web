#!/bin/sh
# Applies the API's Drizzle migrations before Hono starts accepting traffic,
# then hands off to the server with `exec` so it receives SIGTERM directly.
# dist/migrate.js resolves its migrations folder relative to itself
# (../../../packages/db/drizzle, see apps/api/src/migrate.ts), which is why
# the runner image copies packages/db/drizzle to that same relative path.
# A migration failure exits non-zero here, which stops the container before
# it can become healthy.
set -eu

echo "[api] running database migrations"
node apps/api/dist/migrate.js

echo "[api] starting server"
exec node apps/api/dist/server.js
