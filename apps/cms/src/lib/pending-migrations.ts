import { readdir } from "node:fs/promises";
import type { Payload } from "payload";

/**
 * Migration files in the adapter's migration folder that `payload_migrations`
 * has no record of, named the way Payload's own `readMigrationFiles` names
 * them. Reads the folder rather than importing the files, so the server
 * bundle never includes them.
 */
export async function pendingMigrations(payload: Payload): Promise<string[]> {
  const [files, { docs }] = await Promise.all([
    readdir(payload.db.migrationDir),
    payload.find({
      collection: "payload-migrations",
      pagination: false,
      select: { name: true },
      overrideAccess: true,
    }),
  ]);
  const ran = new Set(docs.map((doc) => doc.name));
  return files
    .filter((file) => /\.(ts|js)$/.test(file) && !/^index\.(ts|js)$/.test(file))
    .map((file) => file.split(".")[0] ?? file)
    .filter((name) => !ran.has(name));
}
