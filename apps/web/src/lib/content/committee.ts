/**
 * Committee sites and committee pages, built from the sections a committee
 * picks in the CMS (`apps/cms/src/fields/sections.ts`): which sections a page
 * has, in which order, and for some a light or navy background. Blocks that
 * list posts, events, experiences or the team carry only their heading; the
 * site fetches the documents.
 */
import type {
  BaseDocument,
  CallToAction,
  CommitteeSite,
  Fact,
  FaqItem,
  HeroContent,
  HomePage,
  ListItem,
  Media,
  RichText,
  StaticPage,
} from "./types";

/** The background of a content section: paper, or a navy night band. */
export type SectionTone = "light" | "navy";

type Row<Kind extends string, Fields> = { kind: Kind; id: string } & Fields;

/** An empty `heading` means the site's own for that block. */
interface OwnHeading {
  heading?: string;
}

/** A question written in a committee's FAQ section. */
export type SectionQuestion = Pick<FaqItem, "id" | "question" | "answer">;

/** A logo, linked to the organisation's site when it has one. */
export type LinkedLogo = Media & { href?: string };

/** One section of a committee page, in page order. */
export type CommitteeSection =
  | Row<"figures", OwnHeading & { facts: Fact[] }>
  | Row<"upcomingEvents", OwnHeading>
  | Row<"latestPosts", OwnHeading>
  | Row<"experiences", OwnHeading & { intro?: string }>
  | Row<"team", OwnHeading & { intro?: string }>
  | Row<"contact", OwnHeading>
  | Row<"joinForm", OwnHeading & { intro?: string }>
  /** The company contact form; its leads go to the committee. */
  | Row<"companyForm", OwnHeading & { intro?: string }>
  | Row<"faq", OwnHeading & { questions: SectionQuestion[] }>
  | Row<"exchange", { heading: string; intro?: string; link?: CallToAction }>
  /** Without a heading, the closing ask to join the committee. */
  | Row<
      "ctaBand",
      OwnHeading & { body?: string; button?: CallToAction; image?: Media }
    >
  | Row<"cards", OwnHeading & { intro?: string; items: ListItem[] }>
  | Row<
      "imageText",
      OwnHeading & {
        body: RichText;
        image?: Media;
        link?: CallToAction;
        imageSide: "left" | "right";
        tone: SectionTone;
      }
    >
  /** Each image's `caption` is the one written for the carousel. */
  | Row<
      "carousel",
      OwnHeading & { intro?: string; images: Media[]; tone: SectionTone }
    >
  | Row<"logos", OwnHeading & { intro?: string; logos: LinkedLogo[] }>
  | Row<
      "quote",
      {
        quote: string;
        name?: string;
        role?: string;
        photo?: Media;
        tone: SectionTone;
      }
    >;

/** Home, about and join on a committee's site, and each committee page. */
export interface CommitteeSitePage {
  hero: HeroContent;
  sections: CommitteeSection[];
}

/** A committee page as a menu links to it. */
export interface CommitteePageLink {
  /** Also the link's label. */
  title: string;
  slug: string;
}

export type CommitteePageSummary = CommitteePageLink &
  Pick<BaseDocument, "id" | "slugs" | "updatedAt">;

/** A committee's own page, at `/<slug>` or `/<locale>/<slug>` on its site. */
export interface CommitteePage
  extends BaseDocument, CommitteeSitePage, CommitteePageLink {}

/**
 * A committee's home as the national home's shape, for what reads only its
 * hero, title and SEO (metadata, social cards). The page itself renders
 * `CommitteeSite.home`.
 */
export function committeeHome(site: CommitteeSite): HomePage {
  return {
    hero: site.home.hero,
    facts: [],
    audiences: { items: [] },
    ...(site.seo ? { seo: site.seo } : {}),
    updatedAt: site.updatedAt,
  };
}

/** A committee's about or join page as a fixed page's shape; see `committeeHome`. */
export function committeeStaticPage(
  site: CommitteeSite,
  key: "about" | "get-involved",
): StaticPage {
  const { hero } = key === "about" ? site.about : site.join;
  return {
    key,
    ...(hero.eyebrow ? { eyebrow: hero.eyebrow } : {}),
    title: hero.title,
    lead: hero.lead ?? "",
    ...(hero.image ? { heroImage: hero.image } : {}),
    sections: [],
    updatedAt: site.updatedAt,
  };
}
