import { drizzle } from "drizzle-orm/postgres-js";
import { migrate } from "drizzle-orm/postgres-js/migrator";
import postgres from "postgres";

/** Held for the duration of a migration run. Any stable name works. */
const LOCK_NAME = "iaeste_app.schema_migrations";

/**
 * Applies pending migrations from `migrationsFolder`.
 *
 * A session-level advisory lock serialises concurrent runs, so two containers
 * starting together cannot apply the same migration twice: the second waits,
 * then finds nothing to do. The pool has one connection so the lock, the
 * migrations and the unlock all run in the same session.
 */
export async function migrateDatabase(
  databaseUrl: string,
  migrationsFolder: string,
): Promise<void> {
  const client = postgres(databaseUrl, { max: 1, onnotice: () => undefined });

  try {
    await client`select pg_advisory_lock(hashtext(${LOCK_NAME}))`;
    try {
      await migrate(drizzle({ client }), { migrationsFolder });
    } finally {
      await client`select pg_advisory_unlock(hashtext(${LOCK_NAME}))`;
    }
  } finally {
    await client.end({ timeout: 5 });
  }
}
