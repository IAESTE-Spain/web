import type {
  CallToAction,
  CommitteePage,
  CommitteePageLink,
  CommitteePageSummary,
  CommitteeSection,
  CommitteeSitePage,
  SectionTone,
} from "../types";
import type { MapContext } from "./shared";
import type {
  Maybe,
  Relation,
  WireCommitteePage,
  WireCommitteePageRef,
  WireLink,
  WireSectionRow,
  WireSitePage,
  WireSlugs,
} from "./wire";
import { localizedPath } from "@/lib/routes";
import { mapSlugs } from "./collections";
import { mapHero, mapItems } from "./globals";
import { lexicalToBlocks } from "./lexical";
import { mapLink } from "./links";
import { isPopulated, mapMedia } from "./media";
import { compact, id, mapSeo, mapStats, str } from "./shared";

const tone = (value: Maybe<string>): SectionTone =>
  value === "navy" ? "navy" : "light";

/**
 * A committee page a menu or link points to, when it is one of the site's
 * published pages. A relation is not enough: drafts, pages in the trash and
 * other committees' pages can come back populated in a preview.
 */
function pageLink(
  page: Maybe<Relation<WireCommitteePageRef>>,
  ctx: MapContext,
): CommitteePageLink | undefined {
  if (page === null || page === undefined) return undefined;
  return ctx.pages?.get(String(isPopulated(page) ? page.id : page));
}

/** A section's link: a page of the site, a URL, or a committee page. */
function sectionLink(
  link: Maybe<WireLink>,
  ctx: MapContext,
): CallToAction | undefined {
  if (link?.type !== "committeePage") return mapLink(link);
  const label = str(link.label);
  const page = pageLink(link.committeePage, ctx);
  return label && page
    ? {
        label,
        href: localizedPath(ctx.locale, "/[slug]", { slug: page.slug }),
      }
    : undefined;
}

