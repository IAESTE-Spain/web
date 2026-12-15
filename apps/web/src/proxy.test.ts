import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { NextRequest } from "next/server";

import { env } from "@iaeste/env/web";

import { CONSENT_COOKIE } from "./lib/consent";
import { UTM_COOKIE } from "./lib/leads/utm";
import { prefixedPath } from "./lib/routes";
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
  it("serves Spanish without a prefix, whatever the browser's language", () => {
    for (const language of ["es", "en", "ca"]) {
      const headers = {
        "accept-language": language,
        cookie: "NEXT_LOCALE=en",
      };
      const home = proxy(request(national, "/", headers));
      assert.equal(rewriteOf(home)?.pathname, "/national/es");
      assert.equal(home.headers.has("set-cookie"), false);
      const page = proxy(request(national, "/estudiantes", headers));
      assert.equal(rewriteOf(page)?.pathname, "/national/es/students");
    }
  });

  it("redirects /es URLs to the same path without it", () => {
    for (const [path, expected] of [
      ["/es", "/"],
      ["/es/comites?x=1", "/comites?x=1"],
      ["/es/confirmado?token=abc", "/confirmado?token=abc"],
      ["/es/experiencias/ana", "/experiencias/ana"],
    ] as const) {
      const response = proxy(request(national, path));
      assert.equal(response.status, 307);
      const location = new URL(response.headers.get("location") ?? "");
      assert.equal(location.host, national.host);
      assert.equal(location.pathname + location.search, expected);
    }
  });

  it("serves in place the /es URLs a cached redirect may lead to", () => {
    const response = proxy(request(national, "/es/estudiantes?x=1"));
    const rewrite = rewriteOf(response);
    assert.equal(response.headers.has("location"), false);
    assert.equal(rewrite?.pathname, "/national/es/students");
    assert.equal(rewrite.search, "?x=1");
  });

  it("sends the join page to the students page for good, in every language", () => {
    for (const [path, expected] of [
      ["/unete?utm_source=insta", "/estudiantes?utm_source=insta"],
      ["/es/unete", "/estudiantes"],
      ["/en/get-involved", "/en/students"],
      ["/ca/uneix-te", "/ca/estudiants"],
      ["/unete.md", "/estudiantes.md"],
    ] as const) {
      const response = proxy(request(national, path));
      assert.equal(response.status, 308);
      const location = new URL(response.headers.get("location") ?? "");
      assert.equal(location.host, national.host);
      assert.equal(location.pathname + location.search, expected);
    }
    const onCommittee = proxy(request(committee, "/unete"));
    assert.equal(rewriteOf(onCommittee)?.pathname, "/lleida/es/get-involved");
  });

  it("renders translated paths under the national site and the internal route", () => {
    const rewrite = rewriteOf(proxy(request(national, "/comites")));
    assert.equal(rewrite?.pathname, "/national/es/committees");
  });

  it("rewrites instead of continuing", () => {
    const response = proxy(request(national, "/blog"));
    assert.equal(rewriteOf(response)?.pathname, "/national/es/blog");
    assert.equal(response.headers.has("x-middleware-next"), false);
  });

  it("leaves the language links to the page, which knows its translated slugs", () => {
    const response = proxy(request(national, "/experiencias/ana"));
    assert.equal(response.headers.has("link"), false);
  });

  it("varies on Accept", () => {
    const response = proxy(request(national, "/blog"));
    assert.match(response.headers.get("vary") ?? "", /Accept/);
  });

  it("rewrites markdown requests to the markdown handler unchanged", () => {
    const byExtension = proxy(request(national, "/foo.md"));
    assert.equal(rewriteOf(byExtension)?.pathname, "/md/es/foo");

    const byAccept = proxy(
      request(national, "/foo", { accept: "text/markdown" }),
    );
    assert.equal(rewriteOf(byAccept)?.pathname, "/md/es/foo");
  });

  it("stores utm parameters in a session cookie once cookies are accepted", () => {
    const accepted = `${CONSENT_COOKIE}=accepted`;
    const first = proxy(
      request(national, "/blog?utm_source=insta", { cookie: accepted }),
    );
    assert.ok(first.cookies.get(UTM_COOKIE));

    const again = proxy(
      request(national, "/blog?utm_source=tiktok", {
        cookie: `${accepted}; ${UTM_COOKIE}=${first.cookies.get(UTM_COOKIE)?.value ?? ""}`,
      }),
    );
    assert.equal(again.cookies.get(UTM_COOKIE), undefined);
  });

  it("stores no utm cookie without consent", () => {
    for (const cookie of ["", `${CONSENT_COOKIE}=rejected`]) {
      const response = proxy(
        request(national, "/blog?utm_source=insta", { cookie }),
      );
      assert.equal(response.cookies.get(UTM_COOKIE), undefined);
    }
  });

  it("only marks responses noindex when WEB_NOINDEX is set", () => {
    const response = proxy(request(national, "/blog"));
    assert.equal(
      response.headers.get("x-robots-tag"),
      env.WEB_NOINDEX ? "noindex, nofollow" : null,
    );
  });
});

