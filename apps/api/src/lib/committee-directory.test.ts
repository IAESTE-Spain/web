import assert from "node:assert/strict";
import { describe, it } from "node:test";

import {
  CMS_URL,
  createClock,
  fakeCms,
  LLEIDA_EMAIL,
  testCommittees,
} from "../test-support/app";
import {
  COMMITTEE_CACHE_MS,
  COMMITTEE_RETRY_MS,
  createCommitteeDirectory,
} from "./committee-directory";
import { silentLogger } from "./logger";

/** A CMS that can be taken down, counting every request it gets. */
function flakyCms() {
  const cms = fakeCms();
  const state = { down: false, attempts: 0 };
  const fetch: typeof globalThis.fetch = (input, init) => {
    state.attempts += 1;
    return state.down
      ? Promise.reject(new TypeError("fetch failed"))
      : cms.fetch(input, init);
  };
  return { fetch, state };
}

describe("createCommitteeDirectory", () => {
  it("matches a university by name or short name, ignoring case and accents", async () => {
    const cms = fakeCms();
    const directory = createCommitteeDirectory({
      cmsUrl: CMS_URL,
      logger: silentLogger,
      fetch: cms.fetch,
    });

    const lleida = { slug: "lleida", email: LLEIDA_EMAIL };
    assert.deepEqual(
      await directory.forUniversity("Universitat de Lleida"),
      lleida,
    );
    assert.deepEqual(await directory.forUniversity(" UDL "), lleida);
    assert.deepEqual(
      await directory.forUniversity("universitat politecnica de valencia"),
      { slug: "valencia", email: null },
    );
    assert.equal(await directory.forUniversity("Universidad de Soria"), null);
    assert.deepEqual(await directory.forSlug("lleida"), lleida);
    assert.equal(await directory.forSlug("soria"), null);

    const [request] = cms.requests;
    assert.ok(request);
    assert.equal(
      `${request.origin}${request.pathname}`,
      `${CMS_URL}/api/committees`,
    );
    assert.equal(request.searchParams.get("where[active][equals]"), "true");
  });

  it("asks the CMS again only after the cache expires", async () => {
    const cms = fakeCms();
    const clock = createClock();
    const directory = createCommitteeDirectory({
      cmsUrl: CMS_URL,
      logger: silentLogger,
      now: clock.now,
      fetch: cms.fetch,
    });

    await directory.forUniversity("UdL");
    clock.advance(COMMITTEE_CACHE_MS - 1);
    await directory.forUniversity("UPV");
    assert.equal(cms.requests.length, 1);

    clock.advance(1);
    await directory.forUniversity("UdL");
    assert.equal(cms.requests.length, 2);
  });

  it("routes a university several committees list to no committee, and says so", async () => {
    const warnings: unknown[] = [];
    const cms = fakeCms([
      ...testCommittees,
      {
        id: 3,
        slug: "tarragona",
        email: null,
        universities: [{ id: "c", name: "Rovira i Virgili", shortName: "UDL" }],
      },
    ]);
    const directory = createCommitteeDirectory({
      cmsUrl: CMS_URL,
      logger: {
        ...silentLogger,
        warn: (_message, details) => warnings.push(details),
      },
      fetch: cms.fetch,
    });

    assert.equal(await directory.forUniversity("UdL"), null);
    assert.deepEqual(warnings, [
      { university: "UdL", committees: ["lleida", "tarragona"] },
    ]);
    assert.equal(
      (await directory.forUniversity("Universitat de Lleida"))?.slug,
      "lleida",
      "a name only one committee lists still routes",
    );
  });

  it("keeps using the last list while the CMS is down", async () => {
    const cms = flakyCms();
    const clock = createClock();
    const directory = createCommitteeDirectory({
      cmsUrl: CMS_URL,
      logger: silentLogger,
      now: clock.now,
      fetch: cms.fetch,
    });
    const lleida = { slug: "lleida", email: LLEIDA_EMAIL };

    assert.deepEqual(await directory.forUniversity("UdL"), lleida);
    cms.state.down = true;
    clock.advance(COMMITTEE_CACHE_MS);
    assert.deepEqual(await directory.forUniversity("UdL"), lleida);
    assert.equal(cms.state.attempts, 2);

    clock.advance(COMMITTEE_CACHE_MS - 1);
    assert.deepEqual(await directory.forUniversity("UdL"), lleida);
    assert.equal(cms.state.attempts, 2, "the failure is not retried at once");
  });

  it("waits before asking a CMS that failed with nothing cached", async () => {
    const cms = flakyCms();
    cms.state.down = true;
    const clock = createClock();
    const directory = createCommitteeDirectory({
      cmsUrl: CMS_URL,
      logger: silentLogger,
      now: clock.now,
      fetch: cms.fetch,
    });

    assert.equal(await directory.forUniversity("UdL"), null);
    cms.state.down = false;
    clock.advance(COMMITTEE_RETRY_MS - 1);
    assert.equal(await directory.forUniversity("UdL"), null);
    assert.equal(cms.state.attempts, 1);

    clock.advance(1);
    assert.equal((await directory.forUniversity("UdL"))?.slug, "lleida");
    assert.equal(cms.state.attempts, 2);
  });

  it("logs a CMS it cannot read and answers no committee", async () => {
    const errors: string[] = [];
    const logger = {
      ...silentLogger,
      error: (message: string) => errors.push(message),
    };
    const answers = [
      () => Promise.reject(new TypeError("fetch failed")),
      () => Promise.resolve(new Response("nope", { status: 500 })),
      () => Promise.resolve(Response.json({ unexpected: true })),
    ];

    for (const answer of answers) {
      const directory = createCommitteeDirectory({
        cmsUrl: CMS_URL,
        logger,
        fetch: answer,
      });
      assert.equal(await directory.forUniversity("UdL"), null);
    }
    assert.equal(errors.length, 3);
  });
});
