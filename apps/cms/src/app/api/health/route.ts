import config from "@payload-config";
import { getPayload } from "payload";

export const dynamic = "force-dynamic";

const TIMEOUT_MS = 2_000;

/**
 * Liveness and database readiness for the container healthcheck. The body
 * never includes error details; those go to the server log.
 */
export async function GET() {
  try {
    const payload = await getPayload({ config });

    await Promise.race([
      payload.count({ collection: "users", overrideAccess: true }),
      new Promise((_, reject) =>
        setTimeout(() => {
          reject(new Error("health query timed out"));
        }, TIMEOUT_MS),
      ),
    ]);

    return Response.json({ status: "ok" });
  } catch (error) {
    console.error("[cms] health check failed", error);
    return Response.json({ status: "error" }, { status: 503 });
  }
}
