import type { CollectionConfig, GlobalConfig } from "payload";

import { env } from "@iaeste/env/cms";

import { createPreviewSearchParams } from "./preview-token";

type Locale = string | { code: string } | undefined;

function localeCode(locale: Locale): string {
  if (!locale) return "es";
  return typeof locale === "string" ? locale : locale.code;
}

function previewUrl(search: URLSearchParams): string {
  const url = new URL("/api/preview", env.WEB_PUBLIC_URL);
  url.search = search.toString();
  return url.toString();
}

function slugOf(doc: Record<string, unknown>): string | undefined {
  return typeof doc.slug === "string" ? doc.slug : undefined;
}

export function collectionPreviewUrl(
  collection: string,
  doc: Record<string, unknown>,
  locale: Locale,
): string | null {
  const id = doc.id;
  if (typeof id !== "string" && typeof id !== "number") return null;
  return previewUrl(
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
    createPreviewSearchParams(env.CMS_PREVIEW_SECRET, {
      global,
      locale: localeCode(locale),
    }),
  );
}

/**
 * The "Vista previa" button and the side-by-side live preview for a
 * collection. Both open the signed link on the public site.
 */
export function collectionPreview(
  slug: string,
): Pick<NonNullable<CollectionConfig["admin"]>, "preview" | "livePreview"> {
  return {
    preview: (doc, { locale }) => collectionPreviewUrl(slug, doc, locale),
    livePreview: {
      url: ({ data, locale }) => collectionPreviewUrl(slug, data, locale),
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
