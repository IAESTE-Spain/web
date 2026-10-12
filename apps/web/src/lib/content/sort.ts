import type { EventItem } from "./types";

/** Whether an event has not finished yet: one that is under way still counts. */
export function isUpcoming(
  event: Pick<EventItem, "startsAt" | "endsAt">,
  now = new Date(),
): boolean {
  return (event.endsAt ?? event.startsAt) >= now.toISOString();
}

/** Upcoming soonest first, then past newest first. */
export function sortEvents(events: EventItem[], now = new Date()): EventItem[] {
  const upcoming = events
    .filter((event) => isUpcoming(event, now))
    .sort((a, b) => a.startsAt.localeCompare(b.startsAt));
  const past = events
    .filter((event) => !isUpcoming(event, now))
    .sort((a, b) => b.startsAt.localeCompare(a.startsAt));
  return [...upcoming, ...past];
}

export function byPublishedDesc<T extends { publishedAt: string }>(a: T, b: T) {
  return b.publishedAt.localeCompare(a.publishedAt);
}