describe("proxy on a committee host", () => {
  it("sends national-only pages to the national origin", () => {
    const response = proxy(request(committee, "/estudiantes?x=1"));
    assert.equal(response.status, 307);
    const location = new URL(response.headers.get("location") ?? "");
    assert.equal(location.host, national.host);
    assert.equal(location.pathname + location.search, "/estudiantes?x=1");
  });

  it("sends the markdown version of a national-only page there too", () => {
    const response = proxy(request(committee, "/faq.md"));
    assert.equal(response.status, 307);
    const location = new URL(response.headers.get("location") ?? "");
    assert.equal(location.host, national.host);
    assert.equal(location.pathname, "/faq.md");
  });

  it("serves shared pages under the committee's own site", () => {
    const rewrite = rewriteOf(proxy(request(committee, "/blog")));
    assert.equal(rewrite?.pathname, "/lleida/es/blog");
  });

  it("passes a slug with malformed percent-encoding on to the page", () => {
    const rewrite = rewriteOf(proxy(request(committee, "/blog/%E0")));
    assert.equal(rewrite?.pathname, "/lleida/es/blog/%E0");
  });

  it("leaves markdown requests for unknown paths to the handler", () => {
    const rewrite = rewriteOf(proxy(request(committee, "/foo.md")));
    assert.equal(rewrite?.pathname, "/md/es/foo");
  });
});

describe("proxy for CoCon", () => {
  it("serves its home from its own folder, markdown included", () => {
    const page = rewriteOf(proxy(request(cocon, "/en")));
    assert.equal(page?.pathname, "/cocon/en");
    const markdown = rewriteOf(proxy(request(cocon, "/en.md")));
    assert.equal(markdown?.pathname, "/cocon/md/en");
    const spanish = rewriteOf(proxy(request(cocon, "/")));
    assert.equal(spanish?.pathname, "/cocon/es");
    const spanishMarkdown = rewriteOf(proxy(request(cocon, "/index.md")));
    assert.equal(spanishMarkdown?.pathname, "/cocon/md/es");
  });

  it("serves its pages under any language's segment, and each workshop's", () => {
    for (const path of [
      "/talleres",
      "/en/talleres",
      "/ca/benestar",
      "/en/workshops/art-of-delegation",
    ]) {
      const page = rewriteOf(proxy(request(cocon, path)));
      assert.equal(page?.pathname, `/cocon${prefixedPath(path)}`);
    }
  });

  it("sends every other page of its host to the national origin", () => {
    for (const path of [
      "/estudiantes?x=1",
      "/es/a/b",
      "/faq.md",
      "/talleres.md",
      "/en/wellbeing/x",
      "/talleres/a/b",
    ]) {
      const response = proxy(request(cocon, path));
      assert.equal(response.status, 307);
      const location = new URL(response.headers.get("location") ?? "");
      assert.equal(location.host, national.host);
      assert.equal(location.pathname + location.search, path);
    }
  });
});
