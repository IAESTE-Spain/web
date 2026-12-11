import assert from "node:assert/strict";
import { it } from "node:test";

import type { LeadRepository } from "../repositories/types";
import { silentLogger } from "../lib/logger";
import {
  createMemoryLeadRepository,
  createMemoryStore,
} from "../test-support/memory-repositories";
import { applyRetention } from "./retention";

const NOW = new Date("2028-12-11T09:00:00Z");

it("drops unconfirmed requests after 30 days and contacts after two years", async () => {
  const store = createMemoryStore();
  const leads = createMemoryLeadRepository(store);
  const add = (name: string, expires: string | null, updated: string) =>
    leads.insert({
      email: `${name}@example.com`,
      name,
      interest: "contact",
      locale: "es",
      status: expires ? "pending" : "not_subscribed",
      confirmTokenExpiresAt: expires ? new Date(expires) : null,
      unsubscribeToken: name,
      updatedAt: new Date(updated),
    });
  await add("overdue", "2028-11-11T08:59:59Z", "2028-11-04T09:00:00Z");
  await add("recent", "2028-11-11T09:00:01Z", "2028-11-04T09:00:00Z");
  await add("inactive", null, "2026-12-11T08:59:59Z");
  await add("active", null, "2026-12-11T09:00:01Z");

  await applyRetention(leads, NOW, silentLogger);

  assert.deepEqual(
    [...store.leads.values()].map((lead) => [lead.name, lead.status]),
    [
      ["overdue", "not_subscribed"],
      ["recent", "pending"],
      ["active", "not_subscribed"],
    ],
  );
});

it("logs a failure instead of throwing", async () => {
  const errors: string[] = [];
  const broken = {
    ...createMemoryLeadRepository(createMemoryStore()),
    dropUnconfirmed: () => Promise.reject(new Error("no database")),
  } satisfies LeadRepository;

  await applyRetention(broken, NOW, {
    ...silentLogger,
    error: (message) => errors.push(message),
  });

  assert.deepEqual(errors, ["old contact data was not removed"]);
});
