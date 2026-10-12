import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { createBeforeSend, linkEvent, trackProps } from "./analytics";

const page = "https://iaeste.es/es/contacto";

describe("linkEvent", () => {
  it("reports email links with the address", () => {
    assert.deepEqual(linkEvent("mailto:iaeste@udl.cat?subject=Hola", page), {
      name: "email-click",
      data: { to: "iaeste@udl.cat" },
    });
  });

  it("reports links to another host, committee subdomains included", () => {
    assert.deepEqual(linkEvent("https://lleida.iaeste.es/es", page), {
      name: "outbound-click",
      data: { host: "lleida.iaeste.es", url: "https://lleida.iaeste.es/es" },
    });
  });

  it("leaves same-host and non-web links alone", () => {
    assert.equal(linkEvent("/es/estudiantes", page), null);
    assert.equal(linkEvent("#info", page), null);
    assert.equal(linkEvent("javascript:void(0)", page), null);
  });
});

describe("trackProps", () => {
  it("turns data-track-* into event data and skips the event name", () => {
    assert.deepEqual(
      trackProps({ track: "cta-click", trackPlace: "hero", other: "x" }),
      { place: "hero" },
    );
  });
});

describe("createBeforeSend", () => {
  const pageview = (url: string, referrer = "") => ({ url, referrer });

  it("strips the email token from the url and the referrer", () => {
    const send = createBeforeSend();
    assert.deepEqual(
      send("event", pageview("https://iaeste.es/es/confirmado?token=abc")),
      pageview("https://iaeste.es/es/confirmado"),
    );
    assert.deepEqual(
      send(
        "event",
        pageview(
          "https://iaeste.es/es",
          "/es/confirmado?token=abc&utm_source=x",
        ),
      ),
      pageview("https://iaeste.es/es", "/es/confirmado?utm_source=x"),
    );
  });

  it("drops pageviews that only change the query, keeping utm on the first", () => {
    const send = createBeforeSend();
    const first = pageview("https://iaeste.es/es/comites?utm_source=poster");
    assert.deepEqual(send("event", first), first);
    assert.equal(
      send("event", pageview("https://iaeste.es/es/comites?q=b")),
      null,
    );
    assert.ok(send("event", pageview("https://iaeste.es/es/estudiantes")));
    assert.ok(send("event", pageview("https://iaeste.es/es/comites")));
  });

  it("always sends custom events", () => {
    const send = createBeforeSend();
    const event = {
      name: "finder-search",
      url: "https://iaeste.es/es/comites?q=b",
    };
    send("event", pageview("https://iaeste.es/es/comites"));
    assert.deepEqual(send("event", event), { ...event, referrer: undefined });
  });
});
