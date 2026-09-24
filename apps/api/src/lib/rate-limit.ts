export interface RateLimitVerdict {
  allowed: boolean;
  /** Seconds until a retry can succeed. Zero when allowed. */
  retryAfterSeconds: number;
}

export interface RateLimiter {
  check(key: string, now?: number): RateLimitVerdict;
  reset(): void;
}

export interface RateLimitOptions {
  /** Requests allowed per key within `windowMs`. */
  limit: number;
  windowMs: number;
  /** Keys tracked before stale ones are pruned. Bounds memory under abuse. */
  maxKeys?: number;
}

/**
 * Sliding-window limiter held in memory. The API runs as a single
 * container, so there is nothing to share state with; a restart only ever
 * loosens the limit.
 *
 * Size the window for bursts that must pass: a lecture hall filling in the
 * form during a talk shares one university IP.
 */
export function createRateLimiter({
  limit,
  windowMs,
  maxKeys = 10_000,
}: RateLimitOptions): RateLimiter {
  const hits = new Map<string, number[]>();

  function prune(now: number) {
    for (const [key, times] of hits) {
      if (times.every((at) => now - at >= windowMs)) hits.delete(key);
    }
  }

  return {
    check(key, now = Date.now()) {
      const recent = (hits.get(key) ?? []).filter((at) => now - at < windowMs);

      if (recent.length >= limit) {
        hits.set(key, recent);
        const oldest = recent[0] ?? now;
        return {
          allowed: false,
          retryAfterSeconds: Math.max(
            1,
            Math.ceil((windowMs - (now - oldest)) / 1000),
          ),
        };
      }

      if (!hits.has(key) && hits.size >= maxKeys) prune(now);
      recent.push(now);
      hits.set(key, recent);
      return { allowed: true, retryAfterSeconds: 0 };
    },
    reset() {
      hits.clear();
    },
  };
}