/** One section, or null when it has nothing to show or is unknown. */
function mapRow(
  row: WireSectionRow,
  index: number,
  ctx: MapContext,
): CommitteeSection | null {
  const rowId = str(row.id) ?? String(index);
  const heading = str(row.heading);
  const intro = str(row.intro);
  const media = (value: WireSectionRow["image"]) =>
    mapMedia(value, ctx.mediaOrigin);

  switch (row.blockType) {
    case "figures": {
      const facts = mapStats(row.stats);
      if (facts.length === 0) return null;
      return compact({ kind: "figures" as const, id: rowId, heading, facts });
    }
    case "upcomingEvents":
      return compact({ kind: "upcomingEvents" as const, id: rowId, heading });
    case "latestPosts":
      return compact({ kind: "latestPosts" as const, id: rowId, heading });
    case "experiences":
      return compact({
        kind: "experiences" as const,
        id: rowId,
        heading,
        intro,
      });
    case "team":
      return compact({ kind: "team" as const, id: rowId, heading, intro });
    case "contact":
      return compact({ kind: "contact" as const, id: rowId, heading });
    case "joinForm":
      return compact({ kind: "joinForm" as const, id: rowId, heading, intro });
    case "companyForm":
      return compact({
        kind: "companyForm" as const,
        id: rowId,
        heading,
        intro,
      });
    case "faq": {
      const questions = (row.questions ?? []).flatMap((entry, position) => {
        const question = str(entry.question);
        const answer = entry.answer
          ? lexicalToBlocks(entry.answer, ctx.mediaOrigin)
          : [];
        if (!question || answer.length === 0) return [];
        return [
          {
            id: str(entry.id) ?? `${rowId}-${String(position)}`,
            question,
            answer,
          },
        ];
      });
      if (questions.length === 0) return null;
      return compact({ kind: "faq" as const, id: rowId, heading, questions });
    }
    case "exchange": {
      if (!heading) return null;
      const label = str(row.linkLabel);
      return compact({
        kind: "exchange" as const,
        id: rowId,
        heading,
        intro,
        link: label ? { label, href: "/about" } : undefined,
      });
    }
    case "ctaBand":
      return compact({
        kind: "ctaBand" as const,
        id: rowId,
        heading,
        body: typeof row.body === "string" ? str(row.body) : undefined,
        button: sectionLink(row.button, ctx),
        image: media(row.image),
      });
    case "cards": {
      const items = mapItems(row.items);
      if (items.length === 0) return null;
      return compact({
        kind: "cards" as const,
        id: rowId,
        heading,
        intro,
        items,
      });
    }
    case "imageText": {
      const body =
        typeof row.body === "object"
          ? lexicalToBlocks(row.body, ctx.mediaOrigin)
          : [];
      const image = media(row.image);
      if (!heading && body.length === 0 && !image) return null;
      return compact({
        kind: "imageText" as const,
        id: rowId,
        heading,
        body,
        image,
        link: sectionLink(row.link, ctx),
        imageSide:
          row.imageSide === "left" ? ("left" as const) : ("right" as const),
        tone: tone(row.tone),
      });
    }
    case "carousel": {
      const images = (row.images ?? []).flatMap((entry) => {
        const image = media(entry.image);
        if (!image) return [];
        const caption = str(entry.caption) ?? image.caption;
        return [compact({ ...image, caption })];
      });
      if (images.length === 0) return null;
      return compact({
        kind: "carousel" as const,
        id: rowId,
        heading,
        intro,
        images,
        tone: tone(row.tone),
      });
    }
    case "logos": {
      const logos = (row.logos ?? []).flatMap((entry) => {
        const image = media(entry.image);
        if (!image) return [];
        return [
          compact({
            ...image,
            alt: str(entry.name) ?? image.alt,
            href: str(entry.url),
          }),
        ];
      });
      if (logos.length === 0) return null;
      return compact({
        kind: "logos" as const,
        id: rowId,
        heading,
        intro,
        logos,
      });
    }
    case "quote": {
      const quote = str(row.quote);
      if (!quote) return null;
      return compact({
        kind: "quote" as const,
        id: rowId,
        quote,
        name: str(row.name),
        role: str(row.role),
        photo: media(row.photo),
        tone: tone(row.tone),
      });
    }
    default:
      // A block from a newer CMS than this site knows.
      return null;
  }
}

export function mapSections(
  rows: Maybe<WireSectionRow[]>,
  ctx: MapContext,
): CommitteeSection[] {
  return (rows ?? []).flatMap((row, index) => mapRow(row, index, ctx) ?? []);
}

export function mapSitePage(
  wire: Maybe<WireSitePage>,
  ctx: MapContext,
): CommitteeSitePage {
  return {
    hero: mapHero(wire?.hero, ctx),
    sections: mapSections(wire?.sections, ctx),
  };
}

/** The menu's committee pages that are published on the site. */
export function mapMenu(
  menu: Maybe<Relation<WireCommitteePageRef>[]>,
  ctx: MapContext,
): CommitteePageLink[] {
  return (menu ?? []).flatMap((page) => pageLink(page, ctx) ?? []);
}

export function mapPageSummary(
  wire: WireCommitteePage,
  slugs: Maybe<WireSlugs>,
): CommitteePageSummary {
  // An untitled draft is previewed at its id.
  const slug = str(wire.slug) ?? id(wire.id);
  return {
    id: id(wire.id),
    title: str(wire.title) ?? "",
    slug,
    slugs: mapSlugs(slugs, slug),
    updatedAt: wire.updatedAt ?? wire.createdAt ?? "",
  };
}

/** Null for a page of any committee other than `committee`, the host's. */
export function mapCommitteePage(
  wire: WireCommitteePage,
  slugs: Maybe<WireSlugs>,
  ctx: MapContext,
  committee: string,
): CommitteePage | null {
  if (!isPopulated(wire.committee) || wire.committee.slug !== committee) {
    return null;
  }
  return compact({
    ...mapPageSummary(wire, slugs),
    ...mapSitePage(wire, ctx),
    seo: mapSeo(wire.seo, ctx),
  });
}
