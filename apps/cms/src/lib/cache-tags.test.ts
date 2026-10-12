import assert from "node:assert/strict";
import { describe, it } from "node:test";

import {
  globalTag,
  isPubliclyVisible,
  tagsForCollectionChange,
} from "./cache-tags";

describe("cache tags", () => {
  it("tags the collection, the document and each slug in the locale", () => {
    const tags = tagsForCollectionChange({
      collection: "posts",
      id: 7,
      locale: "es",
      slugs: ["antes", "despues", undefined, "despues"],
    });
    assert.deepEqual(tags, [
      "posts",
      "posts:7",
      "posts:es:antes",
      "posts:es:despues",
    ]);
  });

  it("adds collections whose pages embed this one", () => {
    assert.deepEqual(
      tagsForCollectionChange({ collection: "committees", id: 1 }),
      [
        "committees",
        "committees:1",
        "posts",
        "events",
        "experiences",
        "committee-sites",
      ],
    );
    assert.deepEqual(tagsForCollectionChange({ collection: "tags", id: 3 }), [
      "tags",
      "tags:3",
      "posts",
    ]);
    assert.deepEqual(
      tagsForCollectionChange({ collection: "committee-pages", id: 5 }),
      ["committee-pages", "committee-pages:5", "committee-sites"],
    );
  });

  it("names globals", () => {
    assert.equal(globalTag("site-settings"), "global:site-settings");
  });

  it("treats drafts and trashed documents as not public", () => {
    assert.ok(isPubliclyVisible({ _status: "published" }, true));
    assert.ok(!isPubliclyVisible({ _status: "draft" }, true));
    assert.ok(
      !isPubliclyVisible(
        { _status: "published", deletedAt: "2026-01-01" },
        true,
      ),
    );
    assert.ok(isPubliclyVisible({}, false));
    assert.ok(!isPubliclyVisible(undefined, false));
  });
});
