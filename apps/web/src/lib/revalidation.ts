export type RevalidationOperation =
  "publish" | "unpublish" | "change" | "delete";

/**
 * Cache profile for a CMS change. Removals expire at once: content taken down
 * (for example, an experience whose author withdrew consent) must not be
 * served even one more time. Everything else is marked stale and regenerates
 * behind the cached page.
 */
export function revalidationProfile(
  operation: string | undefined,
): "max" | { expire: 0 } {
  return operation === "unpublish" || operation === "delete"
    ? { expire: 0 }
    : "max";
}
