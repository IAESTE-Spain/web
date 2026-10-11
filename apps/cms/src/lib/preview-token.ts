import { createHmac, timingSafeEqual } from "node:crypto";

/**
 * Signed draft-preview links to the public site.
 *
 * The CMS builds a link to `{WEB_PUBLIC_URL}/api/preview` with the query
 * parameters below. The site recomputes the signature with the shared
 * `CMS_PREVIEW_SECRET`, rejects expired or tampered links, enables Draft Mode
 * and redirects to the page for that document. The site owns its URLs, so the
 * link names the document, never a path. See `apps/cms/AGENTS.md`.
 *
 *   collection | global   which document type (exactly one is present)
 *   id                    document id (collections only)
 *   slug                  document slug in `locale`, may be empty for drafts
 *   locale                `es`, `en` or `ca`
 *   exp                   expiry, Unix time in seconds
 *   sig                   hex HMAC-SHA256 of the canonical string
 *
 * The canonical string is the values above (without `sig`) joined by `\n` in
 * this order: `collection`, `global`, `id`, `slug`, `locale`, `exp`. Absent
 * values are empty strings.
 */

export const PREVIEW_TTL_SECONDS = 60 * 60;

export interface PreviewTarget {
  collection?: string;
  global?: string;
  id?: number | string;
  slug?: string | null;
  locale: string;
}

export interface PreviewParams {
  collection: string;
  global: string;
  id: string;
  slug: string;
  locale: string;
  exp: string;
}

export function canonicalPreviewString(params: PreviewParams): string {
  return [
    params.collection,
    params.global,
    params.id,
    params.slug,
    params.locale,
    params.exp,
  ].join("\n");
}

function sign(secret: string, params: PreviewParams): string {
  return createHmac("sha256", secret)
    .update(canonicalPreviewString(params))
    .digest("hex");
}

/**
 * Expiry rounded up to the next whole TTL window, so a link is valid for
 * between one and two TTLs and stays byte-identical within a window. Live
 * preview rebuilds the URL on every autosave; a stable URL keeps the preview
 * frame from reloading each time.
 */
function expiryFor(now: number): number {
  const seconds = Math.floor(now / 1000);
  return (Math.floor(seconds / PREVIEW_TTL_SECONDS) + 2) * PREVIEW_TTL_SECONDS;
}

/** Query parameters for a preview link, signature included. */
export function createPreviewSearchParams(
  secret: string,
  target: PreviewTarget,
  now: number = Date.now(),
): URLSearchParams {
  const params: PreviewParams = {
    collection: target.collection ?? "",
    global: target.global ?? "",
    id: target.id === undefined ? "" : String(target.id),
    slug: target.slug ?? "",
    locale: target.locale,
    exp: String(expiryFor(now)),
  };

  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(params) as [string, string][]) {
    if (value !== "") search.set(key, value);
  }
  search.set("sig", sign(secret, params));
  return search;
}

/**
 * Checks a preview link's query string. Returns the signed parameters, or
 * `null` when the signature does not match or the link has expired. The site
 * needs an equivalent of this function; the test file pins the wire format.
 */
export function verifyPreviewSearchParams(
  secret: string,
  search: URLSearchParams,
  now: number = Date.now(),
): PreviewParams | null {
  const params: PreviewParams = {
    collection: search.get("collection") ?? "",
    global: search.get("global") ?? "",
    id: search.get("id") ?? "",
    slug: search.get("slug") ?? "",
    locale: search.get("locale") ?? "",
    exp: search.get("exp") ?? "",
  };

  const given = Buffer.from(search.get("sig") ?? "", "hex");
  const expected = Buffer.from(sign(secret, params), "hex");
  if (given.length !== expected.length || !timingSafeEqual(given, expected)) {
    return null;
  }

  const exp = Number(params.exp);
  if (!Number.isFinite(exp) || exp * 1000 < now) return null;
  if (Boolean(params.collection) === Boolean(params.global)) return null;

  return params;
}
