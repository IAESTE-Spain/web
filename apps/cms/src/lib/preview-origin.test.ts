import assert from "node:assert/strict";
import { describe, it } from "node:test";

import {
  committeeIdOf,
  globalPreviewOrigin,
  previewOrigin,
} from "./preview-origin";

describe("preview origin", () => {
  it("opens on the committee's host while its site is switched on", () => {
    assert.equal(
      previewOrigin(
        { slug: "lleida", enabled: true },
        "http://site.localhost:3000",
      ),
      "http://lleida.site.localhost:3000",
    );
    assert.equal(
      previewOrigin({ slug: "lleida", enabled: true }, "https://www.iaeste.es"),
      "https://lleida.iaeste.es",
    );
  });

  it("opens on the national host otherwise", () => {
    assert.equal(
      previewOrigin({ slug: "lleida", enabled: false }, "https://iaeste.es/"),
      "https://iaeste.es",
    );
    assert.equal(
      previewOrigin(null, "http://site.localhost:3000"),
      "http://site.localhost:3000",
    );
  });

  it("opens CoCon on its own host and other pages on the national one", () => {
    assert.equal(
      globalPreviewOrigin("cocon", "https://iaeste.es"),
      "https://cocon.iaeste.es",
    );
    assert.equal(
      globalPreviewOrigin("home", "https://iaeste.es"),
      "https://iaeste.es",
    );
  });

  it("reads the committee as an id or as a populated document", () => {
    assert.equal(committeeIdOf({ committee: 4 }), 4);
    assert.equal(committeeIdOf({ committee: { id: 4, slug: "lleida" } }), 4);
    assert.equal(committeeIdOf({ committee: null }), null);
    assert.equal(committeeIdOf({}), null);
  });
});
