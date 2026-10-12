import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { APIError, ValidationError } from "payload";

import { paragraphs } from "@iaeste/content-seed/rich-text";

import type { TestCms } from "./cms";
import { authorize } from "../../admin/auth";
import { committeeSlugs, leadsCommittee } from "../../admin/leads/committees";
import { assertForbidden, committeeOfDoc, idsOf } from "./cms";
import { createCommittee, createDocument } from "./fixtures";

/**
 * What only the national office runs: the committee directory, user
 * accounts, page globals, the FAQ, tags, broadcasts and the full lead list.
 */
export function settingsCases(cms: TestCms): void {
  describe("committees", () => {
    committeeCases(cms);
  });
  describe("users", () => {
    userCases(cms);
  });
  describe("national content", () => {
    nationalContentCases(cms);
  });
}

function committeeCases(cms: TestCms): void {
  const committees = () => cms.fixtures.committees;

  it("a committee editor updates their committee's contact details only, not its logo", async () => {
    const before = await cms.payload.findByID({
      collection: "committees",
      id: committees().a,
      ...cms.system,
    });
    await cms.payload.update({
      collection: "committees",
      id: committees().a,
      data: {
        email: "valencia@iaeste.es",
        description: "Comité de la Politècnica.",
        website: "https://valencia.iaeste.es",
        universities: [{ name: "Universitat Politècnica de València" }],
        socials: [
          { platform: "instagram", url: "https://instagram.com/iaestevlc" },
        ],
        name: "IAESTE LC Otra",
        city: "Otra",
        slug: "otra",
        active: false,
        foundedYear: 1990,
        region: "cataluna",
        location: { latitude: 41.4, longitude: 2.2 },
        logo: { onDark: cms.fixtures.media.a },
      },
      ...cms.as("editorA"),
    });
    const after = await cms.payload.findByID({
      collection: "committees",
      id: committees().a,
      ...cms.system,
    });

    assert.equal(after.email, "valencia@iaeste.es");
    assert.equal(after.description, "Comité de la Politècnica.");
    assert.equal(after.website, "https://valencia.iaeste.es");
    assert.deepEqual(
      after.universities?.map(({ name }) => name),
      ["Universitat Politècnica de València"],
    );
    assert.deepEqual(
      after.socials?.map(({ url }) => url),
      ["https://instagram.com/iaestevlc"],
    );
    for (const field of [
      "name",
      "city",
      "slug",
      "active",
      "foundedYear",
      "region",
    ] as const) {
      assert.equal(after[field], before[field], field);
    }
    assert.deepEqual(after.location, before.location);
    assert.deepEqual(after.logo, before.logo);
  });

  it("a committee editor cannot list another committee's university", async () => {
    const claims = [
      { name: "Universidad de Sevilla" },
      { name: "Hispalense", shortName: "universidad de sevilla" },
    ];
    for (const claim of claims) {
      await assert.rejects(
        cms.payload.update({
          collection: "committees",
          id: committees().a,
          data: { universities: [{ name: "Universidad de Valencia" }, claim] },
          ...cms.as("editorA"),
        }),
        (error: unknown) =>
          error instanceof ValidationError &&
          error.data.errors.some(({ message }) =>
            message.includes("ya está en IAESTE LC Sevilla"),
          ),
      );
    }
  });

  it("a committee editor cannot update another committee", async () => {
    await assertForbidden(
      cms.payload.update({
        collection: "committees",
        id: committees().b,
        data: { email: "otra@iaeste.es" },
        ...cms.as("editorA"),
      }),
    );
  });

  it("a committee editor cannot create or trash committees", async () => {
    await assertForbidden(
      cms.payload.create({
        collection: "committees",
        data: {
          name: "IAESTE LC Nueva",
          city: "Nueva",
          slug: "nueva",
          region: "madrid",
          location: { latitude: 40.4, longitude: -3.7 },
          universities: [{ name: "Universidad Nueva" }],
        },
        ...cms.as("editorA"),
      }),
    );
    await assertForbidden(
      cms.payload.update({
        collection: "committees",
        id: committees().a,
        data: { deletedAt: new Date().toISOString() },
        ...cms.as("editorA"),
      }),
    );
  });

  it("a national editor updates the directory fields and the logo", async () => {
    const updated = await cms.payload.update({
      collection: "committees",
      id: committees().b,
      depth: 0,
      data: {
        foundedYear: 1985,
        active: false,
        logo: { icon: cms.fixtures.media.b },
      },
      ...cms.as("national"),
    });
    assert.equal(updated.foundedYear, 1985);
    assert.equal(updated.active, false);
    assert.equal(updated.logo?.icon, cms.fixtures.media.b);
  });

  it("a committee with editor accounts cannot be deleted", async () => {
    await assert.rejects(
      cms.payload.delete({
        collection: "committees",
        id: committees().a,
        ...cms.as("admin"),
      }),
      (error: unknown) => error instanceof APIError && error.status === 400,
    );
    const still = await cms.payload.findByID({
      collection: "committees",
      id: committees().a,
      ...cms.system,
    });
    assert.equal(still.id, committees().a);
  });

  it("a committee with content of its own cannot be deleted, even if it is in the trash", async () => {
    const committee = await createCommittee(cms.payload, "Llena", cms.system);
    const member = await createDocument(
      cms.payload,
      "team",
      { title: "Persona", committee, media: cms.fixtures.media.national },
      cms.system,
    );
    await cms.payload.update({
      collection: "team",
      id: member.id,
      data: { deletedAt: new Date().toISOString() },
      ...cms.system,
    });
    await assert.rejects(
      cms.payload.delete({
        collection: "committees",
        id: committee,
        ...cms.as("admin"),
      }),
      (error: unknown) =>
        error instanceof APIError &&
        error.status === 400 &&
        error.message.includes("contenido propio"),
    );

    await cms.payload.delete({
      collection: "team",
      id: member.id,
      trash: true,
      ...cms.system,
    });
    await cms.payload.delete({
      collection: "committees",
      id: committee,
      ...cms.as("admin"),
    });
  });

  it("a committee without editor accounts or content can be deleted", async () => {
    const empty = await createCommittee(cms.payload, "Vacía", cms.system);
    await cms.payload.delete({
      collection: "committees",
      id: empty,
      ...cms.as("admin"),
    });
  });
}

