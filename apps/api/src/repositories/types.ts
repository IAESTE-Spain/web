import type {
  Broadcast,
  BroadcastRecipient,
  Lead,
  NewBroadcast,
  NewLead,
} from "@iaeste/db/schema";
import type {
  BroadcastFilters,
  BroadcastRecipientStatus,
  BroadcastStatus,
} from "@iaeste/validators/broadcast";
import type {
  LeadFilters,
  LeadStatus,
  MonthlyLeads,
} from "@iaeste/validators/lead-admin";
import type { Locale } from "@iaeste/validators/locale";
import type { Pagination } from "@iaeste/validators/query";

export type { Broadcast, BroadcastRecipient, Lead, NewBroadcast, NewLead };

export type LeadPatch = Partial<Omit<NewLead, "id" | "email" | "createdAt">>;

/** Leads grouped by `universityKey`, for the expansion report. */
export interface UniversityRollupRow {
  universityKey: string;
  /** The most common spelling in the group. */
  university: string;
  leads: number;
  confirmed: number;
  latestAt: Date;
}

/**
 * Storage for leads. `drizzle.ts` is the real one; tests also run the same
 * contract against an in-memory version.
 */
export interface LeadRepository {
  findById(id: string): Promise<Lead | undefined>;
  findByEmail(email: string): Promise<Lead | undefined>;
  findByConfirmTokenHash(hash: string): Promise<Lead | undefined>;
  findByUnsubscribeToken(token: string): Promise<Lead | undefined>;
  /** Inserts a lead. Returns `undefined` if the email already exists. */
  insert(values: NewLead): Promise<Lead | undefined>;
  update(id: string, patch: LeadPatch): Promise<Lead | undefined>;
  delete(id: string): Promise<boolean>;
  /**
   * Turns pending leads whose opt-in link expired before `expiredBefore` into
   * `not_subscribed` ones and forgets their consent. A pending lead without a
   * link counts from its last change. Returns how many changed.
   */
  dropUnconfirmed(expiredBefore: Date): Promise<number>;
  /**
   * Erases leads unchanged since `inactiveSince`, except newsletter
   * subscribers. Returns how many.
   */
  deleteInactive(inactiveSince: Date): Promise<number>;
  /** Newest first. */
  list(
    filters: LeadFilters,
    page: Pagination,
  ): Promise<{ items: Lead[]; total: number }>;
  /** Newest first, up to `limit` rows. */
  listAll(filters: LeadFilters, limit: number): Promise<Lead[]>;
  count(filters: LeadFilters): Promise<number>;
  /**
   * Leads without a committee per university, most leads first. `statuses`
   * narrows which leads count; empty means all.
   */
  universityRollup(
    statuses: readonly LeadStatus[],
  ): Promise<UniversityRollupRow[]>;
  /** The last twelve months that have leads, newest first. */
  monthly(): Promise<MonthlyLeads[]>;
}

/** A queued send-log row with what is needed to render its message. */
export interface QueuedRecipient {
  recipientId: string;
  leadId: string;
  email: string;
  leadStatus: LeadStatus;
  name: string;
  /** The lead's university, or the organisation they write for. */
  university: string;
  locale: Locale;
  unsubscribeToken: string;
}

export interface RecipientOutcome {
  recipientId: string;
  status: Exclude<BroadcastRecipientStatus, "queued">;
  providerMessageId?: string;
  error?: string;
  sentAt?: Date;
}

export interface BroadcastPatch {
  subject?: string;
  body?: string;
  filters?: BroadcastFilters;
}

export interface BroadcastRepository {
  create(values: NewBroadcast): Promise<Broadcast>;
  get(id: string): Promise<Broadcast | undefined>;
  /** Newest first. */
  list(page: Pagination): Promise<{ items: Broadcast[]; total: number }>;
  /** Changes a draft. `undefined` if it does not exist or is not a draft. */
  updateDraft(
    id: string,
    patch: BroadcastPatch,
  ): Promise<Broadcast | undefined>;
  /** Deletes a draft. `false` if it does not exist or is not a draft. */
  deleteDraft(id: string): Promise<boolean>;
  /**
   * Moves a broadcast to `sending` if it is a draft, failed, or has been
   * `sending` without progress since `staleBefore` (a crashed send).
   * Returns the status it had, or `undefined` if it could not be claimed.
   * Only one caller can win the claim.
   */
  claimForSending(
    id: string,
    now: Date,
    staleBefore: Date,
  ): Promise<BroadcastStatus | undefined>;
  /**
   * Adds every confirmed lead matching `filters` to the send log as
   * `queued`. Returns how many rows the log now has.
   */
  snapshotRecipients(id: string, filters: BroadcastFilters): Promise<number>;
  nextQueued(id: string, limit: number): Promise<QueuedRecipient[]>;
  recordOutcomes(outcomes: readonly RecipientOutcome[]): Promise<void>;
  /** Recomputes the counters from the send log and bumps `updatedAt`. */
  refreshCounts(id: string): Promise<Broadcast | undefined>;
  finish(
    id: string,
    result:
      { status: "sent"; sentAt: Date } | { status: "failed"; error: string },
  ): Promise<Broadcast | undefined>;
  recipients(
    id: string,
    page: Pagination,
  ): Promise<{ items: BroadcastRecipient[]; total: number }>;
}
