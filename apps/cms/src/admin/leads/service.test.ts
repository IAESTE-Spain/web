import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { emptyFilters } from "../filters";
import {
  administrator,
  downApi,
  editor,
  fakeApi,
  json,
  TOKEN,
} from "../test-support/fake-api";
import {
  deleteLead,
  exportLeads,
  listLeads,
  listUncoveredCities,
} from "./service";

const page = { items: [], total: 0, page: 2, pageSize: 50 };

describe("listLeads", () => {
  it("sends the filters, the page and the service token", async () => {
    const { api, calls } = fakeApi(() => json(page));

    const result = await listLeads(
      api,
      { ...emptyFilters, status: ["pending", "confirmed"], city: "Zaragoza" },
      2,
    );

    assert.deepEqual(result, { ok: true, data: page });
    const [call] = calls;
    assert.ok(call);
    assert.equal(call.url.pathname, "/v1/admin/leads");
    assert.deepEqual(call.url.searchParams.getAll("status"), [
      "pending",
      "confirmed",
    ]);
    assert.equal(call.url.searchParams.get("city"), "Zaragoza");
    assert.equal(call.url.searchParams.get("page"), "2");
    assert.equal(call.url.searchParams.get("pageSize"), "50");
    assert.equal(call.headers.get("authorization"), `Bearer ${TOKEN}`);
  });

  it("reports an API that is down instead of throwing", async () => {
    const result = await listLeads(downApi(), emptyFilters, 1);
    assert.equal(!result.ok && result.error.code, "unreachable");
  });

  it("maps a rejected token", async () => {
    const { api } = fakeApi(() => json({ error: "unauthorized" }, 401));
    const result = await listLeads(api, emptyFilters, 1);
    assert.equal(!result.ok && result.error.code, "api_unauthorized");
  });
});

describe("listUncoveredCities", () => {
  it("passes each committee city once", async () => {
    const items = [
      {
        city: "Zaragoza",
        leads: 2,
        confirmed: 1,
        latestAt: "2026-09-01T00:00:00.000Z",
      },
    ];
    const { api, calls } = fakeApi(() => json({ items }));

    const result = await listUncoveredCities(api, [
      "Valencia",
      "valencia",
      "Lleida",
      "Lleida",
    ]);

    assert.deepEqual(result, { ok: true, data: items });
    assert.deepEqual(calls[0]?.url.searchParams.getAll("committee"), [
      "Valencia",
      "valencia",
      "Lleida",
    ]);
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

    const response = await exportLeads(api, editor, {
      status: "confirmed",
      locale: ["en", "xx"],
      page: "3",
    });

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

  it("refuses without a session and never calls the API", async () => {
    const { api, calls } = fakeApi(() => new Response(csv));
    const response = await exportLeads(api, null, {});
    assert.equal(response.status, 401);
    assert.equal(calls.length, 0);
  });

  it("answers 502 with a readable message when the API is down", async () => {
    const response = await exportLeads(downApi(), editor, {});
    assert.equal(response.status, 502);
    assert.match(await response.text(), /No se puede conectar/);
  });
});
