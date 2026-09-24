/**
 * Cache tags, as defined by the CMS (`apps/cms/src/lib/cache-tags.ts` and
 * `apps/cms/AGENTS.md`). The Payload implementation of the content source
 * tags every read with these, and `/api/revalidate` invalidates whatever the
 * CMS sends.
 *
 *   cms                           every CMS read (full purge)
 *   <collection>                  lists, carousels, sitemaps
 *   <collection>:<id>             one document, all locales
 *   <collection>:<locale>:<slug>  one document by slug
 *   global:<slug>                 one global
 */
export const FULL_PURGE_TAG = "cms";

export const collectionTag = (collection: string) => collection;

export const documentTag = (collection: string, id: number | string) =>
  `${collection}:${String(id)}`;

export const slugTag = (collection: string, locale: string, slug: string) =>
  `${collection}:${locale}:${slug}`;

export const globalTag = (global: string) => `global:${global}`;
