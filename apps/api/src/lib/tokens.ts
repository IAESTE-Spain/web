import { createHash, randomBytes, timingSafeEqual } from "node:crypto";

/** 256 random bits, URL-safe. Used for opt-in and unsubscribe links. */
export function createToken(): string {
  return randomBytes(32).toString("base64url");
}

/** What `createToken()` produces. Anything else is rejected before a lookup. */
export function isTokenShaped(value: string): boolean {
  return /^[A-Za-z0-9_-]{43}$/.test(value);
}

/** SHA-256 in hex. Tokens are looked up by hash, never stored in the clear. */
export function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

/**
 * Compares two secrets in constant time. Both sides are hashed first so the
 * comparison does not leak the expected length either.
 */
export function secretsMatch(given: string, expected: string): boolean {
  const a = createHash("sha256").update(given).digest();
  const b = createHash("sha256").update(expected).digest();
  return timingSafeEqual(a, b);
}
