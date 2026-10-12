import assert from "node:assert/strict";
import { describe, it } from "node:test";

import type { EmailMessage, ResendClient } from "./sender";
import {
  BATCH_SIZE,
  createConsoleSender,
  createResendSender,
  unsubscribeHeaders,
} from "./sender";

interface BatchCall {
  payload: { to: string; from: string; headers?: Record<string, string> }[];
  options: { idempotencyKey?: string; batchValidation?: string };
}

/** A Resend double that records calls and answers from a script. */
function fakeResend(
  answer: (call: BatchCall, index: number) => unknown = (call) => ({
    data: { data: call.payload.map((_, i) => ({ id: `id-${i}` })), errors: [] },
    error: null,
  }),
) {
  const calls: BatchCall[] = [];
  const sends: unknown[] = [];
  const client = {
    batch: {
      send: (payload: BatchCall["payload"], options: BatchCall["options"]) => {
        const call = { payload, options };
        calls.push(call);
        return Promise.resolve(answer(call, calls.length - 1));
      },
    },
    emails: {
      send: (payload: unknown) => {
        sends.push(payload);
        return Promise.resolve({ data: { id: "single" }, error: null });
      },
    },
  } as unknown as ResendClient;
  return { client, calls, sends };
}

const message = (to: string): EmailMessage => ({
  to,
  subject: "Hola",
  html: "<p>Hola</p>",
  text: "Hola",
  headers: unsubscribeHeaders(`https://api.example/v1/unsubscribe?token=${to}`),
});

const messages = (count: number) =>
  Array.from({ length: count }, (_, i) => message(`p${i}@example.com`));

describe("createResendSender", () => {
  it("sends one message per recipient in chunks of 100", async () => {
    const { client, calls } = fakeResend();
    const sender = createResendSender({
      apiKey: "k",
      from: "IAESTE <a@b.c>",
      client,
      pauseMs: 0,
    });

    const results = await sender.sendBatch(messages(250), {
      idempotencyKey: "b1",
    });

    assert.deepEqual(
      calls.map((call) => call.payload.length),
      [BATCH_SIZE, BATCH_SIZE, 50],
    );
    assert.ok(
      calls.every((call) =>
        call.payload.every((p) => typeof p.to === "string"),
      ),
    );
    assert.equal(calls[0]?.payload[0]?.from, "IAESTE <a@b.c>");
    assert.equal(
      calls[0].payload[0].headers?.["List-Unsubscribe-Post"],
      "List-Unsubscribe=One-Click",
    );
    assert.equal(results.length, 250);
    assert.ok(results.every((result) => result.ok));

    const keys = calls.map((call) => call.options.idempotencyKey);
    assert.equal(new Set(keys).size, 3);
    assert.ok(keys.every((key) => key?.startsWith("b1:")));
  });

  it("maps per-message rejections in a permissive batch", async () => {
    const { client } = fakeResend(() => ({
      data: {
        data: [{ id: "a" }, { id: "c" }],
        errors: [{ index: 1, message: "invalid to" }],
      },
      error: null,
    }));
    const sender = createResendSender({
      apiKey: "k",
      from: "a@b.c",
      client,
      pauseMs: 0,
    });

    const results = await sender.sendBatch(messages(3));

    assert.deepEqual(results, [
      { ok: true, id: "a" },
      { ok: false, error: "invalid to" },
      { ok: true, id: "c" },
    ]);
  });

  it("reports a failed chunk per message and carries on", async () => {
    const { client, calls } = fakeResend((call, index) =>
      index === 0
        ? {
            data: null,
            error: {
              name: "validation_error",
              message: "bad",
              statusCode: 422,
            },
          }
        : {
            data: { data: call.payload.map(() => ({ id: "ok" })), errors: [] },
            error: null,
          },
    );
    const sender = createResendSender({
      apiKey: "k",
      from: "a@b.c",
      client,
      pauseMs: 0,
    });

    const results = await sender.sendBatch(messages(150));

    assert.equal(calls.length, 2, "validation errors are not retried");
    assert.equal(results.filter((r) => !r.ok).length, 100);
    assert.deepEqual(results[0], {
      ok: false,
      error: "validation_error: bad",
      retryable: true,
    });
    assert.equal(results.filter((r) => r.ok).length, 50);
  });

  it("retries rate limits and network errors", async () => {
    const { client, calls } = fakeResend((call, index) => {
      if (index === 0) {
        return {
          data: null,
          error: {
            name: "rate_limit_exceeded",
            message: "slow down",
            statusCode: 429,
          },
        };
      }
      if (index === 1) throw new Error("socket hang up");
      return {
        data: { data: call.payload.map(() => ({ id: "ok" })), errors: [] },
        error: null,
      };
    });
    const sender = createResendSender({
      apiKey: "k",
      from: "a@b.c",
      client,
      pauseMs: 0,
    });

    const results = await sender.sendBatch(messages(2));

    assert.equal(calls.length, 3);
    assert.ok(results.every((result) => result.ok));
  });

  it("returns an error result from a single send instead of throwing", async () => {
    const client = {
      emails: {
        send: () =>
          Promise.resolve({
            data: null,
            error: {
              name: "invalid_from_address",
              message: "no",
              statusCode: 422,
            },
          }),
      },
      batch: { send: () => Promise.reject(new Error("unused")) },
    } as unknown as ResendClient;
    const sender = createResendSender({
      apiKey: "k",
      from: "a@b.c",
      client,
      pauseMs: 0,
    });

    assert.deepEqual(await sender.send(message("a@example.com")), {
      ok: false,
      error: "invalid_from_address: no",
    });
  });
});

describe("createConsoleSender", () => {
  it("prints the text part so links can be followed", async () => {
    const lines: string[] = [];
    const sender = createConsoleSender((line) => lines.push(line));

    const result = await sender.send({
      ...message("a@example.com"),
      text: "Enlace: https://x",
    });

    assert.equal(result.ok, true);
    assert.match(lines[0] ?? "", /to=a@example.com/);
    assert.match(lines[0] ?? "", /Enlace: https:\/\/x/);
  });
});
