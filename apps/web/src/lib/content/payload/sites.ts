import type {
  CommitteeSite,
  SiteScope,
  SiteSettings,
  StaticPage,
} from "../types";
import type { Query } from "./client";
import type { MapContext } from "./shared";
import type { WireCommitteeSite } from "./wire";
import { mapCommittee } from "./collections";
import { mapHome, mapStaticPage } from "./globals";
import { isPopulated } from "./media";
import { compact, id, mapSeo, str } from "./shared";
import { mapSocials } from "./socials";

/** Collections whose documents belong to a committee or to the national office. */
export type ScopedCollection = "posts" | "experiences" | "events" | "team";

/**
 * Query parameters that keep a read to what a site shows. A committee site
 * shows its own documents. The national site shows its own posts and team,
 * the committee posts the national office ticked, and every event and
 * experience, which carry their committee's name.
 */
export function scopeQuery(
  scope: SiteScope,
  collection: ScopedCollection,
): Query {
  if (scope.kind === "committee") {
    return { "where[committee.slug][equals]": scope.slug };
  }
  switch (collection) {
    case "posts":
      return {
        "where[or][0][committee][exists]": false,
        "where[or][1][alsoOnNational][equals]": true,
      };
    case "team":
      return { "where[committee][exists]": false };
    case "experiences":
    case "events":
      return {};
  }
}

/** The site's pages carry the site's date, not the empty one of a tab. */
function dated(page: StaticPage, updatedAt: string): StaticPage {
  return { ...page, updatedAt };
}

/** A committee's site, or null when its committee cannot be shown. */
export function mapCommitteeSite(
  wire: WireCommitteeSite,
  ctx: MapContext,
): CommitteeSite | null {
  if (!isPopulated(wire.committee)) return null;
  const committee = mapCommittee(wire.committee, ctx);
  if (!committee) return null;

  const seo = mapSeo(wire.seo, ctx);
  const updatedAt = wire.updatedAt ?? wire.createdAt ?? "";
  return compact({
    id: id(wire.id),
    committee: compact({
      ...committee,
      description: str(wire.committee.description),
      socials: mapSocials(wire.committee.socials),
    }),
    home: { ...mapHome(wire.home ?? {}, ctx), seo, updatedAt },
    about: dated(mapStaticPage("about", wire.about ?? {}, ctx), updatedAt),
    join: dated(mapStaticPage("get-involved", wire.join ?? {}, ctx), updatedAt),
    seo,
    updatedAt,
  });
}

/**
 * Settings for a committee's site: its name, contact and profiles, on top
 * of the national settings for everything a committee does not have (where
 * students apply, the legal name, the default image).
 */
export function committeeSettings(
  national: SiteSettings,
  site: CommitteeSite,
): SiteSettings {
  const { committee } = site;
  return compact({
    name: committee.name,
    // The national description speaks for the whole network, not one committee.
    description: committee.description ?? "",
    emails: { general: committee.email ?? national.emails.general },
    socials: committee.socials,
    applicationUrl: national.applicationUrl,
    footer: compact({
      about: committee.description,
      legalName: national.footer.legalName,
    }),
    image: site.seo?.image ?? national.image,
  });
}
