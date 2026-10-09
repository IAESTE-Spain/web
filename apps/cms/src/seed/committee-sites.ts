import type { Payload, PayloadRequest } from "payload";

import type { Committee, Media } from "../payload-types";
import type { CommitteeSiteCopy } from "./data/committee-sites";
import type { ImageKey } from "./media";
import { committeeSites } from "./data/committee-sites";
import { translations, withRowIds } from "./localize";
import { seedMedia } from "./media";
import { paragraphs } from "./rich-text";

async function findCommittee(
  payload: Payload,
  req: PayloadRequest,
  slug: string,
): Promise<Committee | undefined> {
  const found = await payload.find({
    collection: "committees",
    where: { slug: { equals: slug } },
    limit: 1,
    req,
    locale: "es",
  });
  return found.docs[0];
}

/** The copy in the shape the collection stores, rich text included. */
function slots(copy: CommitteeSiteCopy) {
  return {
    ...copy,
    about: {
      ...copy.about,
      whoWeAre: {
        ...copy.about.whoWeAre,
        body: paragraphs(...copy.about.whoWeAre.body),
      },
    },
  };
}

/** The Spanish slots plus the photos, which are the same in every language. */
function slotsWithImages(
  copy: CommitteeSiteCopy,
  media: Record<ImageKey, Media>,
) {
  const { home, about, join } = slots(copy);
  return {
    home: {
      ...home,
      hero: { ...home.hero, image: media.heroHome.id },
      cta: { ...home.cta, image: media.heroCta.id },
    },
    about: {
      ...about,
      hero: { ...about.hero, image: media.heroAbout.id },
      whoWeAre: { ...about.whoWeAre, image: media.section.id },
    },
    join: {
      ...join,
      hero: { ...join.hero, image: media.heroStudentsOrJoin.id },
    },
  };
}

/**
 * The committee sites in `data/committee-sites.ts`, switched on and
 * published in both languages. A committee that already has a site, even
 * one in the trash, is left alone.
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

    const created = await payload.create({
      collection: "committee-sites",
      locale: "es",
      req,
      data: {
        ...slotsWithImages(site.es, media),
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
          ...(withRowIds(slots(site[locale]), stored) as ReturnType<
            typeof slots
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
