import type {
  BroadcastRecipientRecord,
  BroadcastRecord,
} from "@iaeste/validators/broadcast";
import type { LeadRecord } from "@iaeste/validators/lead-admin";

import type {
  Broadcast,
  BroadcastRecipient,
  Lead,
} from "../repositories/types";

const iso = (date: Date) => date.toISOString();
const isoOrNull = (date: Date | null) => (date ? date.toISOString() : null);

/** A lead as the admin API returns it. Tokens never leave the database. */
export function toLeadRecord(lead: Lead): LeadRecord {
  return {
    id: lead.id,
    email: lead.email,
    name: lead.name,
    university: lead.university,
    organisation: lead.organisation,
    committee: lead.committee,
    degree: lead.degree,
    studyYear: lead.studyYear,
    phone: lead.phone,
    message: lead.message,
    interest: lead.interest,
    locale: lead.locale,
    utmSource: lead.utmSource,
    utmMedium: lead.utmMedium,
    utmCampaign: lead.utmCampaign,
    status: lead.status,
    consentAt: isoOrNull(lead.consentAt),
    consentIp: lead.consentIp,
    confirmedAt: isoOrNull(lead.confirmedAt),
    unsubscribedAt: isoOrNull(lead.unsubscribedAt),
    joinedAt: isoOrNull(lead.joinedAt),
    createdAt: iso(lead.createdAt),
    updatedAt: iso(lead.updatedAt),
  };
}

export function toBroadcastRecord(broadcast: Broadcast): BroadcastRecord {
  return {
    id: broadcast.id,
    subject: broadcast.subject,
    body: broadcast.body,
    filters: broadcast.filters,
    status: broadcast.status,
    stats: {
      recipients: broadcast.recipientCount,
      queued: broadcast.queuedCount,
      sent: broadcast.sentCount,
      failed: broadcast.failedCount,
      skipped: broadcast.skippedCount,
    },
    lastError: broadcast.lastError,
    createdAt: iso(broadcast.createdAt),
    updatedAt: iso(broadcast.updatedAt),
    sendStartedAt: isoOrNull(broadcast.sendStartedAt),
    sentAt: isoOrNull(broadcast.sentAt),
  };
}

export function toRecipientRecord(
  row: BroadcastRecipient,
): BroadcastRecipientRecord {
  return {
    id: row.id,
    leadId: row.leadId,
    email: row.email,
    status: row.status,
    providerMessageId: row.providerMessageId,
    error: row.error,
    sentAt: isoOrNull(row.sentAt),
  };
}
