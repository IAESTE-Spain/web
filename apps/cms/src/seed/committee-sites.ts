import type { Payload, PayloadRequest } from "payload";

import type { Media } from "../payload-types";
import type { PageCopy } from "./data/committee-copy";
import type { CommitteeSiteCopy } from "./data/committee-sites";
import type { ImageKey } from "./media";
import { findCommittee } from "./committees";
import { committeeSites } from "./data/committee-sites";
import { translations, withRowIds } from "./localize";
import { seedMedia } from "./media";
import { paragraphs } from "./rich-text";

/**
 * A page's copy as the collection stores it: rich text built and image keys
 * swapped for the uploaded images' ids. Translations leave optional images
 * unnamed, so they keep the Spanish ones.
 */
export function storedPage(copy: PageCopy, media: Record<ImageKey, Media>) {
  const imageId = (key: ImageKey | undefined) =>
    key ? media[key].id : undefined;
  return {
    hero: { ...copy.hero, image: imageId(copy.hero.image) },
    sections: copy.sections.map((section) => {
      switch (section.blockType) {
        case "imageText":
          return {
            ...section,
            body: paragraphs(...section.body),
            image: imageId(section.image),
          };
        case "ctaBand":
          return { ...section, image: imageId(section.image) };
        case "carousel":
          return {
            ...section,
            images: section.images.map((row) => ({
              ...row,
              image: media[row.image].id,
            })),
          };
        case "logos":
          return {
            ...section,
            logos: section.logos.map((row) => ({
              ...row,
              image: media[row.image].id,
            })),
          };
        case "quote":
          return { ...section, photo: imageId(section.photo) };
        default:
          return section;
      }
    }),
  };
}

function storedSite(copy: CommitteeSiteCopy, media: Record<ImageKey, Media>) {
  return {
    home: storedPage(copy.home, media),
    about: storedPage(copy.about, media),
    join: storedPage(copy.join, media),
  };
}

/**
 * The committee sites in `data/committee-sites.ts`, switched on and
 * published in every language, with the committee's seeded pages in the
 * menu. A committee that already has a site, even one in the trash, is left
 * alone.
 */
export async function seedCommitteeSites(
  payload: Payload,
  req: PayloadRequest,
) {
  const media = await seedMedia(payload, req);

  for (const site of committeeSites) {
    const committee = await findCommittee(payload, req, site.committeeSlug);
    if (!committee) {
      payload.logger.warn(
        `Seed: no existe el comité «${site.committeeSlug}»; no se crea su web`,
      );
      continue;
    }

    const existing = await payload.find({
      collection: "committee-sites",
      where: { committee: { equals: committee.id } },
      draft: true,
      trash: true,
      limit: 1,
      req,
      locale: "es",
    });
    if (existing.totalDocs > 0) continue;

    const pages = await payload.find({
      collection: "committee-pages",
      where: { committee: { equals: committee.id } },
      sort: "createdAt",
      depth: 0,
      limit: 2,
      req,
      locale: "es",
    });
    const created = await payload.create({
      collection: "committee-sites",
      locale: "es",
      req,
      data: {
        ...storedSite(site.es, media),
        menu: pages.docs.map((page) => page.id),
        committee: committee.id,
        enabled: true,
        _status: "published",
      },
    });
    const stored = await payload.findByID({
      collection: "committee-sites",
      id: created.id,
      locale: "es",
      depth: 0,
      draft: true,
      req,
    });
    for (const locale of translations) {
      await payload.update({
        collection: "committee-sites",
        id: created.id,
        locale,
        req,
        data: {
          ...(withRowIds(storedSite(site[locale], media), stored) as ReturnType<
            typeof storedSite
          >),
          _status: "published",
        },
      });
    }
    payload.logger.info(
      `Seed: web de ${committee.name} publicada en todos los idiomas`,
    );
  }
}

/**
 * An editor account for each seeded committee site, `<slug>@example.com`,
 * to try the admin as a committee sees it.
 */
export async function seedCommitteeEditors(
  payload: Payload,
  req: PayloadRequest,
  password: string,
) {
  for (const site of committeeSites) {
    const email = `${site.committeeSlug}@example.com`;
    const existing = await payload.find({
      collection: "users",
      where: { email: { equals: email } },
      limit: 1,
      req,
    });
    if (existing.totalDocs > 0) continue;

    const committee = await findCommittee(payload, req, site.committeeSlug);
    if (!committee) continue;

    await payload.create({
      collection: "users",
      req,
      data: {
        email,
        password,
        name: `Comité de ${committee.city}`,
        role: "editor",
        committee: committee.id,
      },
    });
    payload.logger.info(`Seed: editor de ${committee.name} ${email} creado`);
  }
}
