import assert from "node:assert/strict";
import path from "node:path";
import { after, before, beforeEach, describe, it } from "node:test";
import { fileURLToPath } from "node:url";
import { sql } from "drizzle-orm";

import type { LeadFilters } from "@iaeste/validators/lead-admin";
import { createDb } from "@iaeste/db/client";
import { migrateDatabase } from "@iaeste/db/migrate";
import { env } from "@iaeste/env/test";
import { leadFiltersSchema, nameKey } from "@iaeste/validators/lead-admin";

import type { BroadcastRepository, LeadRepository, NewLead } from "./types";
import {
  createMemoryBroadcastRepository,
  createMemoryLeadRepository,
  createMemoryStore,
} from "../test-support/memory-repositories";
import { createDrizzleBroadcastRepository } from "./drizzle-broadcasts";
import { createDrizzleLeadRepository } from "./drizzle-leads";

/**
 * One behaviour, two implementations. Every case runs against the in-memory
 * repositories the route tests use, and against Postgres when
 * `TEST_DATABASE_URL` is set (CI sets it), so the fakes cannot drift from
 * the SQL.
 */
interface Target {
  name: string;
  setUp(): Promise<void>;
  reset(): Promise<{ leads: LeadRepository; broadcasts: BroadcastRepository }>;
  tearDown(): Promise<void>;
}

const memoryTarget: Target = {
  name: "memory",
  setUp: () => Promise.resolve(),
  reset() {
    const store = createMemoryStore();
    return Promise.resolve({
      leads: createMemoryLeadRepository(store),
      broadcasts: createMemoryBroadcastRepository(store),
    });
  },
  tearDown: () => Promise.resolve(),
};

function postgresTarget(url: string): Target {
  const database = createDb(url, { max: 2 });
  const migrations = path.resolve(
    path.dirname(fileURLToPath(import.meta.url)),
    "../../../../packages/db/drizzle",
  );

  return {
    name: "postgres",
    async setUp() {
      await database.db.execute(
        sql.raw(
          "drop schema if exists drizzle cascade; drop schema if exists public cascade; create schema public;",
        ),
      );
      await migrateDatabase(url, migrations);
    },
    async reset() {
      await database.db.execute(
        sql.raw("truncate leads, broadcasts, broadcast_recipients cascade"),
      );
      return {
        leads: createDrizzleLeadRepository(database.db),
        broadcasts: createDrizzleBroadcastRepository(database.db),
      };
    },
    tearDown: () => database.close(),
  };
}

const targets = [memoryTarget];
if (env.TEST_DATABASE_URL) targets.push(postgresTarget(env.TEST_DATABASE_URL));

let counter = 0;
function leadValues(overrides: Partial<NewLead> = {}): NewLead {
  counter += 1;
  const university =
    overrides.university ?? "Universitat Politècnica de València";
  return {
    email: `person${counter}@example.com`,
    name: `Person ${counter}`,
    university,
    universityKey: nameKey(university),
    degree: "Ingeniería Informática",
    studyYear: "3",
    interest: "go_abroad",
    locale: "es",
    status: "confirmed",
    consentAt: new Date("2026-03-01T09:00:00Z"),
    unsubscribeToken: `token-${counter}-${crypto.randomUUID()}`,
    createdAt: new Date(
      `2026-03-${String((counter % 28) + 1).padStart(2, "0")}T12:00:00Z`,
    ),
    ...overrides,
  };
}

const filters = (input: Record<string, unknown>): LeadFilters =>
  leadFiltersSchema.parse(input);

