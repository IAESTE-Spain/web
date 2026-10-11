import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { testClient } from "hono/testing";

import type { BroadcastFiltersInput } from "@iaeste/validators/broadcast";
import type { LeadStatus } from "@iaeste/validators/lead-admin";

import {
  adminHeaders,
  API_URL,
  createTestApp,
  jsonOf,
  WEB_URL,
} from "../../test-support/app";

let t = createTestApp();

async function seed(
  name: string,
  status: LeadStatus,
  extra: { committee?: string; locale?: "es" | "en" } = {},
) {
  const lead = await t.leads.insert({
    email: `${name.toLowerCase()}@example.com`,
    name,
    university: "UPV",
    universityKey: "upv",
    committee: extra.committee ?? null,
    degree: "Industrial",
    studyYear: "3",
    interest: "go_abroad",
    locale: extra.locale ?? "es",
    status,
    consentAt: t.clock.now(),
    unsubscribeToken: name.toLowerCase().padEnd(43, "x"),
  });
  assert.ok(lead);
  return lead;
}

const admin = () =>
  testClient(t.app, undefined, undefined, { headers: adminHeaders });

async function createDraft(
  filters: BroadcastFiltersInput = {},
  body = "Hola, {{name}}:\n\nNos vemos en la {{university}}.",
) {
  const res = await admin().v1.admin.broadcasts.$post({
    json: { subject: "Novedades para {{name}}", body, filters },
  });
  return jsonOf(res, 201);
}

beforeEach(async () => {
  t = createTestApp();
  await seed("Ana", "confirmed");
  await seed("Bea", "confirmed", { committee: "lleida", locale: "en" });
  await seed("Carlos", "pending");
  await seed("Dora", "unsubscribed");
});

describe("broadcast drafts", () => {
  it("rejects unknown placeholders", async () => {
    const res = await admin().v1.admin.broadcasts.$post({
      json: { subject: "Hola {{nombre}}", body: "Texto" },
    });
    assert.equal(res.status, 400);
    const body = (await res.json()) as { issues: { message: string }[] };
    assert.match(body.issues[0]?.message ?? "", /\{\{nombre\}\}/);
  });

  it("creates, edits, lists and deletes a draft", async () => {
    const draft = await createDraft();
    assert.equal(draft.status, "draft");
    assert.deepEqual(draft.stats.recipients, 0);

    const edited = await admin().v1.admin.broadcasts[":id"].$patch({
      param: { id: draft.id },
      json: { subject: "Nuevo asunto", filters: { committee: "lleida" } },
    });
    assert.equal(edited.status, 200);

    const list = await admin().v1.admin.broadcasts.$get({ query: {} });
    const page = await jsonOf(list, 200);
    assert.equal(page.total, 1);
    assert.equal(page.items[0]?.subject, "Nuevo asunto");
    assert.deepEqual(page.items[0].filters, { committee: ["lleida"] });

    const removed = await admin().v1.admin.broadcasts[":id"].$delete({
      param: { id: draft.id },
    });
    assert.equal(removed.status, 204);
  });

  it("counts only confirmed leads matching the filters", async () => {
    const count = async (filters: BroadcastFiltersInput) => {
      const res = await admin().v1.admin.broadcasts.audience.$post({
        json: { filters },
      });
      return (await jsonOf(res, 200)).recipients;
    };

    assert.equal(await count({}), 2);
    assert.equal(await count({ committee: "lleida" }), 1);
    assert.equal(await count({ locale: "es" }), 1);
  });

  it("previews with sample values", async () => {
    const res = await admin().v1.admin.broadcasts.preview.$post({
      json: {
        subject: "Hola {{name}}",
        body: "Te esperamos en la {{university}}.",
      },
    });
    const preview = await jsonOf(res, 200);

    assert.equal(preview.subject, "Hola Ana García");
    assert.match(
      preview.html,
      /Te esperamos en la Universitat Politècnica de València/,
    );
    assert.match(preview.text, /Darme de baja/);
  });

  it("sends a marked test copy", async () => {
    const draft = await createDraft();

    const res = await admin().v1.admin.broadcasts[":id"].test.$post({
      param: { id: draft.id },
      json: { to: "Editor@Example.com" },
    });

    assert.equal(res.status, 200);
    const [message] = t.email.outbox;
    assert.equal(message?.to, "editor@example.com");
    assert.equal(message.subject, "[Prueba] Novedades para Ana García");
  });
});

