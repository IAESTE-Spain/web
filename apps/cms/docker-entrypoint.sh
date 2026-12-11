#!/bin/sh
# Applies committed Payload migrations before Next starts serving the admin
# panel and blog API. This is independent of apps/api's Drizzle migrator —
# the two databases are separate and neither migrator touches the other's
# schema.
set -e

# Coolify mounts the persistent media volume owned by root; the app runs as
# `nextjs`. Repair ownership on every boot (cheap, and survives volume
# recreation) while still root, then drop privileges for everything else.
MEDIA_DIR="${CMS_MEDIA_DIR:-/data/media}"
if [ "$(id -u)" = "0" ]; then
  mkdir -p "$MEDIA_DIR"
  chown -R nextjs:nodejs "$MEDIA_DIR"
  set -- gosu nextjs "$@"
fi

cd /app/apps/cms
export PAYLOAD_CONFIG_PATH=/app/apps/cms/src/payload.config.ts

# `payload migrate` can exit 0 without output and without migrating: loading
# the config under tsx can stall, and the bin's `void start()` lets Node exit
# cleanly once nothing else is pending
# (https://github.com/payloadcms/payload/issues/17757, fixed in Payload
# 3.91.0). Only the "Done." line the command logs after the last migration
# proves it ran. Without it, retry, then refuse to start, so the deploy keeps
# the old container.
log=$(mktemp)
attempt=1
while :; do
  echo "[cms] running payload migrations (attempt $attempt)"
  "$@" node_modules/.bin/payload migrate 2>&1 | tee "$log"
  grep -q 'Done\.' "$log" && break
  if [ "$attempt" -ge 3 ]; then
    echo "[cms] payload migrate did not finish; not starting"
    exit 1
  fi
  attempt=$((attempt + 1))
done
rm -f "$log"

echo "[cms] starting next"
exec "$@" node_modules/.bin/next start --port 3001