function userCases(cms: TestCms): void {
  it("a committee editor sees only their own account", async () => {
    const { docs } = await cms.payload.find({
      collection: "users",
      depth: 0,
      ...cms.as("editorA"),
    });
    assert.deepEqual(idsOf(docs), [cms.user("editorA").id]);
  });

  it("a committee editor cannot change their role or committee", async () => {
    const self = cms.user("editorA");
    const updated = await cms.payload.update({
      collection: "users",
      id: self.id,
      depth: 0,
      data: {
        name: "Editora de Valencia",
        role: "administrator",
        committee: cms.fixtures.committees.b,
      },
      ...cms.as("editorA"),
    });
    assert.equal(updated.name, "Editora de Valencia");
    assert.equal(updated.role, "editor");
    assert.equal(committeeOfDoc(updated), cms.fixtures.committees.a);

    await cms.payload.update({
      collection: "users",
      id: self.id,
      data: { committee: null },
      ...cms.as("editorA"),
    });
    const stored = await cms.payload.findByID({
      collection: "users",
      id: self.id,
      depth: 0,
      ...cms.system,
    });
    assert.equal(committeeOfDoc(stored), cms.fixtures.committees.a);
  });

  it("a committee editor cannot touch other accounts", async () => {
    await assertForbidden(
      cms.payload.update({
        collection: "users",
        id: cms.user("editorB").id,
        data: { name: "Cambiado" },
        ...cms.as("editorA"),
      }),
    );
    await assertForbidden(
      cms.payload.create({
        collection: "users",
        data: {
          name: "Nueva",
          email: "nueva@example.com",
          password: "contrasena-de-prueba",
          role: "editor",
        },
        ...cms.as("editorA"),
      }),
    );
  });
}

function nationalContentCases(cms: TestCms): void {
  it("a committee editor cannot change page globals or site settings", async () => {
    await assertForbidden(
      cms.payload.updateGlobal({
        slug: "home",
        data: { hero: { heading: "Cambiado" } },
        ...cms.as("editorA"),
      }),
    );
    await assertForbidden(
      cms.payload.updateGlobal({
        slug: "site-settings",
        data: { applicationUrl: "https://example.com" },
        ...cms.as("editorA"),
      }),
    );
  });

  it("a committee editor cannot write the FAQ", async () => {
    await assertForbidden(
      cms.payload.create({
        collection: "faq",
        data: {
          question: "¿Pregunta?",
          answer: paragraphs("Respuesta."),
          category: "general",
        },
        ...cms.as("editorA"),
      }),
    );
  });

  it("a committee editor reads tags but cannot write them", async () => {
    const { docs } = await cms.payload.find({
      collection: "tags",
      ...cms.as("editorA"),
    });
    assert.ok(idsOf(docs).includes(cms.fixtures.tag));
    await assertForbidden(
      cms.payload.create({
        collection: "tags",
        data: { name: "Nueva" },
        ...cms.as("editorA"),
      }),
    );
    await assertForbidden(
      cms.payload.update({
        collection: "tags",
        id: cms.fixtures.tag,
        data: { name: "Cambiada" },
        ...cms.as("editorA"),
      }),
    );
  });

  it("broadcasts are for the national office", () => {
    const result = authorize(cms.user("editorA"), "staff");
    assert.equal(!result.ok && result.error.code, "forbidden");
    assert.equal(authorize(cms.user("national"), "staff").ok, true);
    assert.equal(authorize(cms.user("admin"), "staff").ok, true);
  });

  it("committee editors see only their committee's leads", async () => {
    const slugOf = committeeSlugs(cms.payload);
    assert.equal(authorize(cms.user("editorA"), "leads").ok, true);
    assert.equal(await leadsCommittee(cms.user("editorA"), slugOf), "valencia");
    assert.equal(await leadsCommittee(cms.user("editorB"), slugOf), "sevilla");
    assert.equal(await leadsCommittee(cms.user("national"), slugOf), null);
  });
}
