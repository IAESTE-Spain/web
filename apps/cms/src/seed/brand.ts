import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { isDeepStrictEqual } from "node:util";
import type { Payload, PayloadRequest } from "payload";

import { brandCopy } from "@iaeste/content-seed/brand";
import { brandFiles } from "@iaeste/content-seed/brand-files";

import { fillBlanks, translations, withRowIds } from "./localize";

/** The web app's `public/brand/files`, the files the fixture content links to. */
const WEB_BRAND_FILES_DIR = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../../../web/public/brand/files",
);

const MIME_TYPES: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".pdf": "application/pdf",
  ".zip": "application/zip",
};

/**
 * The guide's copy in every language. A guide that already has a title only
 * gets its blank fields filled, which covers fields added since it was seeded.
 */
async function seedGuide(payload: Payload, req: PayloadRequest) {
  const current: { hero?: { heading?: string | null } } =
    await payload.findGlobal({ slug: "brand", req, draft: true, locale: "es" });
  if (current.hero?.heading) {
    await fillGuide(payload, req);
    return;
  }
  await payload.updateGlobal({
    slug: "brand",
    req,
    locale: "es",
    data: { ...brandCopy.es, _status: "published" },
  });
  const stored: object = await payload.findGlobal({
    slug: "brand",
    req,
    draft: true,
    locale: "es",
    depth: 0,
  });
  for (const locale of translations) {
    await payload.updateGlobal({
      slug: "brand",
      req,
      locale,
      data: {
        ...(withRowIds(brandCopy[locale], stored) as object),
        _status: "published",
      },
    });
  }
  payload.logger.info("Seed: guía de marca creada en todos los idiomas");
}

async function fillGuide(payload: Payload, req: PayloadRequest) {
  for (const locale of ["es", ...translations] as const) {
    const stored: { _status?: "draft" | "published" | null } =
      await payload.findGlobal({
        slug: "brand",
        req,
        draft: true,
        locale,
        // Without it a blank translation reads as the Spanish text.
        fallbackLocale: false,
        depth: 0,
      });
    const seed = brandCopy[locale];
    const keys = Object.keys(seed);
    const before = Object.fromEntries(
      keys.map((key) => [key, (stored as Record<string, unknown>)[key]]),
    );
    const data = fillBlanks(before, seed) as object;
    if (isDeepStrictEqual(data, before)) continue;
    // Keeps a draft a draft, so an editor's unpublished changes stay unpublished.
    const published = stored._status === "published";
    await payload.updateGlobal({
      slug: "brand",
      req,
      locale,
      draft: !published,
      data: { ...data, _status: published ? "published" : "draft" },
    });
    payload.logger.info(
      `Seed: campos vacíos de la guía de marca rellenados (${locale})`,
    );
  }
}

/** Uploads each brand file that is missing, in the guide's order. */
async function seedFiles(payload: Payload, req: PayloadRequest) {
  for (const spec of brandFiles) {
    const existing = await payload.find({
      collection: "brand-files",
      where: { filename: { equals: spec.filename } },
      limit: 1,
      req,
      locale: "es",
    });
    if (existing.docs[0]) continue;

    const data = readFileSync(path.join(WEB_BRAND_FILES_DIR, spec.filename));
    const created = await payload.create({
      collection: "brand-files",
      req,
      locale: "es",
      data: {
        title: spec.title.es,
        description: spec.description.es,
        section: spec.section,
        english: spec.english ?? false,
      },
      file: {
        data,
        mimetype:
          MIME_TYPES[path.extname(spec.filename).toLowerCase()] ??
          "application/octet-stream",
        name: spec.filename,
        size: data.length,
      },
    });
    for (const locale of translations) {
      await payload.update({
        collection: "brand-files",
        id: created.id,
        locale,
        req,
        data: {
          title: spec.title[locale],
          description: spec.description[locale],
        },
      });
    }
    payload.logger.info(`Seed: archivo de marca «${spec.filename}» subido`);
  }
}

export async function seedBrand(payload: Payload, req: PayloadRequest) {
  await seedGuide(payload, req);
  await seedFiles(payload, req);
}
