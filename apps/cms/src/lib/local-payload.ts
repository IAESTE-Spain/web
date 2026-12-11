import assert from "node:assert/strict";
import type { Payload } from "payload";
import { BasePayload } from "payload";

/**
 * Payload with the real configuration on another database and upload
 * directory, for tests and scripts that build a throwaway CMS. End it with
 * `stopLocalPayload` so the process can exit.
 */
export async function startLocalPayload(
  databaseUrl: string,
  mediaDir: string,
): Promise<Payload> {
  // Imported here so a skipped run never builds the configuration.
  const { createConfig } = await import("../config");
  const config = await createConfig({
    databaseUrl,
    mediaDir,
    generateTypes: false,
  });
  // `getPayload` would also connect to the Next.js dev server's HMR socket.
  const payload = await new BasePayload().init({
    config,
    disableDBConnect: true,
  });
  payload.logger.level = "warn";

  // The adapter's own pool keeps one client checked out for good, so it
  // could never be ended and the process would not exit. `connect()` uses a
  // pool that is already there as it is.
  const { pg } = payload.db;
  assert.ok(pg, "the Postgres adapter has no pg module");
  payload.db.pool = new pg.Pool(payload.db.poolOptions);
  await payload.db.connect?.();
  return payload;
}

export async function stopLocalPayload(payload: Payload): Promise<void> {
  await payload.destroy();
  await payload.db.pool.end();
}
