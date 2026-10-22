import assert from "node:assert/strict";
import { describe, it } from "node:test";

import type { PostFields } from "./post-url";
import { parsePostQuery } from "@/lib/posts/params";
import { postTemplates } from "@/lib/posts/types";
import { postUrl } from "./post-url";

const empty: PostFields = {
  experience: "",
  event: "",
  source: "",
  layout: "headline",
  photo: "",
  background: "photo",
  texts: {
    experience: {},
    testimonial: {},
    offer: {},
    event: {},
    announcement: {},
    frame: {},
  },
};

const parse = (url: string) => {
  const { pathname, searchParams } = new URL(url, "https://iaeste.test");
  return parsePostQuery(pathname.split("/")[2] ?? "", searchParams);
};

describe("postUrl", () => {
  it("builds a URL the renderer accepts for every template, even with nothing filled in", () => {
    for (const template of postTemplates) {
      const parsed = parse(postUrl(template, "feed", "es", empty));
      assert.ok(parsed.ok, template);
    }
  });

  it("sends every text of the template and the frame, blank ones too", () => {
    const url = postUrl("announcement", "story", "en", {
      ...empty,
      photo: "libraryMicroscopes",
      background: "library",
      texts: {
        ...empty.texts,
        announcement: { headline: "Prácticas", chip: "" },
        offer: { discipline: "Química" },
        frame: { handle: "@iaeste_lleida" },
      },
    });
    assert.equal(
      url,
      "/post/announcement?format=story&locale=en&background=library&photo=libraryMicroscopes&headline=Pr%C3%A1cticas&chip=&handle=%40iaeste_lleida",
    );
    assert.ok(parse(url).ok);
  });

  it("names the content and the experience's layout", () => {
    const url = postUrl("experience", "feed", "es", {
      ...empty,
      experience: "ana",
      layout: "portrait",
      texts: { ...empty.texts, experience: { home: "Túnez" } },
    });
    assert.equal(
      url,
      "/post/experience?format=feed&locale=es&background=photo&slug=ana&layout=portrait&home=T%C3%BAnez",
    );
  });

  it("falls back to the template's default background", () => {
    const url = (
      template: "testimonial" | "event",
      background: "photo" | "green",
    ) => postUrl(template, "feed", "es", { ...empty, background });
    assert.match(url("testimonial", "photo"), /background=navy/);
    assert.match(url("event", "photo"), /background=photo/);
    assert.match(url("testimonial", "green"), /background=green/);
  });
});
