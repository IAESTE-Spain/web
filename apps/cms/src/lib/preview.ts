import type { CollectionConfig, GlobalConfig, PayloadRequest } from "payload";

import { env } from "@iaeste/env/cms";

import type { CommitteeSiteState } from "./preview-origin";
import {
  committeeIdOf,
  globalPreviewOrigin,
  previewOrigin,
} from "./preview-origin";
import { createPreviewSearchParams } from "./preview-token";

type Locale = string | { code: string } | undefined;

function localeCode(locale: Locale): string {
  if (!locale) return "es";
  return typeof locale === "string" ? locale : locale.code;
}

function previewUrl(origin: string, search: URLSearchParams): string {
  const url = new URL("/api/preview", origin);
  url.search = search.toString();
  return url.toString();
}

function slugOf(doc: Record<string, unknown>): string | undefined {
  return typeof doc.slug === "string" ? doc.slug : undefined;
}

/**
 * The site of the document's committee, as last saved, so a site the
 * national office has just switched on previews on its own host before it is
 * published. Null for national documents and committees without a site.
 */
async function committeeSiteOf(
  req: PayloadRequest,
  doc: Record<string, unknown>,
): Promise<CommitteeSiteState | null> {
  const committee = committeeIdOf(doc);
  if (committee === null) return null;

  const { docs } = await req.payload.find({
    collection: "committee-sites",
    where: { committee: { equals: committee } },
    select: { committee: true, enabled: true },
    depth: 1,
    limit: 1,
    pagination: false,
    draft: true,
    overrideAccess: true,
    req,
  });
  const site = docs[0];
  const owner = site?.committee;
  if (!site || !owner || typeof owner !== "object") return null;
  return { slug: owner.slug, enabled: site.enabled === true };
}

export async function collectionPreviewUrl(
  collection: string,
  doc: Record<string, unknown>,
  locale: Locale,
  req: PayloadRequest,
): Promise<string | null> {
  const id = doc.id;
  if (typeof id !== "string" && typeof id !== "number") return null;
  const origin = previewOrigin(
    await committeeSiteOf(req, doc),
    env.WEB_PUBLIC_URL,
  );
  return previewUrl(
    origin,
    createPreviewSearchParams(env.CMS_PREVIEW_SECRET, {
      collection,
      id,
      slug: slugOf(doc),
      locale: localeCode(locale),
    }),
  );
}

export function globalPreviewUrl(global: string, locale: Locale): string {
  return previewUrl(
    globalPreviewOrigin(global, env.WEB_PUBLIC_URL),
    createPreviewSearchParams(env.CMS_PREVIEW_SECRET, {
      global,
      locale: localeCode(locale),
    }),
  );
}

/**
 * The "Vista previa" button and the side-by-side live preview for a
 * collection. Both open the signed link on the public site, on the host of
 * the committee the document belongs to when that committee has a site.
 */
export function collectionPreview(
  slug: string,
): Pick<NonNullable<CollectionConfig["admin"]>, "preview" | "livePreview"> {
  return {
    preview: (doc, { locale, req }) =>
      collectionPreviewUrl(slug, doc, locale, req),
    livePreview: {
      url: ({ data, locale, req }) =>
        collectionPreviewUrl(slug, data, locale, req),
    },
  };
}

export function globalPreview(
  slug: string,
): Pick<NonNullable<GlobalConfig["admin"]>, "preview" | "livePreview"> {
  return {
    preview: (_doc, { locale }) => globalPreviewUrl(slug, locale),
    livePreview: {
      url: ({ locale }) => globalPreviewUrl(slug, locale),
    },
  };
}
