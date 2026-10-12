/**
 * The shape of committee site and committee page copy: a hero and sections
 * in page order, as the CMS's `src/fields/sections.ts` stores them, with
 * rich text as one string per paragraph and images by their key in
 * `images.ts`.
 */

import type { ImageKey } from "./images";
import { paragraphs } from "./rich-text";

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

/**
 * A page's copy as the CMS stores it: rich text built and each image key
 * swapped for what `image` returns, an upload's id in the CMS seed and the
 * media document in the web fixtures. Translations leave optional images
 * unnamed, so they keep the Spanish ones.
 */
export function sitePage<T>(copy: PageCopy, image: (key: ImageKey) => T) {
  const optional = (key: ImageKey | undefined) =>
    key ? image(key) : undefined;
  return {
    hero: { ...copy.hero, image: optional(copy.hero.image) },
    sections: copy.sections.map((section) => {
      switch (section.blockType) {
        case "imageText":
          return {
            ...section,
            body: paragraphs(...section.body),
            image: optional(section.image),
          };
        case "ctaBand":
          return { ...section, image: optional(section.image) };
        case "carousel":
          return {
            ...section,
            images: section.images.map((row) => ({
              ...row,
              image: image(row.image),
            })),
          };
        case "logos":
          return {
            ...section,
            logos: section.logos.map((row) => ({
              ...row,
              image: image(row.image),
            })),
          };
        case "quote":
          return { ...section, photo: optional(section.photo) };
        default:
          return section;
      }
    }),
  };
}