for (const target of targets) {
  describe(`repositories (${target.name})`, () => {
    let leads: LeadRepository;
    let broadcasts: BroadcastRepository;

    before(() => target.setUp());
    after(() => target.tearDown());
    beforeEach(async () => {
      counter = 0;
      ({ leads, broadcasts } = await target.reset());
    });

    describe("leads", () => {
      it("refuses a second lead with the same email", async () => {
        const first = await leads.insert(
          leadValues({ email: "a@example.com" }),
        );
        const second = await leads.insert(
          leadValues({ email: "a@example.com" }),
        );

        assert.ok(first);
        assert.equal(second, undefined);
        assert.equal((await leads.findByEmail("a@example.com"))?.id, first.id);
      });

      it("finds by token and updates", async () => {
        const lead = await leads.insert(
          leadValues({
            confirmTokenHash: "hash-1",
            status: "pending",
            consentAt: null,
          }),
        );
        assert.ok(lead);
        assert.equal(lead.consentAt, null);
        assert.equal(lead.committee, null);

        assert.equal(
          (await leads.findByConfirmTokenHash("hash-1"))?.id,
          lead.id,
        );
        assert.equal(
          (await leads.findByUnsubscribeToken(lead.unsubscribeToken))?.id,
          lead.id,
        );
        const updated = await leads.update(lead.id, { status: "confirmed" });
        assert.equal(updated?.status, "confirmed");
        assert.equal(await leads.update(crypto.randomUUID(), {}), undefined);
      });

      it("drops unconfirmed newsletter requests and keeps the contact", async () => {
        const cutoff = new Date("2026-05-01T00:00:00Z");
        const pending = (overrides: Partial<NewLead>) =>
          leads.insert(
            leadValues({
              status: "pending",
              consentIp: "203.0.113.1",
              ...overrides,
            }),
          );
        const overdue = await pending({
          confirmTokenHash: "overdue",
          confirmTokenExpiresAt: new Date("2026-04-30T23:59:59Z"),
          updatedAt: new Date("2026-04-23T12:00:00Z"),
        });
        const noLink = await pending({
          updatedAt: new Date("2026-04-23T12:00:00Z"),
        });
        const waiting = await pending({
          confirmTokenExpiresAt: new Date("2026-05-01T00:00:01Z"),
          updatedAt: new Date("2026-04-23T12:00:00Z"),
        });
        const subscriber = await leads.insert(
          leadValues({ confirmTokenExpiresAt: new Date("2026-01-01") }),
        );
        assert.ok(overdue && noLink && waiting && subscriber);

        assert.equal(await leads.dropUnconfirmed(cutoff), 2);

        assert.deepEqual(await leads.findById(overdue.id), {
          ...overdue,
          status: "not_subscribed",
          consentAt: null,
          consentIp: null,
          confirmTokenHash: null,
          confirmTokenExpiresAt: null,
        });
        const status = async (id: string) => (await leads.findById(id))?.status;
        assert.equal(await status(noLink.id), "not_subscribed");
        assert.equal(await status(waiting.id), "pending");
        assert.equal(await status(subscriber.id), "confirmed");
      });

      it("erases inactive contacts but not newsletter subscribers", async () => {
        const cutoff = new Date("2026-05-01T00:00:00Z");
        const old = new Date("2026-04-30T23:59:59Z");
        for (const values of [
          { name: "Old", status: "not_subscribed", updatedAt: old },
          { name: "Left", status: "unsubscribed", updatedAt: old },
          { name: "Reader", status: "confirmed", updatedAt: old },
          { name: "New", status: "not_subscribed", updatedAt: cutoff },
        ] as const) {
          await leads.insert(leadValues(values));
        }

        assert.equal(await leads.deleteInactive(cutoff), 2);

        const left = await leads.listAll(filters({}), 10);
        assert.deepEqual(left.map((lead) => lead.name).sort(), [
          "New",
          "Reader",
        ]);
      });

      it("filters, counts and pages newest first", async () => {
        await leads.insert(leadValues({ name: "Ana", status: "pending" }));
        await leads.insert(
          leadValues({
            name: "Bruno",
            committee: "lleida",
            interest: "company",
          }),
        );
        await leads.insert(
          leadValues({ name: "Carla_%", degree: "Arquitectura", locale: "en" }),
        );
        await leads.insert(
          leadValues({ name: "Dani", university: "Universidad de Oviedo" }),
        );

        const names = async (input: Record<string, unknown>) =>
          (await leads.listAll(filters(input), 100)).map((lead) => lead.name);

        assert.deepEqual(await names({}), ["Dani", "Carla_%", "Bruno", "Ana"]);
        assert.deepEqual(await names({ status: "pending" }), ["Ana"]);
        assert.deepEqual(await names({ committee: "lleida" }), ["Bruno"]);
        assert.deepEqual(await names({ committee: "none" }), [
          "Dani",
          "Carla_%",
          "Ana",
        ]);
        assert.equal(
          (await names({ committee: ["lleida", "none", "zaragoza"] })).length,
          4,
        );
        assert.deepEqual(
          await names({ interest: ["company", "join_committee"] }),
          ["Bruno"],
        );
        assert.deepEqual(await names({ locale: "en" }), ["Carla_%"]);
        assert.deepEqual(await names({ degree: "arqui" }), ["Carla_%"]);
        assert.deepEqual(await names({ university: "oviedo" }), ["Dani"]);
        assert.deepEqual(await names({ q: "_%" }), ["Carla_%"]);
        assert.deepEqual(await names({ q: "person2@" }), ["Bruno"]);
        assert.deepEqual(
          await names({ createdFrom: "2026-03-03", createdTo: "2026-03-04" }),
          ["Carla_%", "Bruno"],
        );

        assert.equal(await leads.count(filters({ status: "confirmed" })), 3);
        const page = await leads.list(filters({}), { page: 2, pageSize: 3 });
        assert.equal(page.total, 4);
        assert.deepEqual(
          page.items.map((lead) => lead.name),
          ["Ana"],
        );
      });

      it("rolls up universities of leads without a committee", async () => {
        const uva = "Universidad de Valladolid";
        await leads.insert(leadValues({ university: uva }));
        await leads.insert(leadValues({ university: uva, status: "pending" }));
        await leads.insert(
          leadValues({ university: "universidad de valladolid" }),
        );
        await leads.insert(leadValues({ university: "Universidad de Cádiz" }));
        await leads.insert(
          leadValues({
            university: "Universitat de Lleida",
            committee: "lleida",
          }),
        );

        const rows = await leads.universityRollup([]);
        assert.deepEqual(
          rows.map(
            ({ universityKey: key, university, leads: total, confirmed }) => ({
              key,
              university,
              total,
              confirmed,
            }),
          ),
          [
            {
              key: "universidad-de-valladolid",
              university: uva,
              total: 3,
              confirmed: 2,
            },
            {
              key: "universidad-de-cadiz",
              university: "Universidad de Cádiz",
              total: 1,
              confirmed: 1,
            },
          ],
        );
        assert.ok(rows[0]?.latestAt instanceof Date);

        const confirmedOnly = await leads.universityRollup(["confirmed"]);
        assert.equal(confirmedOnly[0]?.leads, 2);
      });

      it("counts each month's leads by who wrote", async () => {
        const at = (createdAt: string, values: Partial<NewLead> = {}) =>
          leads.insert(
            leadValues({ createdAt: new Date(createdAt), ...values }),
          );
        await at("2026-03-15T12:00:00Z", { committee: "lleida" });
        await at("2026-03-16T12:00:00Z", {
          interest: "join_committee",
          joinedAt: new Date("2026-05-01T12:00:00Z"),
        });
        await at("2026-03-17T12:00:00Z", { interest: "company" });
        await at("2026-03-18T12:00:00Z", { interest: "contact" });
        // Already April in Spain.
        await at("2026-03-31T22:30:00Z");

        assert.deepEqual(await leads.monthly(), [
          {
            month: "2026-04",
            withCommittee: 0,
            withoutCommittee: 1,
            companies: 0,
            joined: 0,
          },
          {
            month: "2026-03",
            withCommittee: 1,
            withoutCommittee: 1,
            companies: 1,
            joined: 1,
          },
        ]);
      });

      it("deletes a lead and its send log", async () => {
        const lead = await leads.insert(leadValues());
        assert.ok(lead);
        const broadcast = await broadcasts.create({ subject: "S", body: "B" });
        await broadcasts.claimForSending(broadcast.id, new Date(), new Date());
        await broadcasts.snapshotRecipients(broadcast.id, {});

        assert.equal(await leads.delete(lead.id), true);
        assert.equal(await leads.delete(lead.id), false);
        assert.equal(
          (await broadcasts.recipients(broadcast.id, { page: 1, pageSize: 10 }))
            .total,
          0,
        );
      });
    });

    describe("broadcasts", () => {
      it("edits and deletes drafts only", async () => {
        const draft = await broadcasts.create({ subject: "S", body: "B" });
        const edited = await broadcasts.updateDraft(draft.id, {
          subject: "S2",
          filters: filters({ committee: "lleida" }),
        });
        assert.equal(edited?.subject, "S2");
        assert.equal(edited.body, "B");
        assert.deepEqual(edited.filters, { committee: ["lleida"] });
        assert.equal((await broadcasts.updateDraft(draft.id, {}))?.body, "B");

        await broadcasts.claimForSending(draft.id, new Date(), new Date(0));
        assert.equal(
          await broadcasts.updateDraft(draft.id, { subject: "x" }),
          undefined,
        );
        assert.equal(await broadcasts.deleteDraft(draft.id), false);

        const other = await broadcasts.create({ subject: "S", body: "B" });
        assert.equal(await broadcasts.deleteDraft(other.id), true);
        assert.equal(await broadcasts.get(other.id), undefined);
      });

      it("lets one caller claim a send, and resumes a stale one", async () => {
        const draft = await broadcasts.create({ subject: "S", body: "B" });
        const now = new Date();
        const past = new Date(now.getTime() - 60_000);
        const future = new Date(now.getTime() + 60_000);

        assert.equal(
          await broadcasts.claimForSending(draft.id, now, past),
          "draft",
        );
        assert.equal(
          await broadcasts.claimForSending(draft.id, now, past),
          undefined,
        );
        assert.equal(
          await broadcasts.claimForSending(draft.id, now, future),
          "sending",
        );

        await broadcasts.finish(draft.id, { status: "failed", error: "boom" });
        assert.equal((await broadcasts.get(draft.id))?.lastError, "boom");
        assert.equal(
          await broadcasts.claimForSending(draft.id, now, past),
          "failed",
        );
        assert.equal((await broadcasts.get(draft.id))?.lastError, null);

        await broadcasts.finish(draft.id, { status: "sent", sentAt: now });
        assert.equal(
          await broadcasts.claimForSending(draft.id, now, future),
          undefined,
        );
        assert.equal(
          await broadcasts.claimForSending(crypto.randomUUID(), now, past),
          undefined,
        );
      });

      it("snapshots confirmed matching leads once and logs outcomes", async () => {
        const ana = await leads.insert(
          leadValues({ email: "ana@example.com", name: "Ana" }),
        );
        await leads.insert(
          leadValues({ email: "bea@example.com", locale: "en" }),
        );
        await leads.insert(
          leadValues({ email: "cris@example.com", status: "pending" }),
        );
        await leads.insert(
          leadValues({ email: "dan@example.com", committee: "lleida" }),
        );
        assert.ok(ana);

        const draft = await broadcasts.create({
          subject: "S",
          body: "B",
          filters: filters({ committee: "none" }),
        });
        await broadcasts.claimForSending(draft.id, new Date(), new Date(0));
        assert.equal(
          await broadcasts.snapshotRecipients(draft.id, draft.filters),
          2,
        );
        assert.equal(
          await broadcasts.snapshotRecipients(draft.id, draft.filters),
          2,
        );

        const queued = await broadcasts.nextQueued(draft.id, 1);
        assert.deepEqual(
          queued.map(
            ({ email, name, leadStatus, locale, unsubscribeToken }) => ({
              email,
              name,
              leadStatus,
              locale,
              unsubscribeToken,
            }),
          ),
          [
            {
              email: "ana@example.com",
              name: "Ana",
              leadStatus: "confirmed",
              locale: "es",
              unsubscribeToken: ana.unsubscribeToken,
            },
          ],
        );

        const [first] = queued;
        assert.ok(first);
        const all = await broadcasts.nextQueued(draft.id, 10);
        const second = all.find((row) => row.recipientId !== first.recipientId);
        assert.ok(second);
        const sentAt = new Date("2026-03-05T10:00:00Z");
        await broadcasts.recordOutcomes([
          {
            recipientId: first.recipientId,
            status: "sent",
            providerMessageId: "m-1",
            sentAt,
          },
          {
            recipientId: second.recipientId,
            status: "failed",
            error: "bounced",
          },
        ]);
        const counted = await broadcasts.refreshCounts(draft.id);
        assert.deepEqual(
          {
            recipients: counted?.recipientCount,
            queued: counted?.queuedCount,
            sent: counted?.sentCount,
            failed: counted?.failedCount,
            skipped: counted?.skippedCount,
          },
          { recipients: 2, queued: 0, sent: 1, failed: 1, skipped: 0 },
        );
        assert.deepEqual(await broadcasts.nextQueued(draft.id, 10), []);

        const log = await broadcasts.recipients(draft.id, {
          page: 1,
          pageSize: 10,
        });
        assert.deepEqual(
          log.items.map(
            ({ email, status, providerMessageId, error, sentAt: at }) => ({
              email,
              status,
              providerMessageId,
              error,
              at,
            }),
          ),
          [
            {
              email: "ana@example.com",
              status: "sent",
              providerMessageId: "m-1",
              error: null,
              at: sentAt,
            },
            {
              email: "bea@example.com",
              status: "failed",
              providerMessageId: null,
              error: "bounced",
              at: null,
            },
          ],
        );
      });

      it("lists newest first", async () => {
        await broadcasts.create({
          subject: "old",
          body: "B",
          createdAt: new Date("2026-01-01"),
        });
        await broadcasts.create({
          subject: "new",
          body: "B",
          createdAt: new Date("2026-02-01"),
        });

        const page = await broadcasts.list({ page: 1, pageSize: 1 });
        assert.equal(page.total, 2);
        assert.deepEqual(
          page.items.map((b) => b.subject),
          ["new"],
        );
      });
    });
  });
}
