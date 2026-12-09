import { timingSafeEqual } from "node:crypto";
import config from "@payload-config";
import { getPayload } from "payload";

import { env } from "@iaeste/env/cms";
import { locales as siteLocales } from "@iaeste/validators/locale";

import type { Config } from "../../../payload-types";

export const dynamic = "force-dynamic";

type Locale = Config["locale"];
type CollectionSlug =
  "posts" | "experiences" | "events" | "committee-sites" | "committee-pages";
type GlobalSlug = Exclude<keyof Config["globals"], "site-settings">;

const collections = new Set<string>([
  "posts",
  "experiences",
  "events",
  "committee-sites",
  "committee-pages",
]);
const globals = new Set<string>([
  "home",
  "about",
  "students",
  "companies",
  "universities",
  "join",
  "cocon",
  "contact",
  "legal",
  "brand",
]);
const locales = new Set<string>(siteLocales);

function authorised(header: string | null): boolean {
  const given = Buffer.from(header ?? "");
  const expected = Buffer.from(`Bearer ${env.CMS_PREVIEW_SECRET}`);
  return given.length === expected.length && timingSafeEqual(given, expected);
}

const notFound = () => Response.json({ error: "not_found" }, { status: 404 });

/**
 * GET /api/draft?collection=posts&id=12&locale=es
 * GET /api/draft?global=home&locale=es
 *
 * The latest draft of one document, for the site's Draft Mode. Server to
 * server only: it needs `Authorization: Bearer <CMS_PREVIEW_SECRET>` and
 * answers 404 otherwise, so it does not reveal itself.
 */
export async function GET(request: Request) {
  if (!authorised(request.headers.get("authorization"))) return notFound();

  const search = new URL(request.url).searchParams;
  const locale = search.get("locale") ?? "es";
  const depth = Math.min(Math.max(Number(search.get("depth") ?? 1), 0), 3);
  if (!locales.has(locale) || Number.isNaN(depth)) {
    return Response.json({ error: "invalid_request" }, { status: 400 });
  }

  const payload = await getPayload({ config });
  const collection = search.get("collection");
  const global = search.get("global");
  const id = search.get("id");

  try {
    if (collection && id && collections.has(collection)) {
      const doc = await payload.findByID({
        collection: collection as CollectionSlug,
        id,
        locale: locale as Locale,
        depth,
        draft: true,
        overrideAccess: true,
        disableErrors: true,
      });
      return doc ? Response.json(doc) : notFound();
    }

    if (global && globals.has(global)) {
      const doc = await payload.findGlobal({
        slug: global as GlobalSlug,
        locale: locale as Locale,
        depth,
        draft: true,
        overrideAccess: true,
      });
      return Response.json(doc);
    }
  } catch (error) {
    payload.logger.error({ err: error }, "Draft read failed");
    return Response.json({ error: "server_error" }, { status: 500 });
  }

  return notFound();
}
