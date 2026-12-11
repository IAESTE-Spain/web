import config from "@payload-config";
import { getPayload } from "payload";

import { pendingMigrations } from "../../../lib/pending-migrations";

export const dynamic = "force-dynamic";

const TIMEOUT_MS = 2_000;

/**
 * Liveness and database readiness for the container healthcheck. Fails
 * while any committed migration has not run, so a container whose code is
 * newer than the database schema never counts as healthy. The body never
 * includes error details; those go to the server log.
 */
export async function GET() {
  try {
    const payload = await getPayload({ config });

    const pending = await Promise.race([
      pendingMigrations(payload),
      new Promise<never>((_, reject) =>
        setTimeout(() => {
          reject(new Error("health query timed out"));
        }, TIMEOUT_MS),
      ),
    ]);
    if (pending.length > 0) {
      throw new Error(`migrations not run: ${pending.join(", ")}`);
    }

    return Response.json({ status: "ok" });
  } catch (error) {
    console.error("[cms] health check failed", error);
    return Response.json({ status: "error" }, { status: 503 });
  }
}
