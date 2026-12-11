import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { emptyFilters } from "../filters";
import {
  administrator,
  committeeEditor,
  downApi,
  editor,
  fakeApi,
  json,
  TOKEN,
} from "../test-support/fake-api";
import { committeeLabel, leadsCommittee } from "./committees";
import {
  deleteLead,
  exportLeads,
  getLead,
  listLeads,
  listUncoveredUniversities,
  setJoined,
} from "./service";

const page = { items: [], total: 0, page: 2, pageSize: 50 };

/** Committee 7, the committee editor's, is Valencia. */
const slugOf = (id: number | string) =>
  id === 7
    ? Promise.resolve("valencia")
    : Promise.reject(new Error(`No committee ${id}`));

describe("leadsCommittee", () => {
  it("limits a committee editor to their committee", async () => {
    assert.equal(await leadsCommittee(committeeEditor, slugOf), "valencia");
  });

  it("gives national staff every lead without a lookup", async () => {
    const never = () => Promise.reject(new Error("looked up"));
    assert.equal(await leadsCommittee(editor, never), null);
    assert.equal(
      await leadsCommittee({ ...administrator, committee: 7 }, never),
      null,
    );
  });

  it("fails rather than widen a committee editor's view", async () => {
    await assert.rejects(
      leadsCommittee({ ...committeeEditor, committee: 9 }, slugOf),
    );
  });
});

describe("committeeLabel", () => {
  const options = [
    { value: "none", label: "Sin comité" },
    { value: "valencia", label: "Valencia" },
  ];
  it("names a committee by its city", () => {
    assert.equal(committeeLabel("valencia", options), "Valencia");
    assert.equal(committeeLabel(null, options), "Sin comité");
    assert.equal(committeeLabel("gone", options), "gone");
  });
});

describe("listLeads", () => {
  it("sends the filters, the page and the service token", async () => {
    const { api, calls } = fakeApi(() => json(page));

    const result = await listLeads(
      api,
      {
        ...emptyFilters,
        status: ["pending", "confirmed"],
        committee: ["zaragoza"],
      },
      2,
      null,
    );

    assert.deepEqual(result, { ok: true, data: page });
    const [call] = calls;
    assert.ok(call);
    assert.equal(call.url.pathname, "/v1/admin/leads");
    assert.deepEqual(call.url.searchParams.getAll("status"), [
      "pending",
      "confirmed",
    ]);
    assert.equal(call.url.searchParams.get("committee"), "zaragoza");
    assert.equal(call.url.searchParams.get("page"), "2");
    assert.equal(call.url.searchParams.get("pageSize"), "50");
    assert.equal(call.headers.get("authorization"), `Bearer ${TOKEN}`);
  });

  it("forces a committee editor's committee", async () => {
    const { api, calls } = fakeApi(() => json(page));

    await listLeads(
      api,
      { ...emptyFilters, committee: ["sevilla", "none"] },
      1,
      "valencia",
    );

    assert.deepEqual(calls[0]?.url.searchParams.getAll("committee"), [
      "valencia",
    ]);
  });

  it("reports an API that is down instead of throwing", async () => {
    const result = await listLeads(downApi(), emptyFilters, 1, null);
    assert.equal(!result.ok && result.error.code, "unreachable");
  });

  it("maps a rejected token", async () => {
    const { api } = fakeApi(() => json({ error: "unauthorized" }, 401));
    const result = await listLeads(api, emptyFilters, 1, null);
    assert.equal(!result.ok && result.error.code, "api_unauthorized");
  });
});

describe("getLead", () => {
  const id = "5f0c7c1e-8a44-4a3e-9d0a-1c1b1f0e6a11";
  const lead = { id, name: "Ana", committee: "sevilla" };

  it("hides another committee's lead from a committee editor", async () => {
    const { api } = fakeApi(() => json(lead));

    const other = await getLead(api, id, "valencia");
    const own = await getLead(api, id, "sevilla");
    const national = await getLead(api, id, null);

    assert.equal(!other.ok && other.error.code, "not_found");
    assert.equal(own.ok, true);
    assert.equal(national.ok, true);
  });
});

describe("listUncoveredUniversities", () => {
  it("reads the report", async () => {
    const items = [
      {
        university: "Universidad de Soria",
        leads: 2,
        confirmed: 1,
        latestAt: "2026-09-01T00:00:00.000Z",
      },
    ];
    const { api, calls } = fakeApi(() => json({ items }));

    const result = await listUncoveredUniversities(api);

    assert.deepEqual(result, { ok: true, data: items });
    assert.equal(
      calls[0]?.url.pathname,
      "/v1/admin/leads/uncovered-universities",
    );
  });
});

