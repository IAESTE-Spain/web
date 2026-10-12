import { createHash } from "node:crypto";
import { Resend } from "resend";

/** One message to one recipient. */
export interface EmailMessage {
  to: string;
  subject: string;
  html: string;
  text?: string;
  replyTo?: string;
  headers?: Record<string, string>;
}

/**
 * What the provider said about one message. Failures carry its reason.
 * `retryable` marks a message whose whole batch request failed, so the
 * provider never judged the message itself and sending it again can work.
 */
export type SendResult =
  { ok: true; id: string } | { ok: false; error: string; retryable?: boolean };

export interface SendBatchOptions {
  /**
   * Prefix for provider idempotency keys, e.g. the broadcast id. Each chunk
   * gets its own key derived from its recipients, so retrying a send does
   * not deliver twice.
   */
  idempotencyKey?: string;
}

export interface EmailSender {
  send(message: EmailMessage): Promise<SendResult>;
  /**
   * Sends one message per recipient, never one message to many. Returns one
   * result per message, in the same order. A failed chunk is reported per
   * message as `retryable`; it does not stop the chunks after it.
   */
  sendBatch(
    messages: readonly EmailMessage[],
    options?: SendBatchOptions,
  ): Promise<SendResult[]>;
}

/** Resend's limit for one batch request. */
export const BATCH_SIZE = 100;

/**
 * Headers that let mail clients show an unsubscribe button and unsubscribe
 * with one POST to `url` (RFC 2369 and RFC 8058). Required by Gmail and
 * Yahoo for bulk mail.
 */
export function unsubscribeHeaders(url: string): Record<string, string> {
  return {
    "List-Unsubscribe": `<${url}>`,
    "List-Unsubscribe-Post": "List-Unsubscribe=One-Click",
  };
}

export function chunk<T>(items: readonly T[], size: number): T[][] {
  const chunks: T[][] = [];
  for (let start = 0; start < items.length; start += size) {
    chunks.push(items.slice(start, start + size));
  }
  return chunks;
}

/** The part of the Resend SDK this module uses. Tests pass a fake. */
export type ResendClient = Pick<Resend, "emails" | "batch">;

export interface ResendSenderConfig {
  apiKey: string;
  /** Sender, e.g. `IAESTE Spain <hola@iaeste.es>`. */
  from: string;
  client?: ResendClient;
  /**
   * Pause between batch requests, to stay under the account's request rate
   * (two per second by default).
   */
  pauseMs?: number;
  /** Attempts per request when Resend rate-limits or fails on its side. */
  maxAttempts?: number;
}

interface ResendError {
  message: string;
  statusCode: number | null;
  name: string;
}

function isRetryable(error: ResendError): boolean {
  return (
    error.name === "rate_limit_exceeded" ||
    error.statusCode === 429 ||
    (error.statusCode ?? 0) >= 500
  );
}

const sleep = (ms: number) =>
  new Promise<void>((resolve) => setTimeout(resolve, ms));

function describe(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

export function createResendSender({
  apiKey,
  from,
  client = new Resend(apiKey),
  pauseMs = 600,
  maxAttempts = 3,
}: ResendSenderConfig): EmailSender {
  const payload = (message: EmailMessage) => ({
    from,
    to: message.to,
    subject: message.subject,
    html: message.html,
    ...(message.text === undefined ? {} : { text: message.text }),
    ...(message.replyTo === undefined ? {} : { replyTo: message.replyTo }),
    ...(message.headers === undefined ? {} : { headers: message.headers }),
  });

  /** Runs a Resend call, retrying rate limits and server errors. */
  async function withRetry<T>(
    call: () => Promise<
      { data: T; error: null } | { data: null; error: ResendError }
    >,
  ): Promise<{ ok: true; data: T } | { ok: false; error: string }> {
    let lastError = "unknown error";
    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
      try {
        const { data, error } = await call();
        if (!error) return { ok: true, data };
        lastError = `${error.name}: ${error.message}`;
        if (!isRetryable(error)) break;
      } catch (error) {
        // Network failures throw instead of returning an error.
        lastError = describe(error);
      }
      if (attempt < maxAttempts) await sleep(pauseMs * 2 ** attempt);
    }
    return { ok: false, error: lastError };
  }

  return {
    async send(message) {
      const result = await withRetry(() =>
        client.emails.send(payload(message)),
      );
      return result.ok
        ? { ok: true, id: result.data.id }
        : { ok: false, error: result.error };
    },

    async sendBatch(messages, options = {}) {
      const results: SendResult[] = [];

      for (const [index, group] of chunk(messages, BATCH_SIZE).entries()) {
        if (index > 0) await sleep(pauseMs);

        const idempotencyKey =
          options.idempotencyKey === undefined
            ? undefined
            : `${options.idempotencyKey}:${createHash("sha256")
                .update(group.map((message) => message.to).join("\n"))
                .digest("hex")
                .slice(0, 32)}`;

        const response = await withRetry(() =>
          client.batch.send(group.map(payload), {
            batchValidation: "permissive",
            ...(idempotencyKey ? { idempotencyKey } : {}),
          }),
        );

        if (!response.ok) {
          results.push(
            ...group.map((): SendResult => ({
              ok: false,
              error: response.error,
              retryable: true,
            })),
          );
          continue;
        }

        // In permissive mode Resend accepts the valid messages, lists the
        // rejected ones by index, and returns ids for the accepted ones in
        // order.
        const rejected = new Map(
          response.data.errors.map((error) => [error.index, error.message]),
        );
        const ids = response.data.data.map((entry) => entry.id);
        let next = 0;
        group.forEach((_, position) => {
          const reason = rejected.get(position);
          if (reason !== undefined) {
            results.push({ ok: false, error: reason });
            return;
          }
          const id = ids[next++];
          results.push(
            id === undefined
              ? { ok: false, error: "no message id in the provider response" }
              : { ok: true, id },
          );
        });
      }

      return results;
    },
  };
}

/**
 * Prints emails instead of sending them. For development without a Resend
 * key: the plain-text version includes every link, so the opt-in flow can be
 * followed from the terminal.
 */
export function createConsoleSender(
  log: (line: string) => void = console.info,
): EmailSender {
  let counter = 0;
  const print = (message: EmailMessage): SendResult => {
    counter += 1;
    const id = `console-${counter}`;
    log(
      [
        `[email] ${id} to=${message.to} subject=${JSON.stringify(message.subject)}`,
        ...Object.entries(message.headers ?? {}).map(
          ([name, value]) => `  ${name}: ${value}`,
        ),
        message.text ?? "(no text part)",
      ].join("\n"),
    );
    return { ok: true, id };
  };

  return {
    send: (message) => Promise.resolve(print(message)),
    sendBatch: (messages) => Promise.resolve(messages.map(print)),
  };
}
