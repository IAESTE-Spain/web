import type {
  CommitteeLogo,
  CommitteeSite,
  SiteScope,
  SiteSettings,
} from "../types";
import type { Query } from "./client";
import type { MapContext } from "./shared";
import type { WireCommittee, WireCommitteeSite } from "./wire";
import { mapCommittee } from "./collections";
import { isPopulated, mapMedia } from "./media";
import { mapMenu, mapSitePage } from "./sections";
import { compact, id, mapSeo, str } from "./shared";
import { mapSocials } from "./socials";

/** Collections whose documents belong to a committee or to the national office. */
export type ScopedCollection = "posts" | "experiences" | "events" | "team";

/**
 * Query parameters that keep a read to what a site shows. A committee site
 * shows its own documents. The national site shows its own documents and
 * the committee posts, events and experiences the national office ticked
 * for iaeste.es; a committee's team stays on its own site.
 */
export function scopeQuery(
  scope: SiteScope,
  collection: ScopedCollection,
): Query {
  if (scope.kind === "committee") {
    return { "where[committee.slug][equals]": scope.slug };
  }
  if (collection === "team") return { "where[committee][exists]": false };
  return {
    "where[or][0][committee][exists]": false,
    "where[or][1][alsoOnNational][equals]": true,
  };
}

function mapLogo(
  logo: WireCommittee["logo"],
  ctx: MapContext,
): CommitteeLogo | undefined {
  const variants = compact({
    onDark: mapMedia(logo?.onDark, ctx.mediaOrigin),
    onLight: mapMedia(logo?.onLight, ctx.mediaOrigin),
    icon: mapMedia(logo?.icon, ctx.mediaOrigin),
  });
  return Object.keys(variants).length > 0 ? variants : undefined;
}

/** A committee's site, or null when its committee cannot be shown. */
export function mapCommitteeSite(
  wire: WireCommitteeSite,
  ctx: MapContext,
): CommitteeSite | null {
  if (!isPopulated(wire.committee)) return null;
  const committee = mapCommittee(wire.committee, ctx);
  if (!committee) return null;

  return compact({
    id: id(wire.id),
    committee: compact({
      ...committee,
      description: str(wire.committee.description),
      socials: mapSocials(wire.committee.socials),
      logo: mapLogo(wire.committee.logo, ctx),
    }),
    home: mapSitePage(wire.home, ctx),
    about: mapSitePage(wire.about, ctx),
    join: mapSitePage(wire.join, ctx),
    menu: mapMenu(wire.menu, ctx),
    seo: mapSeo(wire.seo, ctx),
    updatedAt: wire.updatedAt ?? wire.createdAt ?? "",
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
    cookieBanner: national.cookieBanner,
    image: site.seo?.image ?? national.image,
  });
}
