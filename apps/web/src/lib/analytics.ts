/**
 * Umami analytics. `components/analytics` loads the tracker when
 * `UMAMI_URL` and `UMAMI_WEBSITE_ID` are set; without it every call here
 * does nothing. The event catalog is in `docs/analytics.md`.
 */

export type EventData = Record<string, string | number | boolean>;

/** What the tracker sends; only the fields this module reads are typed. */
export interface UmamiPayload {
  url?: string;
  referrer?: string;
  /** Set on custom events, absent on pageviews. */
  name?: string;
  [field: string]: unknown;
}

declare global {
  interface Window {
    umami?: { track: (name: string, data?: EventData) => void };
    umamiBeforeSend?: (
      type: string,
      payload: UmamiPayload,
    ) => UmamiPayload | null;
  }
}

const MAX_QUEUED = 20;
const queue: [string, EventData | undefined][] = [];

/**
 * Sends a custom event. Until the tracker has loaded the event waits in a
 * queue that `flush` sends, so events fired as a page mounts are not lost.
 */
export function track(name: string, data?: EventData): void {
  if (typeof window === "undefined") return;
  if (window.umami) window.umami.track(name, data);
  else if (queue.length < MAX_QUEUED) queue.push([name, data]);
}

/** Sends the events `track` queued before the tracker loaded. */
export function flush(): void {
  for (const [name, data] of queue.splice(0)) window.umami?.track(name, data);
}

/**
 * The event for a click on a link with no `data-track`: an email address,
 * or a page on another host. Links within the same host are left to the
 * pageview.
 */
export function linkEvent(
  href: string,
  page: string,
): { name: string; data: EventData } | null {
  let url: URL;
  try {
    url = new URL(href, page);
  } catch {
    return null;
  }
  if (url.protocol === "mailto:") {
    return { name: "email-click", data: { to: url.pathname } };
  }
  const external =
    (url.protocol === "https:" || url.protocol === "http:") &&
    url.host !== new URL(page).host;
  return external
    ? { name: "outbound-click", data: { host: url.host, url: url.href } }
    : null;
}

/** Event data from `data-track-*` attributes: `data-track-place` → `place`. */
export function trackProps(
  dataset: Record<string, string | undefined>,
): EventData {
  const props: EventData = {};
  for (const [key, value] of Object.entries(dataset)) {
    if (value === undefined || !key.startsWith("track") || key === "track") {
      continue;
    }
    props[key.charAt(5).toLowerCase() + key.slice(6)] = value;
  }
  return props;
}

const BASE = "http://relative.invalid";

// The links in lead emails carry a one-time `token` that must not be stored.
function withoutToken(value: string | undefined): string | undefined {
  if (!value?.includes("token=")) return value;
  const url = new URL(value, BASE);
  url.searchParams.delete("token");
  return value.startsWith("/")
    ? url.pathname + url.search + url.hash
    : url.href;
}

/**
 * The tracker's `data-before-send` hook. It strips the email `token` from
 * every URL and referrer. It also drops a pageview whose path matches the
 * previous one: the tracker counts any URL change as a pageview, and the
 * finder rewrites `?q=` on every keystroke. Those moments send events of
 * their own.
 */
export function createBeforeSend() {
  let lastPath: string | undefined;
  return (type: string, payload: UmamiPayload): UmamiPayload | null => {
    const cleaned = {
      ...payload,
      url: withoutToken(payload.url),
      referrer: withoutToken(payload.referrer),
    };
    if (type !== "event" || payload.name !== undefined) return cleaned;
    const path = new URL(payload.url ?? "/", BASE).pathname;
    if (path === lastPath) return null;
    lastPath = path;
    return cleaned;
  };
}
