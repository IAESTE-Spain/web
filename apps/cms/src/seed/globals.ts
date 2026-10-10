import type { Payload, PayloadRequest } from "payload";

import type { Media } from "../payload-types";
import type { PageCopy } from "./data/pages-es";
import type { ImageKey } from "./media";
import { legalEs } from "./data/legal";
import { pagesCa } from "./data/pages-ca";
import { pagesEn } from "./data/pages-en";
import { pagesEs } from "./data/pages-es";
import { settingsCopy } from "./data/settings";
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
  contact: ["form", "heading"],
};

/** Photos and other slots that are the same in every language. */
function sharedSlots(media: Record<ImageKey, Media>): Record<PageSlug, Tree> {
  const hero = (key: ImageKey) => ({ hero: { image: media[key].id } });
  return {
    home: {
      ...hero("heroHome"),
      audiences: {
        students: { image: media.cardPost.id },
        companies: { image: media.cardEvent.id },
        universities: { image: media.cardExample.id },
      },
      cta: { image: media.heroCta.id },
    },
    about: { ...hero("heroAbout"), whoWeAre: { image: media.section.id } },
    students: hero("heroStudentsOrJoin"),
    join: hero("heroStudentsOrJoin"),
    companies: hero("heroCompaniesOrUniversities"),
    universities: hero("heroCompaniesOrUniversities"),
    contact: {
      office: {
        name: "Secretaría General de IAESTE España",
        address:
          "Universitat Politècnica de València, Edificio 8K\nCamino de Vera s/n\n46022 Valencia\n+34 963 699 480",
        latitude: 39.4809,
        longitude: -0.342,
      },
    },
  };
}

function isTree(value: unknown): value is Tree {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function deepMerge(base: Tree, extra: Tree): Tree {
  const result: Tree = { ...base };
  for (const [key, value] of Object.entries(extra)) {
    const current = result[key];
    result[key] =
      isTree(current) && isTree(value) ? deepMerge(current, value) : value;
  }
  return result;
}

async function seedPage(
  payload: Payload,
  req: PayloadRequest,
  slug: PageSlug,
  shared: Tree,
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
 * review before anyone publishes them; see `data/legal.ts`.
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
  await payload.updateGlobal({
    slug: "legal",
    req,
    locale: "es",
    draft: true,
    data: { ...legalEs, _status: "draft" },
  });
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
  const shared = sharedSlots(media);

  for (const slug of Object.keys(pagesEs) as PageSlug[]) {
    await seedPage(payload, req, slug, shared[slug]);
  }
  await seedLegal(payload, req);
  await seedSettings(payload, req);
}
