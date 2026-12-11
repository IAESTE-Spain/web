import assert from "node:assert/strict";
import { existsSync, readdirSync } from "node:fs";
import { describe, it } from "node:test";

import type { PageCopy } from "@iaeste/content-seed/committee-copy";
import { committeeEvents } from "@iaeste/content-seed/committee-events";
import { committeeExperiences } from "@iaeste/content-seed/committee-experiences";
import { committeePages } from "@iaeste/content-seed/committee-pages";
import { committeePosts } from "@iaeste/content-seed/committee-posts";
import { committeeSites } from "@iaeste/content-seed/committee-sites";
import { committees } from "@iaeste/content-seed/committees";
import { experiences } from "@iaeste/content-seed/experiences";
import { faqs } from "@iaeste/content-seed/faq";
import { IMAGES } from "@iaeste/content-seed/images";
import { internStories } from "@iaeste/content-seed/intern-stories";
import { pagesCa } from "@iaeste/content-seed/pages-ca";
import { pagesEn } from "@iaeste/content-seed/pages-en";
import { pagesEs } from "@iaeste/content-seed/pages-es";
import { posts } from "@iaeste/content-seed/posts";
import { reservedPageSlugs } from "@iaeste/validators/routes";

import { COUNTRY_CODES } from "../fields/country";
import { isValidSlug, slugify } from "../lib/slugify";
import { translations } from "./localize";

describe("committee seed data", () => {
  it("uses the slug the admin would generate from the city", () => {
    for (const committee of committees) {
      assert.equal(committee.slug, slugify(committee.city), committee.name);
    }
  });

  it("has one entry per city", () => {
    const cities = committees.map((committee) => committee.city);
    assert.equal(new Set(cities).size, cities.length);
  });

  it("places every committee in Spain with four-decimal coordinates", () => {
    for (const { name, location } of committees) {
      assert.ok(location.latitude >= 27 && location.latitude <= 44, name);
      assert.ok(location.longitude >= -19 && location.longitude <= 5, name);
      for (const value of [location.latitude, location.longitude]) {
        assert.equal(Math.round(value * 1e4) / 1e4, value, name);
      }
    }
  });

  it("gives every active committee a way to get in touch", () => {
    for (const committee of committees.filter((c) => c.active)) {
      const channels = [committee.email, committee.website].filter(Boolean);
      assert.ok(
        channels.length > 0 || (committee.socials?.length ?? 0) > 0,
        committee.name,
      );
    }
  });
});

describe("page seed data", () => {
  it("keeps figures identical across languages, since they are not localised", () => {
    const figures = (page: object) =>
      "stats" in page && Array.isArray(page.stats)
        ? page.stats.map((stat: { value: string }) => stat.value)
        : undefined;
    for (const slug of Object.keys(pagesEs) as (keyof typeof pagesEs)[]) {
      for (const translated of [pagesEn, pagesCa]) {
        assert.deepEqual(
          figures(translated[slug]),
          figures(pagesEs[slug]),
          slug,
        );
      }
    }
  });

  it("fits every search title and description in its CMS field", () => {
    const pages = [pagesEs, pagesEn, pagesCa].flatMap((copy) =>
      Object.values(copy),
    );
    const texts = [
      ...pages.flatMap((page) => ("seo" in page ? [page.seo] : [])),
      ...posts.flatMap((post) => Object.values(post.seo)),
    ];
    for (const { title, description } of texts) {
      assert.ok(title.length <= 70, title);
      assert.ok(description.length <= 200, description);
    }
  });

  it("names every image exactly as its file, letter case included", () => {
    const files = readdirSync(
      new URL("../../../web/public/images/", import.meta.url),
    );
    for (const { filename } of Object.values(IMAGES)) {
      assert.ok(files.includes(filename), filename);
    }
  });

  it("translates every question, paragraph for paragraph", () => {
    for (const faq of faqs) {
      for (const locale of translations) {
        assert.ok(faq.question[locale], faq.question.es);
        assert.equal(
          faq.answer[locale].length,
          faq.answer.es.length,
          faq.question.es,
        );
      }
    }
  });
});

describe("post seed data", () => {
  /** Each block's kind, with the links in it or how many items it lists. */
  const shape = (blocks: (typeof posts)[number]["body"]["es"]) =>
    blocks.map((block) => {
      if (typeof block === "string") return "p";
      if (Array.isArray(block)) {
        return block.filter((part) => typeof part !== "string").length;
      }
      return "ul" in block ? `ul ${String(block.ul.length)}` : "h2";
    });

  it("has the same blocks and links in every language", () => {
    for (const post of posts) {
      for (const locale of translations) {
        assert.deepEqual(
          shape(post.body[locale]),
          shape(post.body.es),
          `${post.slug.es} ${locale}`,
        );
      }
    }
  });

  it("gives every post a valid slug no other post has, in every language", () => {
    for (const locale of ["es", ...translations] as const) {
      const slugs = posts.map((post) => post.slug[locale]);
      for (const slug of slugs) assert.ok(isValidSlug(slug), slug);
      assert.equal(new Set(slugs).size, slugs.length, locale);
    }
  });
});

