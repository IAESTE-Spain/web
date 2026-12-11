import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { testClient } from "hono/testing";

import type { LeadFormInput } from "@iaeste/validators/lead";

import {
  adminHeaders,
  createTestApp,
  jsonOf,
  postJson,
  validLead,
} from "../../test-support/app";

let t = createTestApp();

async function seed(overrides: Partial<LeadFormInput>, confirm = false) {
  const email = overrides.email ?? `${crypto.randomUUID()}@example.com`;
  const res = await t.app.request(
    postJson("/v1/leads", { ...validLead, ...overrides, email }),
  );
  assert.equal(res.status, 202);
  const lead = await t.leads.findByEmail(email);
  assert.ok(lead);
  if (confirm) await t.leads.update(lead.id, { status: "confirmed" });
  t.clock.advance(60 * 60 * 1000);
  return lead;
}

beforeEach(async () => {
  t = createTestApp();
  await seed({ name: "Ana", email: "ana@example.com" }, true);
  await seed({
    name: "Bruno",
    email: "bruno@example.com",
    university: "Universitat de Lleida",
    interest: "go_abroad",
  });
  await seed(
    {
      name: "Carla",
      email: "carla@example.com",
      university: "Universidad de Soria",
    },
    true,
  );
  await seed({
    name: "Dani",
    email: "dani@example.com",
    university: "Universidad de Soria ",
    degree: "Ingeniería Civil",
  });
});

const admin = () =>
  testClient(t.app, undefined, undefined, { headers: adminHeaders });

describe("admin authentication", () => {
  it("rejects requests without the service token", async () => {
    const none = await t.app.request("/v1/admin/leads");
    const wrong = await t.app.request("/v1/admin/leads", {
      headers: { authorization: "Bearer not-the-token" },
    });

    assert.equal(none.status, 401);
    assert.equal(wrong.status, 401);
    assert.deepEqual(await wrong.json(), { error: "unauthorized" });
  });
});

describe("GET /v1/admin/leads", () => {
  it("lists newest first with pagination", async () => {
    const res = await admin().v1.admin.leads.$get({
      query: { page: "1", pageSize: "3" },
    });
    const body = await jsonOf(res, 200);

    assert.equal(body.total, 4);
    assert.deepEqual(
      body.items.map((lead) => lead.name),
      ["Dani", "Carla", "Bruno"],
    );
    assert.equal("confirmTokenHash" in (body.items[0] ?? {}), false);
  });

  it("filters by status, committee, interest, degree and search", async () => {
    const names = async (query: Record<string, string | string[]>) => {
      const res = await admin().v1.admin.leads.$get({ query });
      const body = await jsonOf(res, 200);
      return body.items.map((lead) => lead.name).sort();
    };

    assert.deepEqual(await names({ status: "confirmed" }), ["Ana", "Carla"]);
    assert.deepEqual(await names({ committee: "none" }), ["Carla", "Dani"]);
    assert.deepEqual(await names({ committee: ["lleida", "valencia"] }), [
      "Ana",
      "Bruno",
    ]);
    assert.deepEqual(await names({ interest: "go_abroad" }), ["Bruno"]);
    assert.deepEqual(await names({ degree: "civil" }), ["Dani"]);
    assert.deepEqual(await names({ q: "BRUNO@" }), ["Bruno"]);
  });

  it("filters by an inclusive date range", async () => {
    // Seeds are an hour apart from 10:00 on 2026-03-02.
    const res = await admin().v1.admin.leads.$get({
      query: { createdFrom: "2026-03-02", createdTo: "2026-03-02" },
    });
    assert.equal((await jsonOf(res, 200)).total, 4);

    const later = await admin().v1.admin.leads.$get({
      query: { createdFrom: "2026-03-03" },
    });
    assert.equal((await jsonOf(later, 200)).total, 0);
  });

  it("rejects an invalid filter", async () => {
    const res = await t.app.request("/v1/admin/leads?status=maybe", {
      headers: adminHeaders,
    });
    assert.equal(res.status, 400);
  });
});

describe("GET /v1/admin/leads/export.csv", () => {
  it("exports the filtered leads as CSV", async () => {
    const res = await t.app.request(
      "/v1/admin/leads/export.csv?status=confirmed",
      { headers: adminHeaders },
    );
    const csv = await res.text();
    const lines = csv
      .replace(/^\uFEFF/, "")
      .trim()
      .split("\r\n");

    assert.equal(res.status, 200);
    assert.match(res.headers.get("content-type") ?? "", /text\/csv/);
    assert.match(res.headers.get("content-disposition") ?? "", /attachment/);
    assert.equal(lines.length, 3);
    assert.match(
      lines[0] ?? "",
      /^id,email,name,university,organisation,committee,/,
    );
  });
});

describe("GET /v1/admin/leads/uncovered-universities", () => {
  it("groups leads without a committee by university", async () => {
    const res = await admin().v1.admin.leads["uncovered-universities"].$get({
      query: {},
    });
    const { items } = await jsonOf(res, 200);

    assert.deepEqual(
      items.map(({ university, leads, confirmed }) => ({
        university,
        leads,
        confirmed,
      })),
      [{ university: "Universidad de Soria", leads: 2, confirmed: 1 }],
    );
  });
});

describe("GET /v1/admin/leads/monthly", () => {
  it("counts the month's leads", async () => {
    const res = await admin().v1.admin.leads.monthly.$get();
    const { items } = await jsonOf(res, 200);

    assert.equal(items.length, 1);
    assert.equal(items[0]?.withCommittee, 2);
    assert.equal(items[0].withoutCommittee, 2);
  });
});

describe("single lead", () => {
  it("marks a lead as a member, and takes the mark back", async () => {
    const lead = await t.leads.findByEmail("bruno@example.com");
    assert.ok(lead);
    const mark = async (joined: boolean) => {
      const res = await admin().v1.admin.leads[":id"].$patch({
        param: { id: lead.id },
        json: { joined },
      });
      return (await jsonOf(res, 200)).joinedAt;
    };

    assert.ok(await mark(true));
    assert.equal(await mark(false), null);
  });

  it("reads and erases a lead", async () => {
    const lead = await t.leads.findByEmail("bruno@example.com");
    assert.ok(lead);

    const read = await admin().v1.admin.leads[":id"].$get({
      param: { id: lead.id },
    });
    assert.equal(read.status, 200);

    const erased = await admin().v1.admin.leads[":id"].$delete({
      param: { id: lead.id },
    });
    assert.equal(erased.status, 204);
    assert.equal(await t.leads.findById(lead.id), undefined);

    const gone = await admin().v1.admin.leads[":id"].$delete({
      param: { id: lead.id },
    });
    assert.equal(gone.status, 404);
  });
});
