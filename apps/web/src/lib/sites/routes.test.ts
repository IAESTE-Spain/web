import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { pathnames } from "@/i18n/routing";
import { routeAvailability } from "./routes";

describe("route availability", () => {
  it("lists every route in the routing table", () => {
    assert.deepEqual(
      Object.keys(routeAvailability).sort(),
      Object.keys(pathnames).sort(),
    );
  });

  it("gives committee sites exactly the home, about, experiences, blog, events, get-involved and own pages", () => {
    const shared = Object.keys(routeAvailability)
      .filter(
        (route) => routeAvailability[route as keyof typeof pathnames] === "all",
      )
      .sort();
    assert.deepEqual(
      shared,
      [
        "/",
        "/about",
        "/blog",
        "/blog/[slug]",
        "/events",
        "/events/[slug]",
        "/experiences",
        "/experiences/[slug]",
        "/get-involved",
        "/[slug]",
      ].sort(),
    );
  });
});
