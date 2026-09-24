import type { BroadcastRecord } from "@iaeste/validators/broadcast";

/** The API lets a send stuck this long in `sending` be resumed. */
const STALE_AFTER_MS = 10 * 60 * 1000;

/** Failed, or stuck in `sending` for longer than the API allows. */
export function canResume(
  broadcast: BroadcastRecord,
  now: number = Date.now(),
): boolean {
  if (broadcast.status === "failed") return true;
  if (broadcast.status !== "sending" || !broadcast.sendStartedAt) return false;
  return now - new Date(broadcast.sendStartedAt).getTime() >= STALE_AFTER_MS;
}
