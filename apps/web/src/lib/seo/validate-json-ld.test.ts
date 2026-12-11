import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { NATIONAL_SITE } from "@iaeste/validators/site";

import { contentFor } from "@/lib/content";
import { SITE_AUTHOR } from "@/lib/site-author";
import { nationalSite } from "@/lib/sites/registry";
import {
  articleJsonLd,
  eventJsonLd,
  faqJsonLd,
  organizationJsonLd,
  websiteJsonLd,
} from "./json-ld";
import { jsonLdTypes, validateJsonLd } from "./validate-json-ld";

const content = contentFor(NATIONAL_SITE);

describe("the site's JSON-LD", () => {
  it("is valid for every fixture document", async () => {
    const [settings, experiences, posts, events, faqs] = await Promise.all([
      content.getSiteSettings("es"),
      content.listExperiences("es"),
      content.listPosts("es"),
      content.listEvents("es"),
      content.listFaqs("es"),
    ]);
    const organization = [
      organizationJsonLd(settings, nationalSite, "es"),
      websiteJsonLd(nationalSite, "es"),
    ];
    assert.ok(experiences.length > 0 && posts.length > 0 && events.length > 0);

    for (const doc of [...experiences, ...posts]) {
      const blocks = [
        articleJsonLd(doc, `/es/x/${doc.slug}`, "es", NATIONAL_SITE),
        organization,
      ];
      assert.deepEqual(validateJsonLd(blocks), [], doc.slug);
    }
    for (const event of events) {
      const blocks = [
        eventJsonLd(event, `/es/eventos/${event.slug}`, "es", NATIONAL_SITE),
        organization,
      ];
      assert.deepEqual(validateJsonLd(blocks), [], event.slug);
    }
    assert.deepEqual(validateJsonLd([faqJsonLd(faqs), organization]), []);
    assert.deepEqual(jsonLdTypes([faqJsonLd(faqs), organization]), [
      "FAQPage",
      "NGO",
      "WebSite",
    ]);
  });
});

describe("validateJsonLd", () => {
  it("reports missing context, fields and dangling references", () => {
    const errors = validateJsonLd([
      {
        "@type": "Article",
        headline: "A title",
        datePublished: "yesterday",
        image: "/relative.jpg",
        mainEntityOfPage: "https://iaeste.test/es/blog/a",
        author: { "@id": "https://iaeste.test/#organization" },
        publisher: { "@id": "https://iaeste.test/#organization" },
      },
    ]);
    assert.deepEqual(errors, [
      'every block needs "@context": "https://schema.org"',
      "Article: datePublished must be an ISO 8601 date",
      "Article: image must be an absolute URL",
      "Article: author refers to https://iaeste.test/#organization, which is not on the page",
      "Article: publisher refers to https://iaeste.test/#organization, which is not on the page",
    ]);
  });

  it("requires an answer for every question", () => {
    const errors = validateJsonLd([
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          { "@type": "Question", name: "Why?" },
          {
            "@type": "Question",
            name: "How?",
            acceptedAnswer: { "@type": "Answer", text: "Like this." },
          },
        ],
      },
    ]);
    assert.deepEqual(errors, [
      "FAQPage: mainEntity[0].acceptedAnswer needs an Answer with text",
    ]);
  });

  it("requires a place or a virtual location for events", () => {
    const errors = validateJsonLd([
      {
        "@context": "https://schema.org",
        "@type": "Event",
        name: "Info session",
        startDate: "2026-10-15T16:00:00.000Z",
        location: { "@type": "Place", name: "Aula 1" },
        organizer: { "@type": "Organization", name: "IAESTE Spain" },
      },
    ]);
    assert.deepEqual(errors, ["Event: location.address is missing"]);
  });
});

describe("a committee site's JSON-LD", () => {
  it("is its own NGO, part of IAESTE Spain, on its own host", async () => {
    const settings = await contentFor("lleida").getSiteSettings("es");
    const site = {
      kind: "committee",
      key: "lleida",
      name: "IAESTE LC Lleida",
    } as const;
    const organization = organizationJsonLd(settings, site, "es");
    const website = websiteJsonLd(site, "es");
    assert.deepEqual(validateJsonLd([organization, website]), []);
    assert.equal(website.name, "IAESTE LC Lleida");
    assert.equal(organization.name, "IAESTE LC Lleida");
    assert.match(String(organization.url), /\/\/lleida\./);
    const parent = organization.parentOrganization as { name: string };
    assert.equal(parent.name, "IAESTE España");
  });
});

describe("the WebSite JSON-LD", () => {
  it("credits the site's author on the national and committee sites", () => {
    const committee = {
      kind: "committee",
      key: "lleida",
      name: "IAESTE LC Lleida",
    } as const;
    for (const site of [nationalSite, committee]) {
      const creator = websiteJsonLd(site, "es").creator as Record<
        string,
        unknown
      >;
      assert.equal(creator["@id"], SITE_AUTHOR.id);
      assert.equal(creator.url, SITE_AUTHOR.url);
    }
  });
});
