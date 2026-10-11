import assert from "node:assert/strict";
import { describe, it } from "node:test";

import type { MapContext } from "./shared";
import type { WireMedia } from "./wire";
import { linkHref } from "./links";
import { absoluteMediaUrl } from "./media";
import { compact, mapClosing, mapIntro, mapSeo, mapStats } from "./shared";

const es: MapContext = { locale: "es", mediaOrigin: "https://cms.test" };

const image: WireMedia = {
  id: 7,
  alt: "Lab",
  url: "/api/media/file/lab.jpg",
  width: 1200,
  height: 800,
};

describe("mapStats", () => {
  it("keeps only figures with a value and a label", () => {
    assert.deepEqual(
      mapStats([
        { value: " 3.000+ ", label: "Prácticas al año" },
        { value: "80", label: "Países" },
        { value: "70", label: "  " },
        { value: "", label: "Comités" },
      ]),
      [
        { value: "3.000+", label: "Prácticas al año" },
        { value: "80", label: "Países" },
      ],
    );
    assert.deepEqual(mapStats(null), []);
  });
});

describe("mapSeo", () => {
  it("returns only the fields the editor filled in", () => {
    assert.deepEqual(mapSeo({ title: " Título ", description: "" }, es), {
      title: "Título",
    });
    assert.equal(
      mapSeo({ image: 7 }, es),
      undefined,
      "an unpopulated image is not an SEO field",
    );
    assert.equal(mapSeo(null, es), undefined);
    assert.equal(
      mapSeo({ image }, es)?.image?.url,
      `${es.mediaOrigin}/api/media/file/lab.jpg`,
    );
  });
});

describe("mapIntro", () => {
  it("needs a heading", () => {
    assert.equal(mapIntro({ intro: "Sin título" }), undefined);
    assert.deepEqual(mapIntro({ heading: "Red", intro: " " }), {
      title: "Red",
    });
    assert.deepEqual(mapIntro({ heading: "Red", intro: "Comités" }), {
      title: "Red",
      lead: "Comités",
    });
  });
});

describe("mapClosing", () => {
  it("maps the heading, body, image and button", () => {
    assert.deepEqual(
      mapClosing(
        {
          heading: "Únete",
          body: "Hazte voluntario",
          image,
          button: { label: "Contacto", type: "internal", page: "contact" },
        },
        es,
      ),
      {
        title: "Únete",
        lead: "Hazte voluntario",
        image: {
          url: `${es.mediaOrigin}/api/media/file/lab.jpg`,
          width: 1200,
          height: 800,
          alt: "Lab",
        },
        primary: { label: "Contacto", href: "/contact" },
      },
    );
  });

  it("drops a closing without a heading and an incomplete button", () => {
    assert.equal(mapClosing({ body: "Solo texto" }, es), undefined);
    assert.deepEqual(
      mapClosing({ heading: "Únete", button: { label: "Ir" } }, es),
      { title: "Únete" },
    );
  });
});

describe("linkHref", () => {
  it("ignores unknown pages and empty external URLs", () => {
    assert.equal(linkHref({ type: "internal", page: "nope" }), undefined);
    assert.equal(linkHref({ type: "external", url: " " }), undefined);
    assert.equal(linkHref(null), undefined);
  });
});

describe("absoluteMediaUrl", () => {
  it("joins relative paths to the origin and keeps absolute URLs", () => {
    assert.equal(
      absoluteMediaUrl("/api/media/file/a.webp", "https://cms.test//"),
      "https://cms.test/api/media/file/a.webp",
    );
    assert.equal(
      absoluteMediaUrl("https://cdn.test/a.webp", "https://cms.test"),
      "https://cdn.test/a.webp",
    );
  });

  it("keeps the URL as it is without an origin", () => {
    assert.equal(absoluteMediaUrl("/images/a.jpg", ""), "/images/a.jpg");
  });
});

describe("compact", () => {
  it("removes undefined keys only", () => {
    assert.deepEqual(compact({ a: 1, b: undefined, c: null, d: "" }), {
      a: 1,
      c: null,
      d: "",
    });
  });
});
