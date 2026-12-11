import type { SQL } from "drizzle-orm";
import {
  and,
  count,
  desc,
  eq,
  gte,
  ilike,
  inArray,
  isNotNull,
  isNull,
  lt,
  ne,
  or,
  sql,
} from "drizzle-orm";

import type { Database } from "@iaeste/db/client";
import type { LeadFilters, LeadStatus } from "@iaeste/validators/lead-admin";
import { leads } from "@iaeste/db/schema";
import { studentInterests } from "@iaeste/validators/lead";
import { NO_COMMITTEE } from "@iaeste/validators/lead-admin";

import type { LeadRepository, UniversityRollupRow } from "./types";
import { dayAfter, startOfDay } from "./filters";

/** Escapes `%`, `_` and `\` so user input matches literally in `ILIKE`. */
function contains(term: string): string {
  return `%${term.replace(/[\\%_]/g, "\\$&")}%`;
}

/** SQL conditions for a lead filter. An empty list matches every lead. */
export function leadConditions(filters: LeadFilters): SQL | undefined {
  const conditions: (SQL | undefined)[] = [];

  if (filters.status?.length) {
    conditions.push(inArray(leads.status, filters.status));
  }
  if (filters.interest?.length) {
    conditions.push(inArray(leads.interest, filters.interest));
  }
  if (filters.studyYear?.length) {
    conditions.push(inArray(leads.studyYear, filters.studyYear));
  }
  if (filters.locale?.length) {
    conditions.push(inArray(leads.locale, filters.locale));
  }
  if (filters.committee?.length) {
    const slugs = filters.committee.filter((slug) => slug !== NO_COMMITTEE);
    conditions.push(
      or(
        slugs.length ? inArray(leads.committee, slugs) : undefined,
        filters.committee.includes(NO_COMMITTEE)
          ? isNull(leads.committee)
          : undefined,
      ),
    );
  }
  if (filters.university) {
    conditions.push(ilike(leads.university, contains(filters.university)));
  }
  if (filters.degree) {
    conditions.push(ilike(leads.degree, contains(filters.degree)));
  }
  if (filters.q) {
    conditions.push(
      or(
        ilike(leads.name, contains(filters.q)),
        ilike(leads.email, contains(filters.q)),
      ),
    );
  }
  if (filters.createdFrom) {
    conditions.push(gte(leads.createdAt, startOfDay(filters.createdFrom)));
  }
  if (filters.createdTo) {
    conditions.push(lt(leads.createdAt, dayAfter(filters.createdTo)));
  }

  return and(...conditions);
}

export function createDrizzleLeadRepository(db: Database): LeadRepository {
  const findOne = async (where: SQL) =>
    (await db.select().from(leads).where(where).limit(1))[0];

  return {
    findById: (id) => findOne(eq(leads.id, id)),
    findByEmail: (email) => findOne(eq(leads.email, email)),
    findByConfirmTokenHash: (hash) => findOne(eq(leads.confirmTokenHash, hash)),
    findByUnsubscribeToken: (token) =>
      findOne(eq(leads.unsubscribeToken, token)),

    async insert(values) {
      const [row] = await db
        .insert(leads)
        .values(values)
        .onConflictDoNothing({ target: leads.email })
        .returning();
      return row;
    },

    async update(id, patch) {
      const [row] = await db
        .update(leads)
        // An empty patch still touches `updated_at`; Drizzle refuses an
        // empty SET.
        .set({ updatedAt: new Date(), ...patch })
        .where(eq(leads.id, id))
        .returning();
      return row;
    },

    async delete(id) {
      const rows = await db
        .delete(leads)
        .where(eq(leads.id, id))
        .returning({ id: leads.id });
      return rows.length > 0;
    },

    async dropUnconfirmed(expiredBefore) {
      const rows = await db
        .update(leads)
        .set({
          status: "not_subscribed",
          consentAt: null,
          consentIp: null,
          confirmTokenHash: null,
          confirmTokenExpiresAt: null,
          // Not an action of the person's, so it must not count as activity.
          updatedAt: sql`${leads.updatedAt}`,
        })
        .where(
          and(
            eq(leads.status, "pending"),
            or(
              lt(leads.confirmTokenExpiresAt, expiredBefore),
              and(
                isNull(leads.confirmTokenExpiresAt),
                lt(leads.updatedAt, expiredBefore),
              ),
            ),
          ),
        )
        .returning({ id: leads.id });
      return rows.length;
    },

    async deleteInactive(inactiveSince) {
      const rows = await db
        .delete(leads)
        .where(
          and(
            ne(leads.status, "confirmed"),
            lt(leads.updatedAt, inactiveSince),
          ),
        )
        .returning({ id: leads.id });
      return rows.length;
    },

    async list(filters, { page, pageSize }) {
      const where = leadConditions(filters);
      const [items, [totals]] = await Promise.all([
        db
          .select()
          .from(leads)
          .where(where)
          .orderBy(desc(leads.createdAt), desc(leads.id))
          .limit(pageSize)
          .offset((page - 1) * pageSize),
        db.select({ total: count() }).from(leads).where(where),
      ]);
      return { items, total: totals?.total ?? 0 };
    },

    listAll: (filters, limit) =>
      db
        .select()
        .from(leads)
        .where(leadConditions(filters))
        .orderBy(desc(leads.createdAt), desc(leads.id))
        .limit(limit),

    async count(filters) {
      const [row] = await db
        .select({ total: count() })
        .from(leads)
        .where(leadConditions(filters));
      return row?.total ?? 0;
    },

    async universityRollup(
      statuses: readonly LeadStatus[],
    ): Promise<UniversityRollupRow[]> {
      const total = count();
      const rows = await db
        .select({
          universityKey: sql<string>`${leads.universityKey}`,
          university: sql<string>`mode() within group (order by ${leads.university})`,
          leads: total,
          confirmed: sql<number>`(count(*) filter (where ${leads.status} = 'confirmed'))::int`,
          latestAt: sql<Date>`max(${leads.createdAt})`.mapWith(
            (value: string | Date) => new Date(value),
          ),
        })
        .from(leads)
        .where(
          and(
            isNull(leads.committee),
            isNotNull(leads.universityKey),
            statuses.length ? inArray(leads.status, [...statuses]) : undefined,
          ),
        )
        .groupBy(leads.universityKey)
        .orderBy(desc(total), leads.universityKey);
      return rows;
    },

    monthly() {
      const month = sql<string>`to_char(${leads.createdAt} at time zone 'Europe/Madrid', 'YYYY-MM')`;
      const countIf = (condition: SQL | undefined) =>
        sql<number>`(count(*) filter (where ${condition}))::int`;
      const student = inArray(leads.interest, [...studentInterests]);
      return (
        db
          .select({
            month,
            withCommittee: countIf(and(student, isNotNull(leads.committee))),
            withoutCommittee: countIf(and(student, isNull(leads.committee))),
            companies: countIf(eq(leads.interest, "company")),
            joined: countIf(isNotNull(leads.joinedAt)),
          })
          .from(leads)
          // By position: Postgres cannot tell two parametrised expressions apart.
          .groupBy(sql`1`)
          .orderBy(sql`1 desc`)
          .limit(12)
      );
    },
  };
}
