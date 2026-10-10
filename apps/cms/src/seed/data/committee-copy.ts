/**
 * The shape of committee site and committee page copy in the seed: a hero
 * and sections in page order, as `src/fields/sections.ts` stores them, with
 * rich text as one string per paragraph and images by their key in
 * `../media.ts`.
 */

import type { ImageKey } from "../media";

export interface Link {
  label: string;
  type: "internal" | "external";
  page?: "join" | "companies";
  url?: string;
}

interface Item {
  title: string;
  description: string;
}

/** The value is the same in every language; only the label is translated. */
interface Stat {
  value: string;
  label: string;
}

type Tone = "light" | "navy";

/** Sections without text show what the site fetches, under its own heading. */
export type SectionCopy =
  | { blockType: "figures"; stats: Stat[] }
  | {
      blockType: "exchange";
      heading: string;
      intro: string;
      linkLabel: string;
    }
  | {
      blockType: "upcomingEvents" | "experiences" | "latestPosts" | "contact";
    }
  | { blockType: "team" | "joinForm"; heading: string; intro: string }
  | {
      blockType: "ctaBand";
      heading?: string;
      body?: string;
      button?: Link;
      image?: ImageKey;
    }
  | { blockType: "cards"; heading: string; intro: string; items: Item[] }
  | {
      blockType: "imageText";
      heading: string;
      body: string[];
      image?: ImageKey;
      imageSide?: "left" | "right";
      tone?: Tone;
    }
  | {
      blockType: "carousel";
      heading: string;
      images: { image: ImageKey; caption: string }[];
    }
  | {
      blockType: "logos";
      heading: string;
      logos: { image: ImageKey; name: string; url: string }[];
    }
  | {
      blockType: "quote";
      quote: string;
      name: string;
      role: string;
      photo?: ImageKey;
      tone?: Tone;
    };

export interface PageCopy {
  hero: {
    eyebrow?: string;
    heading: string;
    subheading: string;
    primaryCta?: Link;
    image?: ImageKey;
  };
  sections: SectionCopy[];
}
