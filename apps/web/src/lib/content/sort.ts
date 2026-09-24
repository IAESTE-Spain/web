import type { EventItem } from "./types";

/** Upcoming soonest first, then past newest first. */
export function sortEvents(events: EventItem[], now = new Date()): EventItem[] {
  const time = now.toISOString();
  const upcoming = events
    .filter((event) => (event.endsAt ?? event.startsAt) >= time)
    .sort((a, b) => a.startsAt.localeCompare(b.startsAt));
  const past = events
    .filter((event) => (event.endsAt ?? event.startsAt) < time)
    .sort((a, b) => b.startsAt.localeCompare(a.startsAt));
  return [...upcoming, ...past];
}

export function byPublishedDesc<T extends { publishedAt: string }>(a: T, b: T) {
  return b.publishedAt.localeCompare(a.publishedAt);
}
