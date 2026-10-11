import type { BroadcastRecord } from "@iaeste/validators/broadcast";
import { STALE_SEND_MS } from "@iaeste/validators/broadcast";

/** Failed, or stuck in `sending` for longer than the API allows. */
export function canResume(
  broadcast: BroadcastRecord,
  now: number = Date.now(),
): boolean {
  if (broadcast.status === "failed") return true;
  if (broadcast.status !== "sending") return false;
  return now - new Date(broadcast.updatedAt).getTime() >= STALE_SEND_MS;
}
