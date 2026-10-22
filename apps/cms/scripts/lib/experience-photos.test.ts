import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { isSameUpload, planPhotoImport } from "./experience-photos";

const entry = (slug: string, filename: string) => ({
  slug,
  filename,
  alt: { es: `Retrato de ${slug}` },
});

describe("experience photo import", () => {
  it("recognises a file the CMS renamed to keep it unique", () => {
    assert.ok(isSameUpload("intern-ana.jpg", "intern-ana.jpg"));
    assert.ok(isSameUpload("intern-ana-1.jpg", "intern-ana.jpg"));
    assert.ok(!isSameUpload("intern-ana-maria.jpg", "intern-ana.jpg"));
    assert.ok(!isSameUpload("placeholder-card-4.jpg", "intern-ana.jpg"));
  });

  it("uploads only photos the experience does not show yet", () => {
    const plan = planPhotoImport(
      [
        entry("ana", "intern-ana.jpg"),
        entry("bo", "intern-bo.jpg"),
        entry("gone", "intern-gone.jpg"),
      ],
      [
        { id: 1, slug: "ana", photo: { filename: "intern-ana-1.jpg" } },
        { id: 2, slug: "bo", photo: { filename: "placeholder-card-4.jpg" } },
      ],
    );
    assert.deepEqual(
      plan.done.map((e) => e.slug),
      ["ana"],
    );
    assert.deepEqual(
      plan.upload.map((u) => u.experience.id),
      [2],
    );
    assert.deepEqual(
      plan.missing.map((e) => e.slug),
      ["gone"],
    );
  });
});
