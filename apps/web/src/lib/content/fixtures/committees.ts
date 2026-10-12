import type { CommitteeSeed } from "@iaeste/content-seed/committees";
import { committees } from "@iaeste/content-seed/committees";
import { defaultLocale } from "@iaeste/validators/locale";

import type { WireCommittee } from "../payload/wire";
import type { Committee, CommitteeRef, Locale } from "../types";
import { mapCommittee } from "../payload/collections";
import { fixtureContext, wireImage } from "./media";

/** A seed committee as the CMS returns it in `locale`, logo included. */
export function wireCommittee(
  seed: CommitteeSeed,
  locale: Locale,
): WireCommittee {
  const { translations, logo, ...fields } = seed;
  const translated =
    locale === defaultLocale ? undefined : translations?.[locale];
  return {
    ...fields,
    id: `lc-${seed.slug}`,
    description: translated?.description ?? seed.description,
    logo: logo && {
      onDark: wireImage(logo.onDark, locale),
      onLight: wireImage(logo.onLight, locale),
      icon: wireImage(logo.icon, locale),
    },
  };
}

/** Every seed committee, inactive ones too, as the Payload source maps them. */
export function committeesFor(locale: Locale): Committee[] {
  return committees.flatMap(
    (seed) =>
      mapCommittee(wireCommittee(seed, locale), fixtureContext(locale)) ?? [],
  );
}

export function seedCommittee(slug: string): CommitteeSeed {
  const committee = committees.find((entry) => entry.slug === slug);
  if (!committee) throw new Error(`No committee in the seed: ${slug}`);
  return committee;
}

/** The committee a document belongs to. */
export function committeeRef(slug: string): CommitteeRef {
  const { name } = seedCommittee(slug);
  return { slug, name };
}
