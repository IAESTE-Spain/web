import { randomUUID } from "node:crypto";

import type { MonthlyLeads } from "@iaeste/validators/lead-admin";
import { studentInterests } from "@iaeste/validators/lead";

import type {
  Broadcast,
  BroadcastRecipient,
  BroadcastRepository,
  Lead,
  LeadRepository,
  UniversityRollupRow,
} from "../repositories/types";
import { matchesLeadFilters } from "../repositories/filters";

const newestFirst = <T extends { createdAt: Date; id: string }>(a: T, b: T) =>
  b.createdAt.getTime() - a.createdAt.getTime() || b.id.localeCompare(a.id);

function paginate<T>(rows: T[], page: number, pageSize: number) {
  return rows.slice((page - 1) * pageSize, page * pageSize);
}

/** Shared state, so broadcasts can read the leads they target. */
export interface MemoryStore {
  leads: Map<string, Lead>;
  broadcasts: Map<string, Broadcast>;
  recipients: Map<string, BroadcastRecipient>;
}

export function createMemoryStore(): MemoryStore {
  return { leads: new Map(), broadcasts: new Map(), recipients: new Map() };
}

/** In-memory `LeadRepository` with the same behaviour as the Drizzle one. */
export function createMemoryLeadRepository(
  store: MemoryStore,
  now: () => Date = () => new Date(),
): LeadRepository {
  const all = () => [...store.leads.values()];
  const remove = (id: string) => {
    const existed = store.leads.delete(id);
    for (const [key, row] of store.recipients) {
      if (row.leadId === id) store.recipients.delete(key);
    }
    return existed;
  };
  const find = (predicate: (lead: Lead) => boolean) =>
    Promise.resolve(all().find(predicate));

  return {
    findById: (id) => Promise.resolve(store.leads.get(id)),
    findByEmail: (email) => find((lead) => lead.email === email),
    findByConfirmTokenHash: (hash) =>
      find((lead) => lead.confirmTokenHash === hash),
    findByUnsubscribeToken: (token) =>
      find((lead) => lead.unsubscribeToken === token),

    insert(values) {
      if (all().some((lead) => lead.email === values.email)) {
        return Promise.resolve(undefined);
      }
      const at = now();
      const lead: Lead = {
        id: values.id ?? randomUUID(),
        email: values.email,
        name: values.name,
        university: values.university ?? null,
        universityKey: values.universityKey ?? null,
        organisation: values.organisation ?? null,
        committee: values.committee ?? null,
        degree: values.degree ?? null,
        studyYear: values.studyYear ?? null,
        phone: values.phone ?? null,
        message: values.message ?? null,
        interest: values.interest,
        locale: values.locale,
        utmSource: values.utmSource ?? null,
        utmMedium: values.utmMedium ?? null,
        utmCampaign: values.utmCampaign ?? null,
        status: values.status ?? "pending",
        consentAt: values.consentAt ?? null,
        consentIp: values.consentIp ?? null,
        confirmTokenHash: values.confirmTokenHash ?? null,
        confirmTokenExpiresAt: values.confirmTokenExpiresAt ?? null,
        unsubscribeToken: values.unsubscribeToken,
        confirmedAt: values.confirmedAt ?? null,
        unsubscribedAt: values.unsubscribedAt ?? null,
        joinedAt: values.joinedAt ?? null,
        createdAt: values.createdAt ?? at,
        updatedAt: values.updatedAt ?? at,
      };
      store.leads.set(lead.id, lead);
      return Promise.resolve(lead);
    },

    update(id, patch) {
      const lead = store.leads.get(id);
      if (!lead) return Promise.resolve(undefined);
      const updated: Lead = { ...lead, ...patch, updatedAt: now() };
      store.leads.set(id, updated);
      return Promise.resolve(updated);
    },

    delete: (id) => Promise.resolve(remove(id)),

    dropUnconfirmed(expiredBefore) {
      const overdue = all().filter(
        (lead) =>
          lead.status === "pending" &&
          (lead.confirmTokenExpiresAt ?? lead.updatedAt) < expiredBefore,
      );
      for (const lead of overdue) {
        store.leads.set(lead.id, {
          ...lead,
          status: "not_subscribed",
          consentAt: null,
          consentIp: null,
          confirmTokenHash: null,
          confirmTokenExpiresAt: null,
        });
      }
      return Promise.resolve(overdue.length);
    },

    deleteInactive(inactiveSince) {
      const inactive = all().filter(
        (lead) => lead.status !== "confirmed" && lead.updatedAt < inactiveSince,
      );
      for (const lead of inactive) remove(lead.id);
      return Promise.resolve(inactive.length);
    },

    list(filters, { page, pageSize }) {
      const rows = all()
        .filter((lead) => matchesLeadFilters(lead, filters))
        .sort(newestFirst);
      return Promise.resolve({
        items: paginate(rows, page, pageSize),
        total: rows.length,
      });
    },

    listAll: (filters, limit) =>
      Promise.resolve(
        all()
          .filter((lead) => matchesLeadFilters(lead, filters))
          .sort(newestFirst)
          .slice(0, limit),
      ),

    count: (filters) =>
      Promise.resolve(
        all().filter((lead) => matchesLeadFilters(lead, filters)).length,
      ),

    universityRollup(statuses) {
      const groups = new Map<string, Lead[]>();
      for (const lead of all()) {
        if (lead.committee !== null) continue;
        if (statuses.length && !statuses.includes(lead.status)) continue;
        const key = lead.universityKey;
        if (key === null) continue;
        groups.set(key, [...(groups.get(key) ?? []), lead]);
      }

      const rows: UniversityRollupRow[] = [...groups].map(([key, members]) => {
        const spellings = new Map<string, number>();
        for (const lead of members) {
          const name = lead.university ?? key;
          spellings.set(name, (spellings.get(name) ?? 0) + 1);
        }
        const [university = key] = [...spellings]
          .sort(([a, x], [b, y]) => y - x || a.localeCompare(b))
          .map(([name]) => name);
        return {
          universityKey: key,
          university,
          leads: members.length,
          confirmed: members.filter((lead) => lead.status === "confirmed")
            .length,
          latestAt: new Date(
            Math.max(...members.map((lead) => lead.createdAt.getTime())),
          ),
        };
      });
      return Promise.resolve(
        rows.sort(
          (a, b) =>
            b.leads - a.leads || a.universityKey.localeCompare(b.universityKey),
        ),
      );
    },

    monthly() {
      const months = new Map<string, MonthlyLeads>();
      for (const lead of all()) {
        const month = lead.createdAt
          .toLocaleDateString("sv-SE", { timeZone: "Europe/Madrid" })
          .slice(0, 7);
        const row = months.get(month) ?? {
          month,
          withCommittee: 0,
          withoutCommittee: 0,
          companies: 0,
          joined: 0,
        };
        months.set(month, row);
        if (studentInterests.some((interest) => interest === lead.interest)) {
          row[lead.committee ? "withCommittee" : "withoutCommittee"] += 1;
        }
        if (lead.interest === "company") row.companies += 1;
        if (lead.joinedAt) row.joined += 1;
      }
      return Promise.resolve(
        [...months.values()]
          .sort((a, b) => b.month.localeCompare(a.month))
          .slice(0, 12),
      );
    },
  };
}

