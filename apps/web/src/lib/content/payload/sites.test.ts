import assert from "node:assert/strict";
import { describe, it } from "node:test";

import type { SiteSettings } from "../types";
import type { WireCommitteeSite } from "./wire";
import { committeeSettings, mapCommitteeSite, scopeQuery } from "./sites";

const ctx = { locale: "es" as const, mediaOrigin: "https://cms.test" };

const wire: WireCommitteeSite = {
  id: 7,
  enabled: true,
  updatedAt: "2026-10-08T10:00:00.000Z",
  committee: {
    id: 3,
    name: "IAESTE LC Lleida",
    slug: "lleida",
    city: "Lleida",
    region: "cataluna",
    active: true,
    location: { latitude: 41.6, longitude: 0.62 },
    universities: [{ name: "Universitat de Lleida" }],
    email: "iaeste@udl.cat",
    description: "El comité de la Universitat de Lleida.",
    socials: [
      {
        platform: "instagram",
        url: "https://www.instagram.com/iaeste.lleida/",
      },
      { platform: "myspace", url: "https://example.com/x" },
    ],
  },
  home: { hero: { heading: "Prácticas desde Lleida" } },
  about: { hero: { heading: "Quiénes somos" } },
  join: {
    hero: { heading: "Únete" },
    form: { heading: "Apúntate", intro: "Te escribimos." },
  },
  seo: { description: "IAESTE en Lleida." },
};

describe("scopeQuery", () => {
  it("keeps a committee site to its own documents", () => {
    for (const collection of [
      "posts",
      "events",
      "experiences",
      "team",
    ] as const) {
      assert.deepEqual(
        scopeQuery({ kind: "committee", slug: "lleida" }, collection),
        { "where[committee.slug][equals]": "lleida" },
      );
    }
  });

  it("shows national posts and team plus ticked committee posts nationally", () => {
    const national = { kind: "national" } as const;
    assert.deepEqual(scopeQuery(national, "posts"), {
      "where[or][0][committee][exists]": false,
      "where[or][1][alsoOnNational][equals]": true,
    });
    assert.deepEqual(scopeQuery(national, "team"), {
      "where[committee][exists]": false,
    });
    assert.deepEqual(scopeQuery(national, "events"), {});
    assert.deepEqual(scopeQuery(national, "experiences"), {});
  });
});

describe("mapCommitteeSite", () => {
  it("maps the committee and its three pages", () => {
    const site = mapCommitteeSite(wire, ctx);
    assert.ok(site);
    assert.equal(site.id, "7");
    assert.equal(site.committee.slug, "lleida");
    assert.equal(
      site.committee.description,
      "El comité de la Universitat de Lleida.",
    );
    assert.deepEqual(
      site.committee.socials.map((social) => social.network),
      ["instagram"],
    );
    assert.equal(site.home.hero.title, "Prácticas desde Lleida");
    assert.equal(site.home.seo?.description, "IAESTE en Lleida.");
    assert.equal(site.about.key, "about");
    assert.equal(site.join.key, "get-involved");
    assert.deepEqual(site.join.form, {
      title: "Apúntate",
      lead: "Te escribimos.",
    });
    assert.equal(site.join.updatedAt, "2026-10-08T10:00:00.000Z");
  });

  it("is null when the committee did not come back populated", () => {
    assert.equal(mapCommitteeSite({ ...wire, committee: 3 }, ctx), null);
  });
});

describe("committeeSettings", () => {
  it("takes the committee's contact and keeps the national rest", () => {
    const site = mapCommitteeSite(wire, ctx);
    assert.ok(site);
    const national: SiteSettings = {
      name: "IAESTE España",
      description: "Nacional",
      emails: { general: "office@iaeste.es" },
      socials: [],
      applicationUrl: "https://apply.test",
      footer: { legalName: "IAESTE España", about: "Nacional" },
      office: { lines: ["Valencia"] },
    };
    const settings = committeeSettings(national, site);
    assert.equal(settings.name, "IAESTE LC Lleida");
    assert.equal(settings.emails.general, "iaeste@udl.cat");
    assert.equal(settings.applicationUrl, "https://apply.test");
    assert.equal(settings.footer.legalName, "IAESTE España");
    assert.equal(settings.office, undefined);
  });
});
