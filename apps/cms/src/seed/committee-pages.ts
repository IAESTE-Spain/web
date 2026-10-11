import type { Payload, PayloadRequest } from "payload";

import type { CommitteePageCopy } from "@iaeste/content-seed/committee-pages";
import type { ImageKey } from "@iaeste/content-seed/images";
import { sitePage } from "@iaeste/content-seed/committee-copy";
import { committeePages } from "@iaeste/content-seed/committee-pages";

import type { Media } from "../payload-types";
import { findCommittee } from "./committees";
import { translations, withRowIds } from "./localize";
import { seedMedia } from "./media";

function storedCommitteePage(
  copy: CommitteePageCopy,
  media: Record<ImageKey, Media>,
) {
  return {
    title: copy.title,
    slug: copy.slug,
    ...sitePage(copy, (key) => media[key].id),
  };
}

/**
 * The committee pages in `@iaeste/content-seed/committee-pages`, published in every
 * language. A page whose committee already has one with the same Spanish
 * slug, even in the trash, is left alone.
 */
export async function seedCommitteePages(
  payload: Payload,
  req: PayloadRequest,
) {
  const media = await seedMedia(payload, req);

  for (const page of committeePages) {
    const committee = await findCommittee(payload, req, page.committeeSlug);
    if (!committee) {
      payload.logger.warn(
        `Seed: no existe el comité «${page.committeeSlug}»; no se crea «${page.es.title}»`,
      );
      continue;
    }

    const existing = await payload.find({
      collection: "committee-pages",
      where: {
        committee: { equals: committee.id },
        slug: { equals: page.es.slug },
      },
      draft: true,
      trash: true,
      limit: 1,
      req,
      locale: "es",
    });
    if (existing.totalDocs > 0) continue;

    const created = await payload.create({
      collection: "committee-pages",
      locale: "es",
      req,
      data: {
        ...storedCommitteePage(page.es, media),
        committee: committee.id,
        _status: "published",
      },
    });
    const stored = await payload.findByID({
      collection: "committee-pages",
      id: created.id,
      locale: "es",
      depth: 0,
      draft: true,
      req,
    });
    for (const locale of translations) {
      await payload.update({
        collection: "committee-pages",
        id: created.id,
        locale,
        req,
        data: {
          ...(withRowIds(
            storedCommitteePage(page[locale], media),
            stored,
          ) as ReturnType<typeof storedCommitteePage>),
          _status: "published",
        },
      });
    }
    payload.logger.info(
      `Seed: página «${page.es.title}» de ${committee.name} publicada en todos los idiomas`,
    );
  }
}
