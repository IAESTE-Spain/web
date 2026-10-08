import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { slugify } from "../../lib/slugify";
import { committeeSites } from "./committee-sites";
import { committees } from "./committees";
import { experiences } from "./experiences";
import { faqs } from "./faq";
import { pagesEn } from "./pages-en";
import { pagesEs } from "./pages-es";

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
      assert.deepEqual(figures(pagesEn[slug]), figures(pagesEs[slug]), slug);
    }
  });

  it("has an English question for every Spanish one", () => {
    for (const faq of faqs) {
      assert.ok(faq.question.en && faq.answer.en.length > 0, faq.question.es);
    }
  });
});

describe("experience seed data", () => {
  it("has an English text, quote and role for every story", () => {
    for (const experience of experiences) {
      assert.ok(experience.role.en, experience.studentName);
      assert.ok(experience.quote.en.length <= 240, experience.studentName);
      assert.equal(
        experience.body.en.length,
        experience.body.es.length,
        experience.studentName,
      );
    }
  });

  it("names no current office holder", () => {
    const text = JSON.stringify(experiences).toLowerCase();
    assert.ok(!text.includes("presidenta"));
    assert.ok(!text.includes("president "));
  });
});

describe("committee site seed data", () => {
  it("belongs to a seeded, active committee", () => {
    for (const site of committeeSites) {
      const committee = committees.find((c) => c.slug === site.committeeSlug);
      assert.ok(committee?.active, site.committeeSlug);
    }
  });

  it("has the same rows and paragraphs in both languages", () => {
    for (const { committeeSlug, es, en } of committeeSites) {
      assert.equal(
        en.join.volunteer.items.length,
        es.join.volunteer.items.length,
        committeeSlug,
      );
      assert.equal(
        en.about.whoWeAre.body.length,
        es.about.whoWeAre.body.length,
        committeeSlug,
      );
    }
  });
});
