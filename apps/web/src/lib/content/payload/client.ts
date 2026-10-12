import "server-only";

import { cookies, draftMode } from "next/headers";

import { env } from "@iaeste/env/web";

import type { PreviewRequest } from "@/lib/preview";
import { PREVIEW_COOKIE, readPreviewCookie } from "@/lib/preview";
import { FULL_PURGE_TAG } from "../tags";

/**
 * Published reads are cached in the Next.js data cache under their tags and
 * refreshed on demand by `/api/revalidate`. The time limit is a safety net
 * for a revalidation call that never arrived, and keeps time-based lists
 * (upcoming events) current.
 */
const REVALIDATE_SECONDS = 3600;
const TIMEOUT_MS = 10_000;

/** The CMS could not be reached or answered with an error. */
export class CmsUnavailableError extends Error {
  override name = "CmsUnavailableError";
}

export type Query = Record<string, string | number | boolean | undefined>;

function cmsUrl(path: string, query: Query): URL {
  const url = new URL(path, `${env.CMS_INTERNAL_URL.replace(/\/+$/, "")}/`);
  for (const [key, value] of Object.entries(query)) {
    if (value !== undefined) url.searchParams.set(key, String(value));
  }
  return url;
}

async function request<T>(
  url: URL,
  init: RequestInit,
  headers: Record<string, string> = {},
): Promise<T | null> {
  let response: Response;
  try {
    response = await fetch(url, {
      ...init,
      headers: { Accept: "application/json", ...headers },
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
  } catch (error) {
    throw new CmsUnavailableError(`CMS request failed: ${url.pathname}`, {
      cause: error,
    });
  }
  if (response.status === 404) return null;
  if (!response.ok) {
    throw new CmsUnavailableError(
      `CMS answered ${String(response.status)}: ${url.pathname}`,
    );
  }
  return (await response.json()) as T;
}

/**
 * A published read from the REST API, cached under `tags` plus `cms`.
 * Returns null on 404; throws `CmsUnavailableError` otherwise, so an
 * incremental regeneration keeps serving the last good page.
 */
export function cmsGet<T>(
  path: string,
  query: Query,
  tags: string[],
): Promise<T | null> {
  return request<T>(cmsUrl(path, query), {
    next: { tags: [FULL_PURGE_TAG, ...tags], revalidate: REVALIDATE_SECONDS },
  });
}

/**
 * The latest draft of one document from the CMS's server-to-server draft
 * endpoint. Never cached.
 */
export function draftGet<T>(query: Query): Promise<T | null> {
  return request<T>(
    cmsUrl("/api/draft", query),
    { cache: "no-store" },
    { Authorization: `Bearer ${env.CMS_PREVIEW_SECRET}` },
  );
}

/**
 * The document being previewed, when Draft Mode is on. Reading the cookie
 * only in Draft Mode keeps published pages static.
 */
export async function previewTarget(): Promise<PreviewRequest | null> {
  const draft = await draftMode();
  if (!draft.isEnabled) return null;
  const cookie = (await cookies()).get(PREVIEW_COOKIE);
  return readPreviewCookie(env.CMS_PREVIEW_SECRET, cookie?.value);
}
