import type { PayloadRequest, TextFieldSingleValidation } from "payload";
import { text } from "payload/shared";

import type { Locale } from "@iaeste/validators/locale";
import { defaultLocale, isLocale, locales } from "@iaeste/validators/locale";
import { reservedPageSlugs } from "@iaeste/validators/routes";

import { committeeIdOf } from "../lib/preview-origin";

type Id = number | string;

const languageNames: Record<Locale, string> = {
  es: "español",
  en: "inglés",
  ca: "catalán",
};

/**
 * The page's slugs in every language, from its latest draft, with `value`
 * in place of `current`, the language being saved, which comes first.
 */
async function slugsOf(
  value: string | null | undefined,
  current: Locale,
  id: Id | undefined,
  req: PayloadRequest,
): Promise<Map<string, Locale>> {
  // Without `req`: passing a locale with it would switch the locale of the
  // save this validation belongs to.
  const stored =
    id === undefined
      ? null
      : await req.payload.findByID({
          collection: "committee-pages",
          id,
          locale: "all",
          draft: true,
          trash: true,
          depth: 0,
          select: { slug: true },
          disableErrors: true,
        });
  const byLocale = (stored?.slug ?? {}) as Partial<Record<Locale, unknown>>;

  const slugs = new Map<string, Locale>();
  if (value) slugs.set(value, current);
  for (const locale of locales) {
    const slug = byLocale[locale];
    if (locale === current || typeof slug !== "string" || slug === "") {
      continue;
    }
    if (!slugs.has(slug)) slugs.set(slug, locale);
  }
  return slugs;
}

async function usedByAnotherPage(
  slug: string,
  committee: Id,
  id: Id | undefined,
  req: PayloadRequest,
): Promise<boolean> {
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
            [`slug.${locale}`]: { equals: slug },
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
  return docs.length > 0;
}

/**
 * A committee page lives at `/<slug>` in Spanish and `/<locale>/<slug>`
 * otherwise on its committee's site, so its slug cannot be one of the site's own paths. Nor can two pages of the
 * same committee share a slug in any language: the site falls back to the
 * Spanish slug, so `/en/<slug>` could reach either page. Pages of different
 * committees can share one.
 *
 * Payload validates a localised field only in the language being saved, and
 * drafts not at all, so the slugs of every language are checked here: a
 * slug saved in a draft in another language, or a page moved to another
 * committee, would otherwise go live unchecked.
 */
export const committeePageSlug: TextFieldSingleValidation = async (
  value,
  options,
) => {
  const base = text(value, options);
  if (base !== true) return base;
  // Form state recomputes on every keystroke; the queries wait for the save.
  if (options.event === "onChange") return true;

  const { data, id, req } = options;
  const committee = committeeIdOf(data);
  const current = isLocale(req.locale) ? req.locale : defaultLocale;
  for (const [slug, locale] of await slugsOf(value, current, id, req)) {
    const which =
      locale === current
        ? "esta dirección"
        : `la dirección en ${languageNames[locale]} («${slug}»)`;
    if (reservedPageSlugs.has(slug)) {
      return `La web ya usa ${which} para otra página. Elige otra.`;
    }
    if (
      committee !== null &&
      (await usedByAnotherPage(slug, committee, id, req))
    ) {
      return `Otra página del comité ya usa ${which} en algún idioma, también si está en la papelera. Elige otra.`;
    }
  }
  return true;
};