describe("setJoined", () => {
  const id = "5f0c7c1e-8a44-4a3e-9d0a-1c1b1f0e6a11";
  const answering = (committee: string) =>
    fakeApi(() => json({ id, name: "Ana", committee }));

  it("marks a lead of the committee editor's own committee", async () => {
    const { api, calls } = answering("valencia");

    const result = await setJoined(api, committeeEditor, id, true, slugOf);

    assert.deepEqual(result, { ok: true, data: null });
    assert.equal(calls[1]?.method, "PATCH");
    assert.deepEqual(calls[1].body, { joined: true });
  });

  it("refuses another committee's lead, and anyone signed out", async () => {
    const { api, calls } = answering("sevilla");

    const other = await setJoined(api, committeeEditor, id, true, slugOf);
    const anonymous = await setJoined(api, null, id, true, slugOf);

    assert.equal(!other.ok && other.error.code, "not_found");
    assert.equal(!anonymous.ok && anonymous.error.code, "unauthenticated");
    assert.ok(calls.every((call) => call.method === "GET"));
  });
});

describe("deleteLead", () => {
  const id = "5f0c7c1e-8a44-4a3e-9d0a-1c1b1f0e6a11";

  it("is for administrators only", async () => {
    const { api, calls } = fakeApi(() => new Response(null, { status: 204 }));

    const asEditor = await deleteLead(api, editor, id);
    const anonymous = await deleteLead(api, null, id);

    assert.equal(!asEditor.ok && asEditor.error.code, "forbidden");
    assert.equal(!anonymous.ok && anonymous.error.code, "unauthenticated");
    assert.equal(calls.length, 0);
  });

  it("deletes for an administrator", async () => {
    const { api, calls } = fakeApi(() => new Response(null, { status: 204 }));

    const result = await deleteLead(api, administrator, id);

    assert.deepEqual(result, { ok: true, data: null });
    assert.equal(calls[0]?.method, "DELETE");
    assert.equal(calls[0].url.pathname, `/v1/admin/leads/${id}`);
  });

  it("maps a lead that is already gone", async () => {
    const { api } = fakeApi(() => json({ error: "not_found" }, 404));
    const result = await deleteLead(api, administrator, id);
    assert.equal(!result.ok && result.error.code, "not_found");
  });
});

describe("exportLeads", () => {
  const csv = "﻿id,email\n1,a@example.com\n";

  it("streams the API's file with the table's filters", async () => {
    const { api, calls } = fakeApi(
      () =>
        new Response(csv, {
          headers: { "Content-Type": "text/csv; charset=utf-8" },
        }),
    );

    const response = await exportLeads(
      api,
      editor,
      { status: "confirmed", locale: ["en", "xx"], page: "3" },
      slugOf,
    );

    assert.equal(response.status, 200);
    // Byte for byte, byte-order mark included, so Excel reads UTF-8.
    const bytes = Buffer.from(await response.arrayBuffer());
    assert.deepEqual(bytes, Buffer.from(csv, "utf8"));
    assert.match(
      response.headers.get("content-disposition") ?? "",
      /attachment; filename="contactos-\d{4}-\d{2}-\d{2}\.csv"/,
    );
    const url = calls[0]?.url;
    assert.equal(url?.pathname, "/v1/admin/leads/export.csv");
    assert.equal(url.searchParams.get("status"), "confirmed");
    assert.deepEqual(url.searchParams.getAll("locale"), ["en"]);
    assert.equal(url.searchParams.has("page"), false);
  });

  it("exports only a committee editor's committee", async () => {
    const { api, calls } = fakeApi(() => new Response(csv));

    const response = await exportLeads(
      api,
      committeeEditor,
      { committee: ["sevilla", "none"] },
      slugOf,
    );

    assert.equal(response.status, 200);
    assert.deepEqual(calls[0]?.url.searchParams.getAll("committee"), [
      "valencia",
    ]);
  });

  it("refuses without a session and never calls the API", async () => {
    const { api, calls } = fakeApi(() => new Response(csv));
    const response = await exportLeads(api, null, {}, slugOf);
    assert.equal(response.status, 401);
    assert.equal(calls.length, 0);
  });

  it("answers 502 with a readable message when the API is down", async () => {
    const response = await exportLeads(downApi(), editor, {}, slugOf);
    assert.equal(response.status, 502);
    assert.match(await response.text(), /No se puede conectar/);
  });
});
