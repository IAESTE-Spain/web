import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { NextRequest } from "next/server";

import { env } from "@iaeste/env/web";

import { CONSENT_COOKIE } from "./lib/consent";
import { UTM_COOKIE } from "./lib/leads/utm";
import proxy from "./proxy";

const national = new URL(env.WEB_PUBLIC_URL);
const committee = new URL(env.WEB_PUBLIC_URL);
committee.hostname = `lleida.${national.hostname}`;
const cocon = new URL(env.WEB_PUBLIC_URL);
cocon.hostname = `cocon.${national.hostname}`;

function request(
  origin: URL,
  path: string,
  headers: Record<string, string> = {},
) {
  const url = new URL(path, origin);
  return new NextRequest(url, {
    headers: { host: url.host, accept: "text/html", ...headers },
  });
}

function rewriteOf(response: Response): URL | null {
  const target = response.headers.get("x-middleware-rewrite");
  return target ? new URL(target) : null;
}

describe("proxy on the national site", () => {
  it("sends the root to the default locale on the same host", () => {
    const response = proxy(request(national, "/"));
    assert.equal(response.status, 307);
    const location = new URL(response.headers.get("location") ?? "");
    assert.equal(location.host, national.host);
    assert.equal(location.pathname, "/es");
  });

  it("renders translated paths under the national site and the internal route", () => {
    const rewrite = rewriteOf(proxy(request(national, "/es/comites")));
    assert.equal(rewrite?.pathname, "/national/es/committees");
  });

  it("rewrites instead of continuing", () => {
    const response = proxy(request(national, "/es/blog"));
    assert.equal(rewriteOf(response)?.pathname, "/national/es/blog");
    assert.equal(response.headers.has("x-middleware-next"), false);
  });

  it("varies on Accept", () => {
    const response = proxy(request(national, "/es/blog"));
    assert.match(response.headers.get("vary") ?? "", /Accept/);
  });

  it("rewrites markdown requests to the markdown handler unchanged", () => {
    const byExtension = proxy(request(national, "/es/foo.md"));
    assert.equal(rewriteOf(byExtension)?.pathname, "/md/es/foo");

    const byAccept = proxy(
      request(national, "/es/foo", { accept: "text/markdown" }),
    );
    assert.equal(rewriteOf(byAccept)?.pathname, "/md/es/foo");
  });

  it("stores utm parameters in a session cookie once cookies are accepted", () => {
    const accepted = `${CONSENT_COOKIE}=accepted`;
    const first = proxy(
      request(national, "/es/blog?utm_source=insta", { cookie: accepted }),
    );
    assert.ok(first.cookies.get(UTM_COOKIE));

    const again = proxy(
      request(national, "/es/blog?utm_source=tiktok", {
        cookie: `${accepted}; ${UTM_COOKIE}=${first.cookies.get(UTM_COOKIE)?.value ?? ""}`,
      }),
    );
    assert.equal(again.cookies.get(UTM_COOKIE), undefined);
  });

  it("stores no utm cookie without consent", () => {
    for (const cookie of ["", `${CONSENT_COOKIE}=rejected`]) {
      const response = proxy(
        request(national, "/es/blog?utm_source=insta", { cookie }),
      );
      assert.equal(response.cookies.get(UTM_COOKIE), undefined);
    }
  });

  it("only marks responses noindex when WEB_NOINDEX is set", () => {
    const response = proxy(request(national, "/es/blog"));
    assert.equal(
      response.headers.get("x-robots-tag"),
      env.WEB_NOINDEX ? "noindex, nofollow" : null,
    );
  });
});

describe("proxy on a committee host", () => {
  it("sends national-only pages to the national origin", () => {
    const response = proxy(request(committee, "/es/estudiantes?x=1"));
    assert.equal(response.status, 307);
    const location = new URL(response.headers.get("location") ?? "");
    assert.equal(location.host, national.host);
    assert.equal(location.pathname + location.search, "/es/estudiantes?x=1");
  });

  it("sends the markdown version of a national-only page there too", () => {
    const response = proxy(request(committee, "/es/faq.md"));
    assert.equal(response.status, 307);
    const location = new URL(response.headers.get("location") ?? "");
    assert.equal(location.host, national.host);
    assert.equal(location.pathname, "/es/faq.md");
  });

  it("serves shared pages under the committee's own site", () => {
    const rewrite = rewriteOf(proxy(request(committee, "/es/blog")));
    assert.equal(rewrite?.pathname, "/lleida/es/blog");
  });

  it("passes a slug with malformed percent-encoding on to the page", () => {
    const rewrite = rewriteOf(proxy(request(committee, "/es/blog/%E0")));
    assert.equal(rewrite?.pathname, "/lleida/es/blog/%E0");
  });

  it("leaves markdown requests for unknown paths to the handler", () => {
    const rewrite = rewriteOf(proxy(request(committee, "/es/foo.md")));
    assert.equal(rewrite?.pathname, "/md/es/foo");
  });
});

describe("proxy on the CoCon host", () => {
  it("serves its home under its own site, markdown included", () => {
    assert.equal(
      rewriteOf(proxy(request(cocon, "/en")))?.pathname,
      "/cocon/en",
    );
    assert.equal(
      rewriteOf(proxy(request(cocon, "/en.md")))?.pathname,
      "/md/en",
    );
  });

  it("sends the national address of the page to its home", () => {
    const response = proxy(request(cocon, "/en/cocon?x=1"));
    assert.equal(response.status, 307);
    const location = new URL(response.headers.get("location") ?? "");
    assert.equal(location.host, cocon.host);
    assert.equal(location.pathname + location.search, "/en?x=1");
  });

  it("sends every other page to the national origin", () => {
    for (const path of ["/es/estudiantes?x=1", "/es/blog", "/es/faq.md"]) {
      const response = proxy(request(cocon, path));
      assert.equal(response.status, 307);
      const location = new URL(response.headers.get("location") ?? "");
      assert.equal(location.host, national.host);
      assert.equal(location.pathname + location.search, path);
    }
  });
});

describe("the CoCon page of the national site", () => {
  it("stays on the national site", () => {
    const rewrite = rewriteOf(proxy(request(national, "/es/cocon")));
    assert.equal(rewrite?.pathname, "/national/es/cocon");
  });
});
