import assert from "node:assert/strict";
import { describe, it } from "node:test";
import type { TextFieldSingleValidation } from "payload";

import { committeePageSlug } from "./committee-page-slug";

type Options = Parameters<TextFieldSingleValidation>[1];

/**
 * Options for validating the Spanish slug of page 1 of committee 7, whose
 * latest draft has the slugs `stored`, where the lookup of other pages finds
 * `found`. The database side is covered by the access suite in
 * `../access/integration/committee-pages.ts`.
 */
function setup(found: number[] = [], stored: Record<string, string> = {}) {
  const queries: { where?: unknown }[] = [];
  const req = {
    locale: "es",
    t: (key: string) => key,
    payload: {
      findByID: () => Promise.resolve({ id: 1, slug: stored }),
      find: (args: { where?: unknown }) => {
        queries.push(args);
        return Promise.resolve({ docs: found.map((id) => ({ id })) });
      },
    },
  };
  const options = { id: 1, data: { committee: 7 }, req } as unknown as Options;
  return { queries, options };
}

describe("committee page slugs", () => {
  it("refuses the site's own paths in every language", async () => {
    for (const slug of ["empresas", "companies", "empreses", "blog", "faq"]) {
      const { queries, options } = setup();
      assert.equal(typeof (await committeePageSlug(slug, options)), "string");
      assert.equal(queries.length, 0, slug);
    }
  });

  it("looks for the slug in every language among the committee's other pages", async () => {
    const { queries, options } = setup();
    assert.equal(await committeePageSlug("host-an-intern", options), true);
    assert.deepEqual(queries[0]?.where, {
      and: [
        { committee: { equals: 7 } },
        {
          or: [
            { "slug.es": { equals: "host-an-intern" } },
            { "slug.en": { equals: "host-an-intern" } },
            { "slug.ca": { equals: "host-an-intern" } },
          ],
        },
        { id: { not_equals: 1 } },
      ],
    });
  });

  it("also checks the slugs the page has in the other languages", async () => {
    const reserved = setup([], { es: "practicas", en: "companies" });
    const message = await committeePageSlug("practicas", reserved.options);
    assert.match(String(message), /inglés \(«companies»\)/);

    const { queries, options } = setup([], {
      es: "practicas",
      en: "internships",
      ca: "practicas",
    });
    assert.equal(await committeePageSlug("practicas-nuevas", options), true);
    const searched = queries.map(
      (query) =>
        (query.where as { and: { or?: Record<string, unknown>[] }[] }).and[1]
          ?.or?.[0],
    );
    assert.deepEqual(searched, [
      { "slug.es": { equals: "practicas-nuevas" } },
      { "slug.es": { equals: "internships" } },
      { "slug.es": { equals: "practicas" } },
    ]);
  });

  it("refuses a slug another page of the committee uses", async () => {
    const { options } = setup([2]);
    assert.equal(
      typeof (await committeePageSlug("host-an-intern", options)),
      "string",
    );
  });

  it("waits for the save to query the database", async () => {
    const { queries, options } = setup([2]);
    const onChange = { ...options, event: "onChange" } as const;
    assert.equal(await committeePageSlug("host-an-intern", onChange), true);
    assert.equal(queries.length, 0);
  });
});