describe("POST /v1/admin/broadcasts/:id/send", () => {
  it("sends one personalised message per confirmed lead", async () => {
    const draft = await createDraft();

    const res = await admin().v1.admin.broadcasts[":id"].send.$post({
      param: { id: draft.id },
      json: { expectedRecipients: 2 },
    });

    assert.equal(res.status, 200);
    const sent = await jsonOf(res, 200);
    assert.equal(sent.status, "sent");
    assert.deepEqual(sent.stats, {
      recipients: 2,
      queued: 0,
      sent: 2,
      failed: 0,
      skipped: 0,
    });

    const byRecipient = new Map(t.email.outbox.map((m) => [m.to, m]));
    assert.deepEqual([...byRecipient.keys()].sort(), [
      "ana@example.com",
      "bea@example.com",
    ]);
    const ana = byRecipient.get("ana@example.com");
    assert.equal(ana?.subject, "Novedades para Ana");
    assert.match(ana.html, /Nos vemos en la UPV/);
    assert.equal(
      ana.headers?.["List-Unsubscribe"],
      `<${API_URL}/v1/unsubscribe?token=${"ana".padEnd(43, "x")}>`,
    );
    assert.equal(
      ana.headers["List-Unsubscribe-Post"],
      "List-Unsubscribe=One-Click",
    );
    assert.ok(
      ana.html.includes(`${WEB_URL}/es/baja?token=${"ana".padEnd(43, "x")}`),
    );
    assert.ok(
      byRecipient
        .get("bea@example.com")
        ?.html.includes(
          `${WEB_URL}/en/unsubscribed?token=${"bea".padEnd(43, "x")}`,
        ),
    );
  });

  it("never sends the same broadcast twice", async () => {
    const draft = await createDraft();
    const send = () =>
      admin().v1.admin.broadcasts[":id"].send.$post({
        param: { id: draft.id },
        json: { expectedRecipients: 2 },
      });

    assert.equal((await send()).status, 200);
    const again = await send();

    assert.equal(again.status, 409);
    assert.equal((await jsonOf(again, 409)).error, "already_sent");
    assert.equal(t.email.outbox.length, 2);
  });

  it("refuses when the audience changed since it was counted", async () => {
    const draft = await createDraft();

    const res = await admin().v1.admin.broadcasts[":id"].send.$post({
      param: { id: draft.id },
      json: { expectedRecipients: 5 },
    });

    assert.equal(res.status, 409);
    assert.deepEqual(await res.json(), {
      error: "recipient_count_changed",
      expected: 5,
      actual: 2,
    });
    assert.equal(t.email.outbox.length, 0);
  });

  it("refuses a draft stored with filters or placeholders it does not know", async () => {
    const draft = await createDraft();
    const stored = t.store.broadcasts.get(draft.id);
    assert.ok(stored);
    const outdated = { city: ["valencia"], committee: ["lleida"] };
    t.store.broadcasts.set(draft.id, {
      ...stored,
      body: "Nos vemos en {{city}}.",
      filters: outdated,
    });

    const res = await admin().v1.admin.broadcasts[":id"].send.$post({
      param: { id: draft.id },
      json: { expectedRecipients: 2 },
    });

    assert.equal(res.status, 409);
    assert.deepEqual(await res.json(), {
      error: "unsupported_draft",
      filters: ["city"],
      placeholders: ["city"],
    });
    assert.equal(t.email.outbox.length, 0);
    assert.equal(t.store.broadcasts.get(draft.id)?.status, "draft");
  });

  it("records failures per recipient and keeps the log", async () => {
    t.email.failFor("bea@example.com", "mailbox full");
    const draft = await createDraft();

    await admin().v1.admin.broadcasts[":id"].send.$post({
      param: { id: draft.id },
      json: { expectedRecipients: 2 },
    });
    const log = await admin().v1.admin.broadcasts[":id"].recipients.$get({
      param: { id: draft.id },
      query: {},
    });
    const page = await jsonOf(log, 200);
    assert.deepEqual(
      page.items.map(({ email, status, error }) => ({ email, status, error })),
      [
        { email: "ana@example.com", status: "sent", error: null },
        { email: "bea@example.com", status: "failed", error: "mailbox full" },
      ],
    );
  });

  it("does not edit or delete a sent broadcast", async () => {
    const draft = await createDraft();
    await admin().v1.admin.broadcasts[":id"].send.$post({
      param: { id: draft.id },
      json: { expectedRecipients: 2 },
    });

    const edit = await admin().v1.admin.broadcasts[":id"].$patch({
      param: { id: draft.id },
      json: { subject: "Otro" },
    });
    const remove = await admin().v1.admin.broadcasts[":id"].$delete({
      param: { id: draft.id },
    });

    assert.equal(edit.status, 409);
    assert.equal(remove.status, 409);
  });

  it("skips a lead who unsubscribed after the audience was taken", async () => {
    const draft = await createDraft();
    const ana = await t.leads.findByEmail("ana@example.com");
    assert.ok(ana);
    // Snapshot first, then unsubscribe, then resume.
    await t.broadcasts.claimForSending(draft.id, t.clock.now(), t.clock.now());
    await t.broadcasts.snapshotRecipients(draft.id, {});
    await t.leads.update(ana.id, { status: "unsubscribed" });
    await t.broadcasts.finish(draft.id, { status: "failed", error: "crash" });

    const res = await admin().v1.admin.broadcasts[":id"].send.$post({
      param: { id: draft.id },
      json: { expectedRecipients: 0 },
    });

    const sent = await jsonOf(res, 200);
    assert.equal(sent.stats.skipped, 1);
    assert.equal(sent.stats.sent, 1);
    assert.deepEqual(
      t.email.outbox.map((m) => m.to),
      ["bea@example.com"],
    );
  });

  describe("after a send stopped", () => {
    const send = (id: string) =>
      admin().v1.admin.broadcasts[":id"].send.$post({
        param: { id },
        json: { expectedRecipients: 2 },
      });
    const everyone = {
      recipients: 2,
      queued: 0,
      sent: 2,
      failed: 0,
      skipped: 0,
    };

    it("copies the audience when resuming a send that stopped before it", async () => {
      const draft = await createDraft();
      const snapshot = t.broadcasts.snapshotRecipients.bind(t.broadcasts);
      t.broadcasts.snapshotRecipients = () => {
        t.broadcasts.snapshotRecipients = snapshot;
        return Promise.reject(new Error("connection lost"));
      };

      const failed = await jsonOf(await send(draft.id), 502);
      assert.equal(failed.error, "send_failed");
      assert.equal(failed.broadcast?.status, "failed");
      assert.equal(t.email.outbox.length, 0);

      const resumed = await jsonOf(await send(draft.id), 200);
      assert.equal(resumed.status, "sent");
      assert.deepEqual(resumed.stats, everyone);
      assert.deepEqual(t.email.outbox.map((m) => m.to).sort(), [
        "ana@example.com",
        "bea@example.com",
      ]);
    });

    it("leaves a batch the provider did not take queued, and resends it", async () => {
      const draft = await createDraft();
      const sendBatch = t.email.sendBatch.bind(t.email);
      t.email.sendBatch = (messages) => {
        t.email.sendBatch = sendBatch;
        return Promise.resolve(
          messages.map(() => ({
            ok: false as const,
            error: "rate_limit_exceeded: slow down",
            retryable: true,
          })),
        );
      };

      const failed = await jsonOf(await send(draft.id), 502);
      assert.equal(failed.broadcast?.status, "failed");
      assert.match(failed.broadcast.lastError ?? "", /rate_limit_exceeded/);
      assert.deepEqual(failed.broadcast.stats, {
        ...everyone,
        queued: 2,
        sent: 0,
      });

      const resumed = await jsonOf(await send(draft.id), 200);
      assert.deepEqual(resumed.stats, everyone);
      assert.equal(t.email.outbox.length, 2);
    });

    it("sends the draft as it was when the send claimed it", async () => {
      const draft = await createDraft();
      const claim = t.broadcasts.claimForSending.bind(t.broadcasts);
      t.broadcasts.claimForSending = async (...args) => {
        await t.broadcasts.updateDraft(draft.id, { subject: "Editado" });
        return claim(...args);
      };

      await jsonOf(await send(draft.id), 200);

      assert.deepEqual(
        t.email.outbox.map((m) => m.subject),
        ["Editado", "Editado"],
      );
    });
  });

  it("answers 404 for an unknown broadcast", async () => {
    const res = await admin().v1.admin.broadcasts[":id"].send.$post({
      param: { id: crypto.randomUUID() },
      json: { expectedRecipients: 0 },
    });
    assert.equal(res.status, 404);
  });
});