describe("experience seed data", () => {
  it("has a translated text, quote and role for every story", () => {
    for (const experience of [...experiences, ...internStories]) {
      for (const locale of translations) {
        assert.ok(experience.role[locale], experience.studentName);
        assert.ok(
          experience.quote[locale].length <= 240,
          experience.studentName,
        );
        assert.equal(
          experience.body[locale].length,
          experience.body.es.length,
          experience.studentName,
        );
      }
    }
  });

  it("names no current office holder", () => {
    const text = JSON.stringify(experiences).toLowerCase();
    assert.ok(!text.includes("presidenta"));
    assert.ok(!text.includes("president "));
  });

  it("gives every story a valid slug no other story has, in every language", () => {
    const all = [...experiences, ...committeeExperiences, ...internStories];
    for (const locale of ["es", ...translations] as const) {
      const slugs = all.map((experience) => experience.slug[locale]);
      for (const slug of slugs) assert.ok(isValidSlug(slug), slug);
      assert.equal(new Set(slugs).size, slugs.length, locale);
    }
  });

  it("fits every excerpt in the SEO description and every quote in its field", () => {
    const all = [...experiences, ...committeeExperiences, ...internStories];
    for (const experience of all) {
      for (const locale of ["es", ...translations] as const) {
        // The seed writes the excerpt into seo.description, capped at 200.
        assert.ok(experience.excerpt[locale].length <= 200, experience.slug.es);
        assert.ok(experience.quote[locale].length <= 240, experience.slug.es);
      }
    }
  });

  it("places every internship in a country the CMS lists", () => {
    for (const story of internStories) {
      assert.ok(COUNTRY_CODES.includes(story.country), story.source);
    }
  });

  it("has every story's photo in the web app's images", () => {
    for (const story of internStories) {
      const file = new URL(
        `../../../web/public/images/${story.photo.filename}`,
        import.meta.url,
      );
      assert.ok(existsSync(file), story.photo.filename);
    }
  });
});

/**
 * What a translation must share with the Spanish copy: the sections in the
 * same order, as many paragraphs, cards and figures in each, and the same
 * figures, which are not localised.
 */
function sectionShapes(page: PageCopy) {
  return page.sections.map((section) => {
    switch (section.blockType) {
      case "figures":
        return [section.blockType, section.stats.map((stat) => stat.value)];
      case "imageText":
        return [section.blockType, section.body.length];
      case "cards":
        return [section.blockType, section.items.length];
      case "carousel":
        return [section.blockType, section.images.length];
      case "logos":
        return [section.blockType, section.logos.map((logo) => logo.url)];
      default:
        return [section.blockType];
    }
  });
}

describe("committee site seed data", () => {
  it("belongs to a seeded, active committee", () => {
    for (const { committeeSlug } of [...committeeSites, ...committeePages]) {
      const committee = committees.find((c) => c.slug === committeeSlug);
      assert.ok(committee?.active, committeeSlug);
    }
  });

  it("has the same sections, rows and paragraphs in every language", () => {
    for (const site of committeeSites) {
      for (const locale of translations) {
        for (const page of ["home", "about", "join"] as const) {
          assert.deepEqual(
            sectionShapes(site[locale][page]),
            sectionShapes(site.es[page]),
            `${site.committeeSlug} ${page} ${locale}`,
          );
        }
      }
    }
    for (const page of committeePages) {
      for (const locale of translations) {
        assert.deepEqual(
          sectionShapes(page[locale]),
          sectionShapes(page.es),
          `${page.es.slug} ${locale}`,
        );
      }
    }
  });

  it("gives committee pages slugs the site does not use itself", () => {
    for (const page of committeePages) {
      for (const locale of ["es", ...translations] as const) {
        const { slug } = page[locale];
        assert.equal(slugify(slug), slug);
        assert.ok(!reservedPageSlugs.has(slug), slug);
      }
    }
  });
});

describe("committee posts, events and testimonials", () => {
  const content = [
    ...committeePosts.map((post) => ({
      slug: post.committeeSlug,
      name: post.title.es,
      body: post.body,
    })),
    ...committeeEvents.map((event) => ({
      slug: event.committeeSlug,
      name: event.title.es,
      body: event.body,
    })),
    ...committeeExperiences.map((experience) => ({
      slug: experience.committeeSlug,
      name: experience.studentName,
      body: experience.body,
    })),
  ];

  it("belongs to a seeded, active committee", () => {
    for (const { slug, name } of content) {
      const committee = committees.find((c) => c.slug === slug);
      assert.ok(committee?.active, name);
    }
  });

  it("has the same blocks in every language", () => {
    for (const { name, body } of content) {
      for (const locale of translations) {
        assert.equal(body[locale].length, body.es.length, name);
      }
    }
  });

  it("keeps quotes short enough for the cards", () => {
    for (const experience of committeeExperiences) {
      for (const locale of translations) {
        assert.ok(
          experience.quote[locale].length <= 240,
          experience.studentName,
        );
      }
    }
  });
});
