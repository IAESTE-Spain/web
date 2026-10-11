import assert from "node:assert/strict";
import { describe, it } from "node:test";

import type { BroadcastRecord } from "@iaeste/validators/broadcast";

import { emptyFilters } from "../filters";
import {
  committeeEditor,
  editor,
  fakeApi,
  json,
} from "../test-support/fake-api";
import {
  countAudience,
  deleteDraft,
  previewContent,
  saveDraft,
  sendBroadcast,
  sendTest,
} from "./service";

const id = "0d6f7a3e-3f4b-4c55-8a2e-6c1d2b3a4f50";

const broadcast: BroadcastRecord = {
  id,
  subject: "Hola",
  body: "Texto",
  filters: {},
  status: "sent",
  stats: { recipients: 2, queued: 0, sent: 2, failed: 0, skipped: 0 },
  lastError: null,
  createdAt: "2026-09-24T10:00:00.000Z",
  updatedAt: "2026-09-24T10:00:00.000Z",
  sendStartedAt: "2026-09-24T10:00:00.000Z",
  sentAt: "2026-09-24T10:00:01.000Z",
};

describe("every broadcast action is for national staff", () => {
  const callers = [
    { who: "an anonymous caller", user: null, code: "unauthenticated" },
    { who: "a committee editor", user: committeeEditor, code: "forbidden" },
  ] as const;
  for (const { who, user, code } of callers) {
    it(`never reaches the API for ${who}`, async () => {
      const { api, calls } = fakeApi(() => json({}));
      const results = await Promise.all([
        saveDraft(api, user, {
          subject: "a",
          body: "b",
          filters: emptyFilters,
        }),
        deleteDraft(api, user, id),
        countAudience(api, user, emptyFilters),
        previewContent(api, user, { subject: "a", body: "b", locale: "es" }),
        sendTest(api, user, id, "es"),
        sendBroadcast(api, user, id, 2),
      ]);
      for (const result of results) {
        assert.equal(!result.ok && result.error.code, code);
      }
      assert.equal(calls.length, 0);
    });
  }
});

describe("saveDraft", () => {
  it("catches unknown placeholders before calling the API", async () => {
    const { api, calls } = fakeApi(() => json(broadcast, 201));
    const result = await saveDraft(api, editor, {
      subject: "Hola {{nombre}}",
      body: "",
      filters: emptyFilters,
    });
    assert.equal(result.ok, false);
    const { fields } = result.error;
    assert.match(fields?.subject ?? "", /\{\{nombre\}\} no existe/);
    assert.match(fields?.body ?? "", /Escribe el mensaje/);
    assert.equal(calls.length, 0);
  });

  it("creates a draft without a status filter", async () => {
    const { api, calls } = fakeApi(() => json(broadcast, 201));
    await saveDraft(api, editor, {
      subject: " Hola {{name}} ",
      body: "Texto",
      filters: {
        ...emptyFilters,
        status: ["pending"],
        committee: ["zaragoza"],
      },
    });
    assert.equal(calls[0]?.method, "POST");
    assert.deepEqual(calls[0].body, {
      subject: "Hola {{name}}",
      body: "Texto",
      filters: { committee: ["zaragoza"] },
    });
  });

  it("updates an existing draft and maps a sent one", async () => {
    const { api, calls } = fakeApi(() => json({ error: "not_draft" }, 409));
    const result = await saveDraft(api, editor, {
      id,
      subject: "Hola",
      body: "Texto",
      filters: emptyFilters,
    });
    assert.equal(calls[0]?.method, "PATCH");
    assert.equal(calls[0].url.pathname, `/v1/admin/broadcasts/${id}`);
    assert.equal(!result.ok && result.error.code, "not_draft");
  });
});

describe("countAudience", () => {
  it("sends the filters and returns the count", async () => {
    const { api, calls } = fakeApi(() => json({ recipients: 7 }));
    const result = await countAudience(api, editor, {
      ...emptyFilters,
      locale: ["en"],
    });
    assert.deepEqual(result, { ok: true, data: 7 });
    assert.deepEqual(calls[0]?.body, { filters: { locale: ["en"] } });
  });
});

describe("sendTest", () => {
  it("sends to the signed-in user's address", async () => {
    const { api, calls } = fakeApi(() =>
      json({ status: "sent", messageId: "m1" }),
    );
    const result = await sendTest(api, editor, id, "en");
    assert.deepEqual(result, { ok: true, data: { to: editor.email } });
    assert.deepEqual(calls[0]?.body, { to: editor.email, locale: "en" });
  });
});

describe("sendBroadcast", () => {
  it("passes the confirmed count", async () => {
    const { api, calls } = fakeApi(() => json(broadcast));
    const result = await sendBroadcast(api, editor, id, 2);
    assert.equal(result.ok, true);
    assert.deepEqual(calls[0]?.body, { expectedRecipients: 2 });
  });

  it("reports a changed audience with the new count", async () => {
    const { api } = fakeApi(() =>
      json({ error: "recipient_count_changed", expected: 2, actual: 3 }, 409),
    );
    const result = await sendBroadcast(api, editor, id, 2);
    assert.equal(result.ok, false);
    assert.equal(result.error.code, "recipient_count_changed");
    assert.equal(result.error.actual, 3);
    assert.match(result.error.message, /3 personas, no 2 personas/);
    assert.match(result.error.message, /No se ha enviado nada/);
  });

  it("reports a draft stored with filters or placeholders that do not exist", async () => {
    const { api } = fakeApi(() =>
      json(
        {
          error: "unsupported_draft",
          filters: ["city"],
          placeholders: ["city"],
        },
        409,
      ),
    );
    const result = await sendBroadcast(api, editor, id, 2);
    assert.equal(result.ok, false);
    assert.equal(result.error.code, "unsupported_draft");
    assert.match(result.error.message, /filtros de destinatarios .*\(city\)/);
    assert.match(result.error.message, /marcadores .*\(\{\{city\}\}\)/);
    assert.match(result.error.message, /No se ha enviado nada/);
  });

  it("maps the other refusals with the broadcast", async () => {
    const cases = [
      [409, "already_sent", /ya se había enviado/],
      [409, "send_in_progress", /otra sesión/],
      [502, "send_failed", /reanudarlo/],
    ] as const;
    for (const [status, error, message] of cases) {
      const { api } = fakeApi(() =>
        json({ error, detail: "rate limited", broadcast }, status),
      );
      const result = await sendBroadcast(api, editor, id, 2);
      assert.equal(result.ok, false);
      assert.equal(result.error.code, error);
      assert.match(result.error.message, message);
      assert.equal(result.error.broadcast?.id, id);
    }
  });
});
