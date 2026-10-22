import { clientIpFromHeaders } from "@/lib/leads/client-ip";

interface RenderLimitOptions {
  /** Renders one address may ask for per minute. */
  perMinute: number;
  /** Renders drawn at once; the rest wait their turn. */
  concurrent: number;
  /** Renders allowed to wait before the server answers 503. */
  queued: number;
}

/**
 * Guards a route that draws images. Each render decodes uploads and holds a
 * PNG in memory, so a burst of them can exhaust the server: `admit` answers
 * 429 past an address's share and `run` 503 once the queue is full. Read an
 * upload between the two, so a slow upload does not hold a slot. State lives
 * in memory, since the site runs as a single container.
 */
export function createRenderLimit({
  perMinute,
  concurrent,
  queued,
}: RenderLimitOptions) {
  let current = 0;
  const counts = new Map<string, number>();
  let running = 0;
  const waiting: (() => void)[] = [];

  function admit(request: Request, now = Date.now()): Response | undefined {
    const minute = Math.floor(now / 60_000);
    if (minute !== current) {
      current = minute;
      counts.clear();
    }
    const ip = clientIpFromHeaders(request.headers) ?? "unknown";
    const count = (counts.get(ip) ?? 0) + 1;
    counts.set(ip, count);
    if (count > perMinute) {
      return new Response("Too many images, try again in a minute", {
        status: 429,
        headers: { "Retry-After": String(60 - Math.floor((now / 1000) % 60)) },
      });
    }
    return undefined;
  }

  async function run(render: () => Promise<Response>): Promise<Response> {
    if (running >= concurrent) {
      if (waiting.length >= queued) {
        return new Response("Busy, try again in a moment", {
          status: 503,
          headers: { "Retry-After": "5" },
        });
      }
      await new Promise<void>((resolve) => waiting.push(resolve));
    } else {
      running++;
    }
    try {
      return await render();
    } finally {
      // Hands the slot straight to the next in line, or frees it.
      const next = waiting.shift();
      if (next) next();
      else running--;
    }
  }

  return { admit, run };
}

/** Shared by the post and cover routes, which draw on the same server. */
export const renderLimit = createRenderLimit({
  perMinute: 120,
  concurrent: 4,
  queued: 16,
});
