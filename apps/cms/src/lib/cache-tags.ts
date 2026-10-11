/**
 * Cache tags the CMS sends to the public site's `/api/revalidate` endpoint.
 * The site tags its cached reads with the same strings. This file is the
 * contract; `apps/cms/AGENTS.md` documents it for the site.
 *
 *   cms                        every CMS read (sent only for a full purge)
 *   <collection>               any change in a collection, e.g. `posts`
 *   <collection>:<id>          one document, all locales, e.g. `posts:12`
 *   <collection>:<locale>:<slug>  one document by slug, e.g. `posts:es:hola`
 *   global:<slug>              one global, e.g. `global:home`
 */

export const FULL_PURGE_TAG = "cms";

/**
 * Other collections whose rendered output embeds this collection's data, so
 * their list tags are sent as well. A renamed tag changes every post that
 * shows it; a renamed committee changes the posts, events and experiences
 * that credit it and the committee's own site, which shows its name and
 * contact details; a committee page's title and slug appear in its site's
 * menu and links.
 */
const DEPENDANTS: Partial<Record<string, readonly string[]>> = {
  tags: ["posts"],
  committees: ["posts", "events", "experiences", "committee-sites"],
  "committee-pages": ["committee-sites"],
};

export const collectionTag = (collection: string): string => collection;

export const documentTag = (collection: string, id: number | string): string =>
  `${collection}:${String(id)}`;

export const slugTag = (
  collection: string,
  locale: string,
  slug: string,
): string => `${collection}:${locale}:${slug}`;

export const globalTag = (global: string): string => `global:${global}`;

export interface CollectionChange {
  collection: string;
  id: number | string;
  locale?: string | null;
  slugs?: readonly (string | null | undefined)[];
}

export function tagsForCollectionChange(change: CollectionChange): string[] {
  const tags = new Set<string>([
    collectionTag(change.collection),
    documentTag(change.collection, change.id),
  ]);

  for (const dependant of DEPENDANTS[change.collection] ?? []) {
    tags.add(collectionTag(dependant));
  }

  if (change.locale) {
    for (const slug of change.slugs ?? []) {
      if (slug) tags.add(slugTag(change.collection, change.locale, slug));
    }
  }

  return [...tags];
}

interface VisibilityFields {
  _status?: string | null;
  deletedAt?: string | null;
}

/**
 * Whether the public can see a document: published (when the collection has
 * drafts) and not in the trash.
 */
export function isPubliclyVisible(
  doc: VisibilityFields | null | undefined,
  hasDrafts: boolean,
): boolean {
  if (!doc) return false;
  if (doc.deletedAt) return false;
  return hasDrafts ? doc._status === "published" : true;
}
