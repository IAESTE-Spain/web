import type { EmailMessage, EmailSender, SendResult } from "./sender";

export interface MemorySender extends EmailSender {
  /** Every message handed to the sender, including failed ones. */
  readonly outbox: EmailMessage[];
  /** Addresses whose messages fail from now on. */
  failFor(address: string, error?: string): void;
  clear(): void;
}

/** An in-memory `EmailSender` for tests. */
export function createMemorySender(): MemorySender {
  const outbox: EmailMessage[] = [];
  const failures = new Map<string, string>();
  let counter = 0;

  const deliver = (message: EmailMessage): SendResult => {
    outbox.push(message);
    const error = failures.get(message.to);
    if (error !== undefined) return { ok: false, error };
    counter += 1;
    return { ok: true, id: `memory-${counter}` };
  };

  return {
    outbox,
    failFor(address, error = "rejected by test") {
      failures.set(address, error);
    },
    clear() {
      outbox.length = 0;
      failures.clear();
    },
    send: (message) => Promise.resolve(deliver(message)),
    sendBatch: (messages) => Promise.resolve(messages.map(deliver)),
  };
}
