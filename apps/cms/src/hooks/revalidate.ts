import type {
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
  GlobalAfterChangeHook,
  PayloadRequest,
} from "payload";

import { env } from "@iaeste/env/cms";

import {
  FULL_PURGE_TAG,
  globalTag,
  isPubliclyVisible,
  tagsForCollectionChange,
} from "../lib/cache-tags";

const TIMEOUT_MS = 5_000;

type Operation = "change" | "delete" | "publish" | "unpublish";

interface RevalidationBody {
  tags: string[];
  source: {
    collection?: string;
    global?: string;
    id?: string;
    operation: Operation;
  };
}

/** Set `req.context.skipRevalidation` to save without notifying the site. */
function skip(req: PayloadRequest): boolean {
  return req.context.skipRevalidation === true;
}

/**
 * Tells the public site which cache tags to drop. A failure is logged and
 * never fails the save: the editor's change is stored either way, and the
 * site's cache lifetime bounds how long it can stay stale.
 */
async function notifySite(
  req: PayloadRequest,
  body: RevalidationBody,
): Promise<void> {
  const url = new URL("/api/revalidate", env.WEB_INTERNAL_URL);

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        authorization: `Bearer ${env.WEB_REVALIDATE_SECRET}`,
        "content-type": "application/json",
      },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });

    if (!response.ok) {
      req.payload.logger.warn(
        { status: response.status, tags: body.tags },
        "Site revalidation was rejected",
      );
    }
  } catch (error) {
    req.payload.logger.warn(
      {
        tags: body.tags,
        error: error instanceof Error ? error.message : String(error),
      },
      "Site revalidation failed",
    );
  }
}

function operationFor(wasVisible: boolean, isVisible: boolean): Operation {
  if (wasVisible && isVisible) return "change";
  return isVisible ? "publish" : "unpublish";
}

interface HookDoc {
  id: number | string;
  slug?: unknown;
  _status?: string | null;
  deletedAt?: string | null;
}

function slugOf(doc: HookDoc | undefined): string | undefined {
  return typeof doc?.slug === "string" ? doc.slug : undefined;
}

/**
 * Payload types `upload` as always present on a sanitised collection, but it
 * is only set on upload collections.
 */
function isUpload(collection: { upload?: unknown }): boolean {
  return Boolean(collection.upload);
}

export const revalidateCollectionChange: CollectionAfterChangeHook<
  HookDoc
> = async ({ collection, doc, previousDoc, operation, req }) => {
  if (skip(req)) return doc;

  const hasDrafts = Boolean(collection.versions?.drafts);
  const wasVisible =
    operation === "update" && isPubliclyVisible(previousDoc, hasDrafts);
  const isVisible = isPubliclyVisible(doc, hasDrafts);

  // Draft saves and autosaves of unpublished documents change nothing the
  // public can see.
  if (!wasVisible && !isVisible) return doc;

  // A new upload is not referenced anywhere yet.
  if (isUpload(collection) && operation === "create") return doc;

  const tags = tagsForCollectionChange({
    collection: collection.slug,
    id: doc.id,
    locale: req.locale,
    slugs: [slugOf(previousDoc), slugOf(doc)],
  });
  // Media is embedded everywhere; a changed file or alt text purges it all.
  if (isUpload(collection)) tags.push(FULL_PURGE_TAG);

  await notifySite(req, {
    tags,
    source: {
      collection: collection.slug,
      id: String(doc.id),
      operation: operationFor(wasVisible, isVisible),
    },
  });

  return doc;
};

export const revalidateCollectionDelete: CollectionAfterDeleteHook<
  HookDoc
> = async ({ collection, doc, req }) => {
  if (skip(req)) return doc;
  if (!isPubliclyVisible(doc, Boolean(collection.versions?.drafts))) return doc;

  const tags = tagsForCollectionChange({
    collection: collection.slug,
    id: doc.id,
    locale: req.locale,
    slugs: [slugOf(doc)],
  });
  if (isUpload(collection)) tags.push(FULL_PURGE_TAG);

  await notifySite(req, {
    tags,
    source: {
      collection: collection.slug,
      id: String(doc.id),
      operation: "delete",
    },
  });

  return doc;
};

export const revalidateGlobalChange: GlobalAfterChangeHook = async (args) => {
  const { global, req } = args;
  const doc = args.doc as HookDoc;
  const previousDoc = args.previousDoc as HookDoc | undefined;
  if (skip(req)) return doc;

  const hasDrafts = Boolean(global.versions?.drafts);
  const wasVisible = isPubliclyVisible(previousDoc, hasDrafts);
  const isVisible = isPubliclyVisible(doc, hasDrafts);
  if (!wasVisible && !isVisible) return doc;

  await notifySite(req, {
    tags: [globalTag(global.slug)],
    source: {
      global: global.slug,
      operation: operationFor(wasVisible, isVisible),
    },
  });

  return doc;
};

/** Drops every cached CMS read on the public site, after a content migration. */
export async function revalidateEverything(req: PayloadRequest): Promise<void> {
  await notifySite(req, {
    tags: [FULL_PURGE_TAG],
    source: { operation: "change" },
  });
}
