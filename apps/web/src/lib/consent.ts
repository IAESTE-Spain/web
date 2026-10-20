/**
 * The visitor's answer to the cookie banner. It lives in a cookie of its own,
 * which needs no consent because it only remembers the answer.
 */
export const CONSENT_COOKIE = "iaeste_consent";

/** A year; after that the banner asks again. */
export const CONSENT_MAX_AGE = 60 * 60 * 24 * 365;

export type Consent = "accepted" | "rejected";

export function parseConsent(value: string | undefined): Consent | null {
  return value === "accepted" || value === "rejected" ? value : null;
}
