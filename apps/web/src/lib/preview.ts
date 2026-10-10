/**
 * Signed preview links from the CMS. The wire format is defined by
 * `apps/cms/src/lib/preview-token.ts`; a test on each side pins it.
 *
 *   /api/preview?collection=posts&id=12&slug=hola&locale=es&exp=…&sig=…
 *   /api/preview?global=home&locale=en&exp=…&sig=…
 *
 * `sig` is the hex HMAC-SHA256, keyed with `CMS_PREVIEW_SECRET`, of
 * `collection`, `global`, `id`, `slug`, `locale`, `exp` joined by `\n`, with
 * absent values as empty strings. `exp` is Unix time in seconds.
 */
import { createHmac, timingSafeEqual } from "node:crypto";

import type { Locale } from "@iaeste/validators/locale";
import { isLocale } from "@iaeste/validators/locale";

import type { AppPathname } from "@/i18n/routing";
import { localizedPath } from "@/lib/routes";

export interface PreviewRequest {
  collection: string;
  global: string;
  id: string;
  slug: string;
  locale: Locale;
  exp: number;
}

const FIELDS = ["collection", "global", "id", "slug", "locale", "exp"] as const;

export function verifyPreviewParams(
  secret: string,
  search: URLSearchParams,
  now: number = Date.now(),
): PreviewRequest | null {
  const values = FIELDS.map((field) => search.get(field) ?? "");
  const expected = createHmac("sha256", secret)
    .update(values.join("\n"))
    .digest();
  const given = Buffer.from(search.get("sig") ?? "", "hex");
  if (given.length !== expected.length || !timingSafeEqual(given, expected)) {
    return null;
  }

  const [collection = "", global = "", id = "", slug = "", locale = "", exp] =
    values;
  const expiry = Number(exp);
  if (!Number.isFinite(expiry) || expiry * 1000 < now) return null;
  if (Boolean(collection) === Boolean(global)) return null;
  if (!isLocale(locale)) return null;

  return { collection, global, id, slug, locale, exp: expiry };
}

const COLLECTION_ROUTES: Record<
  string,
  { detail: AppPathname; index: AppPathname }
> = {
  posts: { detail: "/blog/[slug]", index: "/blog" },
  experiences: { detail: "/experiences/[slug]", index: "/experiences" },
  events: { detail: "/events/[slug]", index: "/events" },
  "committee-pages": { detail: "/[slug]", index: "/" },
};

const GLOBAL_ROUTES: Record<string, AppPathname> = {
  home: "/",
  about: "/about",
  students: "/students",
  companies: "/companies",
  universities: "/universities",
  join: "/get-involved",
  contact: "/contact",
  legal: "/privacy",
};

/**
 * Documents that are a whole site's copy rather than one page. A committee
 * site opens on its home page, on the committee's own host, where the CMS
 * sends the preview link.
 */
const SITE_DOCUMENTS: Record<string, AppPathname> = {
  "committee-sites": "/",
};

/**
 * The site URL that shows a previewed document. An untitled draft has no slug
 * yet and opens at its id, which draft reads accept as the slug; without
 * either, the collection index. Returns null for unknown documents.
 */
export function previewPath(request: PreviewRequest): string | null {
  const { locale } = request;
  const site = SITE_DOCUMENTS[request.collection];
  if (site) return localizedPath(locale, site);
  if (request.global) {
    const route = GLOBAL_ROUTES[request.global];
    return route ? localizedPath(locale, route) : null;
  }
  const routes = COLLECTION_ROUTES[request.collection];
  if (!routes) return null;
  const slug = request.slug || request.id;
  return slug
    ? localizedPath(locale, routes.detail, { slug })
    : localizedPath(locale, routes.index);
}

/** Cookie that tells draft reads which document is being previewed. */
export const PREVIEW_COOKIE = "iaeste-preview";

/** What the preview cookie records: the document being previewed. */
export interface PreviewTarget {
  collection?: string;
  global?: string;
  id?: string;
  locale?: Locale;
}

const optionalString = (value: unknown) =>
  typeof value === "string" && value ? value : undefined;

/** Reads the preview cookie written by `/api/preview`; null when invalid. */
export function parsePreviewCookie(
  value: string | undefined,
): PreviewTarget | null {
  if (!value) return null;
  let data: unknown;
  try {
    data = JSON.parse(value);
  } catch {
    return null;
  }
  if (typeof data !== "object" || data === null) return null;
  const record = data as Record<string, unknown>;
  const target: PreviewTarget = {};
  const collection = optionalString(record.collection);
  const global = optionalString(record.global);
  const id = optionalString(record.id);
  const locale = optionalString(record.locale);
  if (collection) target.collection = collection;
  if (global) target.global = global;
  if (id) target.id = id;
  if (locale && isLocale(locale)) target.locale = locale;
  return target.collection || target.global ? target : null;
}