/** In-memory `BroadcastRepository` with the same behaviour as the Drizzle one. */
export function createMemoryBroadcastRepository(
  store: MemoryStore,
  now: () => Date = () => new Date(),
): BroadcastRepository {
  const logOf = (id: string) =>
    [...store.recipients.values()].filter((row) => row.broadcastId === id);
  const byEmail = (a: BroadcastRecipient, b: BroadcastRecipient) =>
    a.email.localeCompare(b.email);

  const save = (broadcast: Broadcast) => {
    const updated = { ...broadcast, updatedAt: now() };
    store.broadcasts.set(updated.id, updated);
    return updated;
  };

  return {
    create(values) {
      const at = now();
      const broadcast: Broadcast = {
        id: values.id ?? randomUUID(),
        subject: values.subject,
        body: values.body,
        filters: values.filters ?? {},
        status: values.status ?? "draft",
        recipientCount: 0,
        queuedCount: 0,
        sentCount: 0,
        failedCount: 0,
        skippedCount: 0,
        lastError: null,
        sendStartedAt: null,
        sentAt: null,
        createdAt: values.createdAt ?? at,
        updatedAt: at,
      };
      store.broadcasts.set(broadcast.id, broadcast);
      return Promise.resolve(broadcast);
    },

    get: (id) => Promise.resolve(store.broadcasts.get(id)),

    list({ page, pageSize }) {
      const rows = [...store.broadcasts.values()].sort(newestFirst);
      return Promise.resolve({
        items: paginate(rows, page, pageSize),
        total: rows.length,
      });
    },

    updateDraft(id, patch) {
      const broadcast = store.broadcasts.get(id);
      if (broadcast?.status !== "draft") return Promise.resolve(undefined);
      const defined = Object.fromEntries(
        Object.entries(patch).filter(([, value]) => value !== undefined),
      );
      return Promise.resolve(save({ ...broadcast, ...defined }));
    },

    deleteDraft(id) {
      if (store.broadcasts.get(id)?.status !== "draft") {
        return Promise.resolve(false);
      }
      store.broadcasts.delete(id);
      return Promise.resolve(true);
    },

    claimForSending(id, at, staleBefore) {
      const broadcast = store.broadcasts.get(id);
      if (!broadcast) return Promise.resolve(undefined);
      const claimable =
        broadcast.status === "draft" ||
        broadcast.status === "failed" ||
        (broadcast.status === "sending" && broadcast.updatedAt < staleBefore);
      if (!claimable) return Promise.resolve(undefined);
      save({
        ...broadcast,
        status: "sending",
        sendStartedAt: at,
        lastError: null,
      });
      return Promise.resolve(broadcast.status);
    },

    snapshotRecipients(id, filters) {
      const present = new Set(logOf(id).map((row) => row.leadId));
      for (const lead of store.leads.values()) {
        if (lead.status !== "confirmed" || present.has(lead.id)) continue;
        if (!matchesLeadFilters(lead, { ...filters, status: undefined })) {
          continue;
        }
        const row: BroadcastRecipient = {
          id: randomUUID(),
          broadcastId: id,
          leadId: lead.id,
          email: lead.email,
          status: "queued",
          providerMessageId: null,
          error: null,
          sentAt: null,
          createdAt: now(),
        };
        store.recipients.set(row.id, row);
      }
      return Promise.resolve(logOf(id).length);
    },

    nextQueued(id, limit) {
      const queued = logOf(id)
        .filter((row) => row.status === "queued")
        .sort(byEmail)
        .slice(0, limit)
        .flatMap((row) => {
          const lead = store.leads.get(row.leadId);
          return lead
            ? [
                {
                  recipientId: row.id,
                  leadId: lead.id,
                  email: row.email,
                  leadStatus: lead.status,
                  name: lead.name,
                  university: lead.university ?? lead.organisation ?? "",
                  locale: lead.locale,
                  unsubscribeToken: lead.unsubscribeToken,
                },
              ]
            : [];
        });
      return Promise.resolve(queued);
    },

    recordOutcomes(outcomes) {
      for (const outcome of outcomes) {
        const row = store.recipients.get(outcome.recipientId);
        if (!row) continue;
        store.recipients.set(row.id, {
          ...row,
          status: outcome.status,
          providerMessageId: outcome.providerMessageId ?? null,
          error: outcome.error ?? null,
          sentAt: outcome.sentAt ?? null,
        });
      }
      return Promise.resolve();
    },

    refreshCounts(id) {
      const broadcast = store.broadcasts.get(id);
      if (!broadcast) return Promise.resolve(undefined);
      const log = logOf(id);
      const tally = (status: BroadcastRecipient["status"]) =>
        log.filter((row) => row.status === status).length;
      return Promise.resolve(
        save({
          ...broadcast,
          recipientCount: log.length,
          queuedCount: tally("queued"),
          sentCount: tally("sent"),
          failedCount: tally("failed"),
          skippedCount: tally("skipped"),
        }),
      );
    },

    finish(id, result) {
      const broadcast = store.broadcasts.get(id);
      if (!broadcast) return Promise.resolve(undefined);
      return Promise.resolve(
        save(
          result.status === "sent"
            ? {
                ...broadcast,
                status: "sent",
                sentAt: result.sentAt,
                lastError: null,
              }
            : { ...broadcast, status: "failed", lastError: result.error },
        ),
      );
    },

    recipients(id, { page, pageSize }) {
      const rows = logOf(id).sort(byEmail);
      return Promise.resolve({
        items: paginate(rows, page, pageSize),
        total: rows.length,
      });
    },
  };
}
