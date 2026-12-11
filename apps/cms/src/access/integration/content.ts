import assert from "node:assert/strict";
import { before, describe, it } from "node:test";
import type { PayloadRequest } from "payload";
import { createLocalReq } from "payload";

import { paragraphs } from "@iaeste/content-seed/rich-text";

import type { ContentChanges } from "../../content/types";
import type { TestCms } from "./cms";
import { applyContent, configureContentMigrations } from "../../content/apply";
import { flattenDoc } from "../../content/normalize";
import {
  collectionShape,
  ContentIndex,
  isEmptyDatabase,
} from "../../content/snapshot";

const ABOUT = "footer.about";

/**
 * Content migrations against a database with content in it: a change lands
 * only where the field still holds what the migration was written against,
 * so text edited in the CMS is never overwritten.
 */
export function contentMigrationCases(cms: TestCms): void {
  let req: PayloadRequest;

  async function apply(changes: ContentChanges) {
    return applyContent(cms.payload, req, changes);
  }

  async function aboutIn(locale: "es" | "en") {
    const settings = await cms.payload.findGlobal({
      slug: "site-settings",
      locale,
      fallbackLocale: false,
      req,
    });
    return settings.footer?.about ?? undefined;
  }

  async function question(slug: string, locale: "es" | "en") {
    const { docs } = await cms.payload.find({
      collection: "faq",
      where: { question: { equals: slug } },
      locale: "es",
      req,
    });
    const doc = docs[0];
    if (!doc) return undefined;
    const read = await cms.payload.findByID({
      collection: "faq",
      id: doc.id,
      locale,
      fallbackLocale: false,
      req,
    });
    return read.question;
  }

  before(async () => {
    configureContentMigrations({ revalidate: false });
    req = await createLocalReq(
      { context: { skipRevalidation: true } },
      cms.payload,
    );
    await cms.payload.updateGlobal({
      slug: "site-settings",
      locale: "es",
      data: {
        emails: { general: "info@example.com" },
        footer: { about: "Texto original" },
      },
      req,
    });
    await cms.payload.updateGlobal({
      slug: "site-settings",
      locale: "en",
      data: { footer: { about: "Original text" } },
      req,
    });
  });

  it("changes a field that still holds the text it was written against", async () => {
    const report = await apply({
      operations: [
        {
          op: "update",
          target: { global: "site-settings" },
          changes: [
            { path: `${ABOUT}@es`, from: "Texto original", to: "Texto nuevo" },
          ],
        },
      ],
    });
    assert.equal(report.applied.length, 1);
    assert.equal(await aboutIn("es"), "Texto nuevo");
    assert.equal(
      await aboutIn("en"),
      "Original text",
      "the translation is untouched",
    );
  });

  it("leaves a field edited in the CMS alone", async () => {
    await cms.payload.updateGlobal({
      slug: "site-settings",
      locale: "en",
      data: { footer: { about: "Edited by an editor" } },
      req,
    });
    const report = await apply({
      operations: [
        {
          op: "update",
          target: { global: "site-settings" },
          changes: [
            { path: `${ABOUT}@en`, from: "Original text", to: "Migrated text" },
          ],
        },
      ],
    });
    assert.equal(report.applied.length, 0);
    assert.equal(report.skipped.length, 1);
    assert.equal(await aboutIn("en"), "Edited by an editor");
  });

  it("does nothing when the field already holds the new text", async () => {
    const report = await apply({
      operations: [
        {
          op: "update",
          target: { global: "site-settings" },
          changes: [
            { path: `${ABOUT}@es`, from: "Texto original", to: "Texto nuevo" },
          ],
        },
      ],
    });
    assert.deepEqual(report, { applied: [], skipped: [] });
  });

  describe("documents", () => {
    const doc = {
      "question@es": "¿Migrada?",
      "question@en": "Migrated?",
      category: "general",
      "answer@es": paragraphs("Sí."),
      "answer@en": paragraphs("Yes."),
    };

    it("creates a document in every language", async () => {
      const report = await apply({
        operations: [
          { op: "create", collection: "faq", key: "¿Migrada?", doc },
        ],
      });
      assert.equal(report.applied.length, 1);
      assert.equal(await question("¿Migrada?", "en"), "Migrated?");
    });

    it("does not create a document whose key is taken", async () => {
      const report = await apply({
        operations: [
          {
            op: "create",
            collection: "faq",
            key: "¿Migrada?",
            doc: { ...doc, category: "students" },
          },
        ],
      });
      assert.equal(report.skipped.length, 1);
    });

    it("deletes a document only while it is as the migration left it", async () => {
      const index = await ContentIndex.read(cms.payload, req);
      const created = index.get("faq", "¿Migrada?");
      assert.ok(created);
      const stored = flattenDoc(
        collectionShape(cms.payload, "faq"),
        created,
        index.keyOf,
      );
      await cms.payload.update({
        collection: "faq",
        where: { question: { equals: "¿Migrada?" } },
        locale: "es",
        data: { category: "companies" },
        req,
      });
      const kept = await apply({
        operations: [
          { op: "delete", collection: "faq", key: "¿Migrada?", doc: stored },
        ],
      });
      assert.equal(kept.skipped.length, 1);
      assert.equal(await question("¿Migrada?", "es"), "¿Migrada?");

      const deleted = await apply({
        operations: [
          {
            op: "delete",
            collection: "faq",
            key: "¿Migrada?",
            doc: { ...stored, category: "companies" },
          },
        ],
      });
      assert.equal(deleted.applied.length, 1);
      assert.equal(await question("¿Migrada?", "es"), undefined);
    });
  });

  it("applies the starting content only to a database without content", async () => {
    const report = await apply({
      onlyIntoEmptyDatabase: true,
      operations: [
        {
          op: "create",
          collection: "tags",
          key: "nueva",
          doc: { "name@es": "Nueva", "slug@es": "nueva" },
        },
      ],
    });
    assert.deepEqual(report, { applied: [], skipped: [] });
  });

  // Last, because it empties the database.
  describe("into a database with only its migrations", () => {
    before(async () => {
      await cms.payload.db.migrateFresh({ forceAcceptWarning: true });
    });

    it("counts it as empty, though its globals read back default values", async () => {
      assert.equal(await isEmptyDatabase(cms.payload, req), true);
    });

    it("applies the starting content", async () => {
      const report = await apply({
        onlyIntoEmptyDatabase: true,
        operations: [
          {
            op: "create",
            collection: "tags",
            key: "nueva",
            doc: { "name@es": "Nueva", "slug@es": "nueva" },
          },
        ],
      });
      assert.equal(report.applied.length, 1);
      assert.deepEqual(report.skipped, []);
      assert.equal(await isEmptyDatabase(cms.payload, req), false);
    });
  });
}
