import { createHash, timingSafeEqual } from "node:crypto";

/**
 * Compares a provided secret with the expected one in constant time. Both are
 * hashed first so their lengths never leak through an early return.
 */
export function secretMatches(
  provided: string | null | undefined,
  expected: string,
): boolean {
  if (!provided) return false;
  const a = createHash("sha256").update(provided).digest();
  const b = createHash("sha256").update(expected).digest();
  return timingSafeEqual(a, b);
}

/** The token from an `Authorization: Bearer <token>` header. */
export function bearerToken(header: string | null): string | null {
  const match = /^Bearer\s+(.+)$/i.exec(header ?? "");
  return match?.[1]?.trim() ?? null;
}

/**
 * A same-origin path to send the visitor to, or `/` if the input is missing or
 * points elsewhere. Guards the draft-mode redirects against open redirects.
 */
export function safeRedirectPath(value: string | null): string {
  if (!value?.startsWith("/") || value.startsWith("//")) return "/";
  if (value.includes("\\")) return "/";
  return value;
}
