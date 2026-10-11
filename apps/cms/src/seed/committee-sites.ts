import type { Payload, PayloadRequest } from "payload";

import type { CommitteeSiteCopy } from "@iaeste/content-seed/committee-sites";
import type { ImageKey } from "@iaeste/content-seed/images";
import { sitePage } from "@iaeste/content-seed/committee-copy";
import { committeeSites } from "@iaeste/content-seed/committee-sites";

import type { Media } from "../payload-types";
import { findCommittee } from "./committees";
import { translations, withRowIds } from "./localize";
import { seedMedia } from "./media";

function storedSite(copy: CommitteeSiteCopy, media: Record<ImageKey, Media>) {
  const image = (key: ImageKey) => media[key].id;
  return {
    home: sitePage(copy.home, image),
    about: sitePage(copy.about, image),
    join: sitePage(copy.join, image),
  };
}

/**
 * The committee sites in `@iaeste/content-seed/committee-sites`, switched on and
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
