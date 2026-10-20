import assert from "node:assert/strict";
import { describe, it } from "node:test";

import type { PostFields } from "./post-url";
import { parsePostQuery } from "@/lib/posts/params";
import { postUrl } from "./post-url";

const empty: PostFields = {
  experience: "",
  event: "",
  source: "",
  quote: "",
  name: "",
  detail: "",
  discipline: "",
  country: "",
  duration: "",
  pay: "",
  deadline: "",
  background: "photo",
};

const parse = (url: string) => {
  const { pathname, searchParams } = new URL(url, "https://iaeste.test");
  return parsePostQuery(pathname.split("/")[2] ?? "", searchParams);
};

describe("postUrl", () => {
  it("is null until the template's required fields are filled", () => {
    assert.equal(postUrl("experience", "feed", "es", empty), null);
    assert.equal(
      postUrl("testimonial", "feed", "es", { ...empty, quote: "Hola" }),
      null,
    );
    assert.equal(
      postUrl("offer", "feed", "es", { ...empty, discipline: " " }),
      null,
    );
  });

  it("builds URLs the renderer accepts", () => {
    const urls = [
      postUrl("experience", "story", "en", { ...empty, experience: "ana" }),
      postUrl("event", "feed", "ca", { ...empty, event: "feria" }),
      postUrl("testimonial", "feed", "es", { ...empty, source: "ana" }),
      postUrl("testimonial", "feed", "es", {
        ...empty,
        quote: "Hola",
        name: "Ana",
      }),
      postUrl("offer", "story", "es", {
        ...empty,
        discipline: " Química ",
        country: "DE",
        deadline: "2026-11-15",
        background: "green",
      }),
    ];
    for (const url of urls) {
      assert.ok(url);
      const parsed = parse(url);
      assert.ok(parsed.ok, url);
    }
  });

  it("leaves out empty optional fields and trims the rest", () => {
    const url = postUrl("offer", "feed", "es", {
      ...empty,
      discipline: " Química ",
      country: "DE",
    });
    assert.equal(
      url,
      "/post/offer?format=feed&locale=es&background=blue&discipline=Qu%C3%ADmica&country=DE",
    );
  });

  it("falls back to the template's default background", () => {
    const url = (
      template: "testimonial" | "event",
      background: "photo" | "green",
    ) =>
      postUrl(template, "feed", "es", {
        ...empty,
        source: "ana",
        event: "feria",
        background,
      });
    assert.match(url("testimonial", "photo") ?? "", /background=navy/);
    assert.match(url("event", "photo") ?? "", /background=photo/);
    assert.match(url("testimonial", "green") ?? "", /background=green/);
  });
});
