import assert from "node:assert/strict";

import type { MemorySender } from "@iaeste/email/testing";
import type { LeadFormInput } from "@iaeste/validators/lead";
import { createMemorySender } from "@iaeste/email/testing";

import type { AppOptions } from "../app";
import { createApp } from "../app";
import { silentLogger } from "../lib/logger";
import {
  createMemoryBroadcastRepository,
  createMemoryLeadRepository,
  createMemoryStore,
} from "./memory-repositories";

export const ADMIN_TOKEN = "test-admin-token-0000000000000000000000";
export const API_URL = "https://api.example.test";
export const WEB_URL = "https://web.example.test";
export const NOTIFY_TO = "team@example.test";

/** A clock tests can move forward. */
export function createClock(start = "2026-03-02T10:00:00.000Z") {
  let current = new Date(start);
  return {
    now: () => new Date(current),
    advance(ms: number) {
      current = new Date(current.getTime() + ms);
    },
  };
}

/** An app wired to in-memory storage and a memory email sender. */
export function createTestApp(overrides: Partial<AppOptions> = {}) {
  const clock = createClock();
  const store = createMemoryStore();
  const email: MemorySender = createMemorySender();
  const leads = createMemoryLeadRepository(store, clock.now);
  const broadcasts = createMemoryBroadcastRepository(store, clock.now);

  const app = createApp({
    corsOrigins: [WEB_URL],
    logRequests: false,
    adminToken: ADMIN_TOKEN,
    links: { apiPublicUrl: API_URL, webPublicUrl: WEB_URL },
    leadsNotifyTo: NOTIFY_TO,
    leads,
    broadcasts,
    email,
    logger: silentLogger,
    now: clock.now,
    ...overrides,
  });

  return { app, clock, store, email, leads, broadcasts };
}

export const adminHeaders = {
  authorization: `Bearer ${ADMIN_TOKEN}`,
  "content-type": "application/json",
};

export const validLead = {
  name: "Ana García",
  email: "ana@example.com",
  city: "Valencia",
  university: "Universitat Politècnica de València",
  degree: "Ingeniería Informática",
  studyYear: "3",
  interest: "go_abroad",
  locale: "es",
  consent: true,
} satisfies LeadFormInput;

export function postJson(path: string, body: unknown, headers = {}) {
  return new Request(`http://localhost${path}`, {
    method: "POST",
    headers: { "content-type": "application/json", ...headers },
    body: JSON.stringify(body),
  });
}

/** Pulls the `token` query parameter out of the first link to `path`. */
export function tokenFromEmail(text: string, path: string): string {
  const match = new RegExp(`${API_URL}${path}\\?token=([A-Za-z0-9_-]+)`).exec(
    text,
  );
  if (!match?.[1]) throw new Error(`No ${path} link in the email.`);
  return match[1];
}

interface TypedResponse {
  status: number;
  json(): Promise<unknown>;
  clone(): { text(): Promise<string> };
}

/**
 * Asserts a typed client response has `status` and returns its body, typed
 * as the route declares it for that status.
 */
export async function jsonOf<R extends TypedResponse, S extends R["status"]>(
  res: R,
  status: S,
): Promise<Awaited<ReturnType<Extract<R, { status: S }>["json"]>>> {
  assert.equal(res.status, status, await res.clone().text());
  return (await res.json()) as Awaited<
    ReturnType<Extract<R, { status: S }>["json"]>
  >;
}
