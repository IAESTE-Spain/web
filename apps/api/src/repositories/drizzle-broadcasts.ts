import { and, asc, count, desc, eq, sql } from "drizzle-orm";

import type { Database } from "@iaeste/db/client";
import { broadcastRecipients, broadcasts, leads } from "@iaeste/db/schema";

import type { BroadcastRepository } from "./types";
import { leadConditions } from "./drizzle-leads";

export function createDrizzleBroadcastRepository(
  db: Database,
): BroadcastRepository {
  const isDraft = (id: string) =>
    and(eq(broadcasts.id, id), eq(broadcasts.status, "draft"));

  return {
    async create(values) {
      const [row] = await db.insert(broadcasts).values(values).returning();
      if (!row) throw new Error("Inserting a broadcast returned no row.");
      return row;
    },

    async get(id) {
      const [row] = await db
        .select()
        .from(broadcasts)
        .where(eq(broadcasts.id, id))
        .limit(1);
      return row;
    },

    async list({ page, pageSize }) {
      const [items, [totals]] = await Promise.all([
        db
          .select()
          .from(broadcasts)
          .orderBy(desc(broadcasts.createdAt), desc(broadcasts.id))
          .limit(pageSize)
          .offset((page - 1) * pageSize),
        db.select({ total: count() }).from(broadcasts),
      ]);
      return { items, total: totals?.total ?? 0 };
    },

    async updateDraft(id, patch) {
      const [row] = await db
        .update(broadcasts)
        // Drizzle refuses an empty SET, and an empty patch is a valid PATCH.
        .set({ updatedAt: new Date(), ...patch })
        .where(isDraft(id))
        .returning();
      return row;
    },

    async deleteDraft(id) {
      const rows = await db
        .delete(broadcasts)
        .where(isDraft(id))
        .returning({ id: broadcasts.id });
      return rows.length > 0;
    },

    claimForSending: (id, now, staleBefore) =>
      db.transaction(async (tx) => {
        const [row] = await tx
          .select({
            status: broadcasts.status,
            updatedAt: broadcasts.updatedAt,
          })
          .from(broadcasts)
          .where(eq(broadcasts.id, id))
          .for("update");
        if (!row) return undefined;

        const claimable =
          row.status === "draft" ||
          row.status === "failed" ||
          (row.status === "sending" && row.updatedAt < staleBefore);
        if (!claimable) return undefined;

        await tx
          .update(broadcasts)
          .set({ status: "sending", sendStartedAt: now, lastError: null })
          .where(eq(broadcasts.id, id));
        return row.status;
      }),

    async snapshotRecipients(id, filters) {
      const audience = and(
        eq(leads.status, "confirmed"),
        leadConditions({ ...filters, status: undefined }),
      );
      // Drizzle's insert-select wants every column; plain SQL is clearer.
      await db.execute(sql`
        insert into ${broadcastRecipients} (broadcast_id, lead_id, email)
        select ${id}::uuid, ${leads.id}, ${leads.email}
        from ${leads}
        where ${audience}
        on conflict do nothing
      `);
      const [row] = await db
        .select({ total: count() })
        .from(broadcastRecipients)
        .where(eq(broadcastRecipients.broadcastId, id));
      return row?.total ?? 0;
    },

    nextQueued: (id, limit) =>
      db
        .select({
          recipientId: broadcastRecipients.id,
          leadId: leads.id,
          email: broadcastRecipients.email,
          leadStatus: leads.status,
          name: leads.name,
          university: sql<string>`coalesce(${leads.university}, ${leads.organisation}, '')`,
          locale: leads.locale,
          unsubscribeToken: leads.unsubscribeToken,
        })
        .from(broadcastRecipients)
        .innerJoin(leads, eq(leads.id, broadcastRecipients.leadId))
        .where(
          and(
            eq(broadcastRecipients.broadcastId, id),
            eq(broadcastRecipients.status, "queued"),
          ),
        )
        .orderBy(asc(broadcastRecipients.email))
        .limit(limit),

    async recordOutcomes(outcomes) {
      await db.transaction(async (tx) => {
        for (const outcome of outcomes) {
          await tx
            .update(broadcastRecipients)
            .set({
              status: outcome.status,
              providerMessageId: outcome.providerMessageId ?? null,
              error: outcome.error ?? null,
              sentAt: outcome.sentAt ?? null,
            })
            .where(eq(broadcastRecipients.id, outcome.recipientId));
        }
      });
    },

    async refreshCounts(id) {
      const tally = (status: string) =>
        sql<number>`(select count(*)::int from ${broadcastRecipients} r where r.broadcast_id = ${broadcasts.id} and r.status = ${status}::broadcast_recipient_status)`;
      const [row] = await db
        .update(broadcasts)
        .set({
          recipientCount: sql`(select count(*)::int from ${broadcastRecipients} r where r.broadcast_id = ${broadcasts.id})`,
          queuedCount: tally("queued"),
          sentCount: tally("sent"),
          failedCount: tally("failed"),
          skippedCount: tally("skipped"),
        })
        .where(eq(broadcasts.id, id))
        .returning();
      return row;
    },

    async finish(id, result) {
      const [row] = await db
        .update(broadcasts)
        .set(
          result.status === "sent"
            ? { status: "sent", sentAt: result.sentAt, lastError: null }
            : { status: "failed", lastError: result.error },
        )
        .where(eq(broadcasts.id, id))
        .returning();
      return row;
    },

    async recipients(id, { page, pageSize }) {
      const where = eq(broadcastRecipients.broadcastId, id);
      const [items, [totals]] = await Promise.all([
        db
          .select()
          .from(broadcastRecipients)
          .where(where)
          .orderBy(asc(broadcastRecipients.email))
          .limit(pageSize)
          .offset((page - 1) * pageSize),
        db.select({ total: count() }).from(broadcastRecipients).where(where),
      ]);
      return { items, total: totals?.total ?? 0 };
    },
  };
}
