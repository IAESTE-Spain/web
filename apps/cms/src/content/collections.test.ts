import assert from "node:assert/strict";
import os from "node:os";
import { before, describe, it } from "node:test";
import type { FlattenedField, SanitizedConfig } from "payload";

import { contentCollections, notContent } from "./collections";

interface Target {
  collection: string;
  required: boolean;
}

/** The collections each field points to, through groups, arrays and blocks. */
function relationTargets(fields: FlattenedField[]): Target[] {
  return fields.flatMap((field): Target[] => {
    if (field.type === "relationship" || field.type === "upload") {
      const targets =
        typeof field.relationTo === "string"
          ? [field.relationTo]
          : field.relationTo;
      return targets.map((collection) => ({
        collection,
        required: Boolean(field.required),
      }));
    }
    if (field.type === "blocks")
      return field.blocks.flatMap((block) =>
        relationTargets(block.flattenedFields),
      );
    if ("flattenedFields" in field)
      return relationTargets(field.flattenedFields);
    return [];
  });
}

describe("content collections", () => {
  let config: SanitizedConfig;
  const order = contentCollections.map(({ slug }) => slug);

  before(async () => {
    const { createConfig } = await import("../config");
    config = await createConfig({
      databaseUrl: "postgres://localhost/unused",
      mediaDir: os.tmpdir(),
      generateTypes: false,
    });
  });

  it("covers every collection, or says it is not content", () => {
    for (const { slug } of config.collections) {
      if (slug.startsWith("payload-")) continue;
      assert.ok(
        order.includes(slug) || notContent.includes(slug),
        `add «${slug}» to contentCollections or notContent in src/content/collections.ts`,
      );
    }
  });

  // An optional relation to a later collection is filled in once that
  // document exists; a required one has to exist when the document is created.
  it("lists a collection after the ones its documents must point to", () => {
    for (const collection of config.collections) {
      const own = order.indexOf(collection.slug);
      if (own === -1) continue;
      for (const { collection: target, required } of relationTargets(
        collection.flattenedFields,
      )) {
        assert.ok(
          order.includes(target),
          `${collection.slug} points to «${target}», which is not content`,
        );
        if (required && target !== collection.slug) {
          assert.ok(
            order.indexOf(target) < own,
            `${collection.slug} must point to «${target}», listed after it`,
          );
        }
      }
    }
  });
});
