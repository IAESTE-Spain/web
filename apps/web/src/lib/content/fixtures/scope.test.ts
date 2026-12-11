import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { fixtureSource } from "./index";

const national = fixtureSource({ kind: "national" });
const lleida = fixtureSource({ kind: "committee", slug: "lleida" });
const valencia = fixtureSource({ kind: "committee", slug: "valencia" });

describe("fixture content scoping", () => {
  it("shows national experiences and ticked committee ones nationally", async () => {
    const all = await national.listExperiences("es");
    assert.ok(all.some((doc) => doc.committee?.slug === "valencia"));
    assert.ok(all.some((doc) => doc.committee === undefined));
  });

  it("tells internships and volunteers apart", async () => {
    const internships = await national.listExperiences("es", {
      kind: "internship",
    });
    const volunteers = await national.listExperiences("es", {
      kind: "volunteer",
    });
    const all = await national.listExperiences("es");
    assert.equal(volunteers.length, 6);
    assert.ok(internships.length > 0);
    assert.equal(internships.length + volunteers.length, all.length);
  });

  it("keeps an unticked committee event on its own site", async () => {
    const [event] = await lleida.listEvents("es");
    assert.ok(event);
    const nationalEvents = await national.listEvents("es");
    assert.ok(nationalEvents.length > 0);
    assert.ok(nationalEvents.every((doc) => !doc.committee));
    assert.equal(await national.getEvent("es", event.slug), null);
  });

  it("shows a committee site only its own documents", async () => {
    const own = await valencia.listExperiences("es");
    assert.ok(own.length > 0);
    assert.ok(own.every((doc) => doc.committee?.slug === "valencia"));
    const lleidaStories = await lleida.listExperiences("es");
    assert.ok(lleidaStories.length > 0);
    assert.ok(lleidaStories.every((doc) => doc.committee?.slug === "lleida"));
    assert.deepEqual(await valencia.listPosts("es"), []);
    for (const docs of [
      await lleida.listPosts("es"),
      await lleida.listEvents("es"),
    ]) {
      assert.ok(docs.length > 0);
      assert.ok(docs.every((doc) => doc.committee?.slug === "lleida"));
    }
  });

  it("lists a committee's team only on its own site", async () => {
    const team = await lleida.listTeam("es");
    assert.equal(team.length, 2);
    assert.deepEqual(await national.listTeam("es"), []);
    assert.deepEqual(await valencia.listTeam("es"), []);
  });

  it("names the committee in a committee site's listing copy", async () => {
    const blog = await lleida.getStaticPage("blog", "es");
    assert.match(blog.lead, /IAESTE LC Lleida/);
    const nationalBlog = await national.getStaticPage("blog", "es");
    assert.doesNotMatch(nationalBlog.lead, /Lleida/);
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

  it("lists only the committee posts ticked for the national blog", async () => {
    const posts = await national.listPosts("es");
    assert.ok(posts.some((doc) => !doc.committee));
    assert.deepEqual(
      posts.flatMap((doc) => (doc.committee ? [doc.slug] : [])),
      [
        "fin-de-semana-en-madrid-subasta-nacional",
        "lleida-acogio-la-asamblea-general",
      ],
    );
  });

  it("serves a committee site only for a committee scope", async () => {
    assert.equal(await national.getCommitteeSite("es"), null);
    const site = await lleida.getCommitteeSite("es");
    assert.equal(site?.committee.slug, "lleida");
    assert.deepEqual(await national.listCommitteeSites(), ["lleida"]);
  });

  it("keeps a committee's pages on its own site", async () => {
    const [page] = await lleida.listCommitteePages("ca");
    assert.ok(page);
    assert.equal(page.slug, "acull-en-practiques");
    assert.equal(page.slugs.es, "acoge-en-practicas");
    assert.equal(
      (await lleida.getCommitteePage("ca", page.slug))?.title,
      page.title,
    );
    assert.deepEqual(await national.listCommitteePages("ca"), []);
    assert.equal(await national.getCommitteePage("ca", page.slug), null);
    assert.equal(await valencia.getCommitteePage("ca", page.slug), null);
  });

  it("finds a page by its Spanish slug in every language, as the CMS does", async () => {
    const page = await lleida.getCommitteePage("en", "acoge-en-practicas");
    assert.equal(page?.slug, "host-an-intern");
    assert.equal(
      await lleida.getCommitteePage("en", "acull-en-practiques"),
      null,
    );
  });

  it("puts the committee's pages in its menu", async () => {
    const site = await lleida.getCommitteeSite("en");
    assert.deepEqual(site?.menu, [
      { title: "Host an intern", slug: "host-an-intern" },
    ]);
  });
});
