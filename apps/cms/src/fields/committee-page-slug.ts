import type { TextFieldSingleValidation } from "payload";
import { text } from "payload/shared";

import { locales } from "@iaeste/validators/locale";
import { reservedPageSlugs } from "@iaeste/validators/routes";

import { committeeIdOf } from "../lib/preview-origin";

/**
 * A committee page lives at `/<locale>/<slug>` on its committee's site, so
 * its slug cannot be one of the site's own paths. Nor can two pages of the
 * same committee share a slug in any language: the site falls back to the
 * Spanish slug, so `/en/<slug>` could reach either page. Pages of different
 * committees can share one.
 */
export const committeePageSlug: TextFieldSingleValidation = async (
  value,
  options,
) => {
  const base = text(value, options);
  if (base !== true) return base;
  if (!value) return true;
  if (reservedPageSlugs.has(value)) {
    return "La web ya usa esta dirección para otra página. Elige otra.";
  }

  const { data, id, req } = options;
  const committee = committeeIdOf(data);
  if (committee === null) return true;
  const { docs } = await req.payload.find({
    collection: "committee-pages",
    // Not `locale: "all"`: passing a locale with `req` would switch the
    // locale of the save this validation belongs to.
    trash: true,
    where: {
      and: [
        { committee: { equals: committee } },
        {
          or: locales.map((locale) => ({
            [`slug.${locale}`]: { equals: value },
          })),
        },
        ...(id === undefined ? [] : [{ id: { not_equals: id } }]),
      ],
    },
    select: {},
    depth: 0,
    limit: 1,
    pagination: false,
    req,
  });
  return docs.length === 0
    ? true
    : "Otra página del comité ya usa esta dirección en algún idioma. Elige otra.";
};
