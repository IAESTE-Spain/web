import assert from "node:assert/strict";
import { describe, it } from "node:test";

import type { MapContext } from "./shared";
import {
  countryName,
  mapCommittee,
  mapEvent,
  mapExperience,
  mapFaq,
  mapPost,
  mapSlugs,
  mapTeamMember,
} from "./collections";

const es: MapContext = { locale: "es", mediaOrigin: "https://cms.test" };
const en: MapContext = { ...es, locale: "en" };

describe("mapSlugs", () => {
  it("falls back to the Spanish slug for untranslated documents", () => {
    assert.deepEqual(mapSlugs({ id: 1, slug: { es: "hola" } }, "x"), {
      es: "hola",
      en: "hola",
      ca: "hola",
    });
    assert.deepEqual(
      mapSlugs({ id: 1, slug: { es: "hola", en: "hello" } }, "x"),
      { es: "hola", en: "hello", ca: "hola" },
    );
    assert.deepEqual(mapSlugs(undefined, "fallback"), {
      es: "fallback",
      en: "fallback",
      ca: "fallback",
    });
  });
});

describe("mapPost", () => {
  it("maps tags, cover and dates", () => {
    const post = mapPost(
      {
        id: 12,
        slug: "hello",
        title: "Hello",
        excerpt: "Short",
        tags: [{ id: 1, name: "Guías" }, 2],
        publishedAt: "2026-09-01T00:00:00.000Z",
        updatedAt: "2026-09-02T00:00:00.000Z",
      },
      { id: 12, slug: { es: "hola", en: "hello" } },
      en,
    );
    assert.equal(post.id, "12");
    assert.deepEqual(post.slugs, { es: "hola", en: "hello", ca: "hola" });
    assert.deepEqual(post.tags, ["Guías"]);
    assert.equal(post.publishedAt, "2026-09-01T00:00:00.000Z");
    assert.deepEqual(post.body, []);
  });
});

describe("mapExperience", () => {
  it("names the country in the page's language", () => {
    const wire = {
      id: 3,
      slug: "ana",
      title: "Ana en Berlín",
      studentName: "Ana",
      degree: "Química",
      country: "DE",
      quote: "Increíble",
      committee: { id: 1, slug: "valencia", name: "IAESTE Valencia" },
    };
    const spanish = mapExperience(wire, undefined, es);
    assert.equal(spanish.country, "Alemania");
    assert.equal(spanish.countryCode, "DE");
    assert.equal(spanish.committeeSlug, "valencia");
    assert.equal(spanish.excerpt, "Increíble");
    assert.equal(spanish.role, undefined);
    assert.equal(
      mapExperience({ ...wire, role: "Prácticas en Berlín" }, undefined, es)
        .role,
      "Prácticas en Berlín",
    );
    assert.equal(mapExperience(wire, undefined, en).country, "Germany");
  });

  it("uses the SEO description as the summary when there is one", () => {
    const doc = mapExperience(
      { id: 3, quote: "Q", seo: { description: "Summary" } },
      undefined,
      es,
    );
    assert.equal(doc.excerpt, "Summary");
    assert.equal(doc.slug, "3");
  });

  it("takes a story for an internship unless it says volunteering", () => {
    const kind = (value?: string) =>
      mapExperience({ id: 3, kind: value }, undefined, es).kind;
    assert.equal(kind("volunteer"), "volunteer");
    assert.equal(kind(), "internship");
  });

  it("accepts lower-case codes", () => {
    assert.equal(countryName("fr", "es"), "Francia");
  });
});

describe("mapEvent", () => {
  it("names online events and in-person venues", () => {
    const online = mapEvent(
      {
        id: 1,
        startsAt: "2026-10-01T16:00:00.000Z",
        location: { online: true },
      },
      undefined,
      es,
    );
    assert.equal(online.place, "En línea");
    assert.equal(online.online, true);

    const venue = mapEvent(
      {
        id: 2,
        startsAt: "2026-10-01T16:00:00.000Z",
        location: { online: false, name: "Aula 1", city: "Lleida" },
      },
      undefined,
      en,
    );
    assert.equal(venue.place, "Aula 1");
    assert.equal(venue.city, "Lleida");
    assert.equal(venue.online, undefined);
  });
});

describe("mapCommittee", () => {
  it("maps location, universities and region names", () => {
    const committee = mapCommittee(
      {
        id: 5,
        name: "IAESTE Lleida",
        slug: "lleida",
        city: "Lleida",
        region: "cataluna",
        active: true,
        location: { latitude: 41.6, longitude: 0.62 },
        universities: [{ name: "Universitat de Lleida" }, { name: "" }],
        socials: [{ platform: "instagram", url: "https://instagram.com/x" }],
      },
      en,
    );
    assert.deepEqual(committee, {
      id: "5",
      slug: "lleida",
      name: "IAESTE Lleida",
      city: "Lleida",
      region: "Catalonia",
      universities: ["Universitat de Lleida"],
      lat: 41.6,
      lng: 0.62,
      instagram: "https://instagram.com/x",
      active: true,
    });
  });

  it("leaves out committees without a position", () => {
    assert.equal(mapCommittee({ id: 1, city: "Vigo" }, es), null);
  });
});

describe("mapFaq", () => {
  it("keeps known categories only", () => {
    assert.equal(
      mapFaq({ id: 1, question: "¿Qué?", category: "general" }, es)?.category,
      "general",
    );
    assert.equal(
      mapFaq({ id: 1, question: "¿Qué?", category: "otra" }, es),
      null,
    );
  });
});

describe("mapTeamMember", () => {
  it("needs a name and leaves out empty optional fields", () => {
    assert.equal(mapTeamMember({ id: 1, name: " " }, es), null);
    assert.deepEqual(
      mapTeamMember({ id: 2, name: "Ana", role: null, linkedin: "" }, es),
      { id: "2", name: "Ana", role: "" },
    );
    assert.deepEqual(
      mapTeamMember(
        {
          id: 3,
          name: "Luis",
          role: "Presidente",
          linkedin: "https://linkedin.com/in/luis",
          photo: {
            id: 9,
            alt: "Luis",
            url: "/api/media/file/luis.jpg",
            width: 600,
            height: 600,
          },
        },
        es,
      ),
      {
        id: "3",
        name: "Luis",
        role: "Presidente",
        photo: {
          url: "https://cms.test/api/media/file/luis.jpg",
          width: 600,
          height: 600,
          alt: "Luis",
        },
        linkedin: "https://linkedin.com/in/luis",
      },
    );
  });
});
