import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { fixtureSource } from "./index";

const national = fixtureSource({ kind: "national" });
const lleida = fixtureSource({ kind: "committee", slug: "lleida" });
const valencia = fixtureSource({ kind: "committee", slug: "valencia" });

describe("fixture content scoping", () => {
  it("shows every experience on the national site", async () => {
    const all = await national.listExperiences("es");
    assert.ok(all.some((doc) => doc.committee?.slug === "valencia"));
    assert.ok(all.some((doc) => doc.committee === undefined));
  });

  it("shows a committee site only its own documents", async () => {
    const own = await valencia.listExperiences("es");
    assert.ok(own.length > 0);
    assert.ok(own.every((doc) => doc.committee?.slug === "valencia"));
    assert.deepEqual(await lleida.listExperiences("es"), []);
    assert.deepEqual(await lleida.listPosts("es"), []);
    assert.deepEqual(await lleida.listEvents("es"), []);
  });

  it("does not find another site's document by slug", async () => {
    const [doc] = await valencia.listExperiences("es");
    assert.ok(doc);
    assert.equal(
      (await national.getExperience("es", doc.slug))?.slug,
      doc.slug,
    );
    assert.equal(await lleida.getExperience("es", doc.slug), null);
  });

  it("keeps committee-owned posts off the national list", async () => {
    const posts = await national.listPosts("es");
    assert.ok(posts.length > 0);
    assert.ok(posts.every((doc) => !doc.committee));
  });

  it("serves a committee site only for a committee scope", async () => {
    assert.equal(await national.getCommitteeSite("es"), null);
    const site = await lleida.getCommitteeSite("es");
    assert.equal(site?.committee.slug, "lleida");
    assert.deepEqual(await national.listCommitteeSites(), ["lleida"]);
  });
});
