import type { Payload, PayloadRequest } from "payload";

import type { PageCopy } from "@iaeste/content-seed/pages-es";
import { legalCopy } from "@iaeste/content-seed/legal";
import { deepMerge } from "@iaeste/content-seed/merge";
import { pageSlots } from "@iaeste/content-seed/page-slots";
import { pagesCa } from "@iaeste/content-seed/pages-ca";
import { pagesEn } from "@iaeste/content-seed/pages-en";
import { pagesEs } from "@iaeste/content-seed/pages-es";
import { settingsCopy } from "@iaeste/content-seed/settings";
import { locales } from "@iaeste/validators/locale";

import { translations, withRowIds } from "./localize";
import { seedMedia } from "./media";

type PageSlug = keyof PageCopy;
type Tree = Record<string, unknown>;

const translatedPages = { en: pagesEn, ca: pagesCa };

/**
 * A slot the first version of the seed never filled. While it is empty the
 * page holds nothing but the old starter heading, so it is safe to write the
 * full copy over it; once it has text, the page is left alone.
 */
const SEEDED_WHEN: Record<PageSlug, [string, string]> = {
  home: ["about", "heading"],
  about: ["mission", "body"],
  students: ["benefits", "heading"],
  companies: ["benefits", "heading"],
  universities: ["benefits", "heading"],
  join: ["volunteer", "heading"],
  cocon: ["information", "heading"],
  contact: ["form", "heading"],
};

function isTree(value: unknown): value is Tree {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

async function seedPage(
  payload: Payload,
  req: PayloadRequest,
  slug: PageSlug,
  shared: object,
) {
  const current: object = await payload.findGlobal({
    slug,
    req,
    draft: true,
    locale: "es",
  });
  const [group, field] = SEEDED_WHEN[slug];
  const sentinel: unknown = Reflect.get(current, group);
  if (isTree(sentinel) && sentinel[field]) {
    payload.logger.info(`Seed: página «${slug}» ya tiene contenido`);
    return;
  }

  const spanish: Tree = deepMerge(pagesEs[slug], shared);
  await payload.updateGlobal({
    slug,
    req,
    locale: "es",
    data: { ...spanish, _status: "published" },
  });

  const stored: object = await payload.findGlobal({
    slug,
    req,
    draft: true,
    locale: "es",
    depth: 0,
  });
  for (const locale of translations) {
    await payload.updateGlobal({
      slug,
      req,
      locale,
      data: {
        ...(withRowIds(translatedPages[locale][slug], stored) as Tree),
        _status: "published",
      },
    });
  }
  payload.logger.info(`Seed: página «${slug}» creada en todos los idiomas`);
}

/**
 * The legal texts from the old site, saved as a draft only. They need legal
 * review before anyone publishes them; see `@iaeste/content-seed/legal`.
 */
async function seedLegal(payload: Payload, req: PayloadRequest) {
  const current: { privacy?: { body?: unknown } } = await payload.findGlobal({
    slug: "legal",
    req,
    draft: true,
    locale: "es",
  });
  if (current.privacy?.body) {
    payload.logger.info("Seed: los textos legales ya existen");
    return;
  }
  for (const locale of locales) {
    await payload.updateGlobal({
      slug: "legal",
      req,
      locale,
      draft: true,
      data: { ...legalCopy[locale], _status: "draft" },
    });
  }
  payload.logger.warn(
    "Seed: textos legales guardados como borrador; necesitan revisión legal antes de publicarse",
  );
}

async function seedSettings(payload: Payload, req: PayloadRequest) {
  const current: { emails?: { general?: string | null } } =
    await payload.findGlobal({ slug: "site-settings", req, locale: "es" });
  if (current.emails?.general) {
    payload.logger.info("Seed: los ajustes del sitio ya existen");
    return;
  }
  await payload.updateGlobal({
    slug: "site-settings",
    req,
    locale: "es",
    data: settingsCopy.es,
  });
  for (const locale of translations) {
    await payload.updateGlobal({
      slug: "site-settings",
      req,
      locale,
      data: settingsCopy[locale],
    });
  }
  payload.logger.info("Seed: ajustes del sitio creados");
}

export async function seedGlobals(payload: Payload, req: PayloadRequest) {
  const media = await seedMedia(payload, req);
  const shared = pageSlots((key) => media[key].id);

  for (const slug of Object.keys(pagesEs) as PageSlug[]) {
    await seedPage(payload, req, slug, shared[slug]);
  }
  await seedLegal(payload, req);
  await seedSettings(payload, req);
}
