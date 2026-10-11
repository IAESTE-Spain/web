import type { EmailSender } from "@iaeste/email";
import type {
  BroadcastDraft,
  BroadcastFilters,
  BroadcastPlaceholderValues,
  BroadcastUpdate,
} from "@iaeste/validators/broadcast";
import type { Locale } from "@iaeste/validators/locale";
import { renderBroadcast, unsubscribeHeaders } from "@iaeste/email";
import {
  broadcastFiltersSchema,
  findUnknownPlaceholders,
} from "@iaeste/validators/broadcast";

import type { LinkConfig } from "../lib/links";
import type { Logger } from "../lib/logger";
import type {
  Broadcast,
  BroadcastRepository,
  LeadRepository,
  QueuedRecipient,
  RecipientOutcome,
} from "../repositories/types";
import { unsubscribeUrl } from "../lib/links";

/** Recipients rendered and handed to the provider per round. */
const SEND_ROUND_SIZE = 500;

/**
 * A `sending` broadcast whose counters have not moved for this long is
 * assumed to belong to a crashed process and may be resumed.
 */
export const STALE_SEND_MS = 10 * 60 * 1000;

/** Placeholder values for previews and test sends. */
export const sampleValues: Record<Locale, BroadcastPlaceholderValues> = {
  es: {
    name: "Ana García",
    university: "Universitat Politècnica de València",
  },
  en: {
    name: "Ana García",
    university: "Universitat Politècnica de València",
  },
  ca: {
    name: "Ana García",
    university: "Universitat Politècnica de València",
  },
};

const testSubjectPrefix: Record<Locale, string> = {
  es: "[Prueba]",
  en: "[Test]",
  ca: "[Prova]",
};

/**
 * Filters and placeholders a stored draft uses that sending does not know.
 * Filters are stored as jsonb that nothing parses on the way out of the
 * database, so a draft can hold a key the schema does not have, and the
 * audience query would ignore it and reach more people.
 */
function unsupportedInDraft(broadcast: Broadcast): {
  filters: string[];
  placeholders: string[];
} {
  const parsed = broadcastFiltersSchema.strict().safeParse(broadcast.filters);
  const filters = parsed.success
    ? []
    : parsed.error.issues.flatMap((issue) =>
        issue.code === "unrecognized_keys"
          ? issue.keys
          : [String(issue.path[0])],
      );
  return {
    filters: [...new Set(filters)],
    placeholders: findUnknownPlaceholders(
      `${broadcast.subject}\n${broadcast.body}`,
    ),
  };
}

export type SendBroadcastResult =
  | { ok: true; broadcast: Broadcast }
  | { ok: false; error: "not_found" }
  | {
      ok: false;
      error: "unsupported_draft";
      filters: string[];
      placeholders: string[];
    }
  | {
      ok: false;
      error: "already_sent" | "send_in_progress";
      broadcast: Broadcast;
    }
  | {
      ok: false;
      error: "recipient_count_changed";
      expected: number;
      actual: number;
    }
  | { ok: false; error: "send_failed"; detail: string; broadcast?: Broadcast };

export interface BroadcastServiceDependencies {
  broadcasts: BroadcastRepository;
  leads: LeadRepository;
  email: EmailSender;
  links: LinkConfig;
  logger: Logger;
  now: () => Date;
}

export function valuesFor(
  recipient: QueuedRecipient,
): BroadcastPlaceholderValues {
  return {
    name: recipient.name,
    university: recipient.university,
  };
}

export function createBroadcastService({
  broadcasts,
  leads,
  email,
  links,
  logger,
  now,
}: BroadcastServiceDependencies) {
  /** How many people a filter reaches: confirmed leads only. */
  const audienceSize = (filters: BroadcastFilters) =>
    leads.count({ ...filters, status: ["confirmed"] });

  async function sendRound(broadcast: Broadcast, round: QueuedRecipient[]) {
    const outcomes: RecipientOutcome[] = [];
    const deliverable: QueuedRecipient[] = [];

    for (const recipient of round) {
      if (recipient.leadStatus === "confirmed") deliverable.push(recipient);
      else
        outcomes.push({
          recipientId: recipient.recipientId,
          status: "skipped",
        });
    }

    const messages = await Promise.all(
      deliverable.map(async (recipient) => {
        const url = unsubscribeUrl(links, recipient.unsubscribeToken);
        const rendered = await renderBroadcast({
          locale: recipient.locale,
          subject: broadcast.subject,
          body: broadcast.body,
          values: valuesFor(recipient),
          unsubscribeUrl: url,
          siteUrl: links.webPublicUrl,
        });
        return {
          to: recipient.email,
          ...rendered,
          headers: unsubscribeHeaders(url),
        };
      }),
    );

    const results = await email.sendBatch(messages, {
      idempotencyKey: `broadcast-${broadcast.id}`,
    });
    const sentAt = now();
    let batchError: string | undefined;
    for (const [index, recipient] of deliverable.entries()) {
      const result = results[index];
      // Stays queued, so resuming the broadcast sends it again.
      if (result?.ok === false && result.retryable) {
        batchError = result.error;
        continue;
      }
      outcomes.push(
        result?.ok
          ? {
              recipientId: recipient.recipientId,
              status: "sent",
              providerMessageId: result.id,
              sentAt,
            }
          : {
              recipientId: recipient.recipientId,
              status: "failed",
              error: result?.error ?? "no result from the mail provider",
            },
      );
    }

    await broadcasts.recordOutcomes(outcomes);
    await broadcasts.refreshCounts(broadcast.id);
    if (batchError !== undefined) {
      throw new Error(`The mail provider did not take a batch: ${batchError}`);
    }
  }

  return {
    audienceSize,

    create: (draft: BroadcastDraft) => broadcasts.create(draft),

    async update(id: string, patch: BroadcastUpdate) {
      const updated = await broadcasts.updateDraft(id, patch);
      if (updated) return { ok: true as const, broadcast: updated };
      const existing = await broadcasts.get(id);
      return existing
        ? { ok: false as const, error: "not_draft" as const }
        : { ok: false as const, error: "not_found" as const };
    },

    async remove(id: string) {
      if (await broadcasts.deleteDraft(id)) return { ok: true as const };
      const existing = await broadcasts.get(id);
      return existing
        ? { ok: false as const, error: "not_draft" as const }
        : { ok: false as const, error: "not_found" as const };
    },

    /** Renders content for a sample recipient, exactly as it would be sent. */
    preview(input: { subject: string; body: string; locale: Locale }) {
      return renderBroadcast({
        ...input,
        values: sampleValues[input.locale],
        unsubscribeUrl: unsubscribeUrl(links, "preview"),
        siteUrl: links.webPublicUrl,
      });
    },

    /** Sends one copy with sample values and a marked subject. */
    async sendTest(id: string, to: string, locale: Locale = "es") {
      const broadcast = await broadcasts.get(id);
      if (!broadcast)
        return { ok: false as const, error: "not_found" as const };

      const url = unsubscribeUrl(links, "test");
      const rendered = await renderBroadcast({
        locale,
        subject: broadcast.subject,
        body: broadcast.body,
        values: sampleValues[locale],
        unsubscribeUrl: url,
        siteUrl: links.webPublicUrl,
      });
      const result = await email.send({
        to,
        ...rendered,
        subject: `${testSubjectPrefix[locale]} ${rendered.subject}`,
        headers: unsubscribeHeaders(url),
      });
      return result.ok
        ? { ok: true as const, messageId: result.id }
        : {
            ok: false as const,
            error: "email_failed" as const,
            detail: result.error,
          };
    },

    /**
     * Sends a draft to every confirmed lead matching its filters, one message
     * per person. The audience is snapshotted into the send log first, and
     * each row records what the provider answered.
     *
     * A draft whose stored filters or placeholders sending does not know is
     * refused before anything is counted or sent.
     *
     * Safe to call again: a sent broadcast is never sent twice, and a failed
     * or crashed one resumes with the rows still queued.
     */
    async send(
      id: string,
      expectedRecipients: number,
    ): Promise<SendBroadcastResult> {
      const broadcast = await broadcasts.get(id);
      if (!broadcast) return { ok: false, error: "not_found" };

      if (broadcast.status === "draft") {
        const unsupported = unsupportedInDraft(broadcast);
        if (unsupported.filters.length || unsupported.placeholders.length) {
          return { ok: false, error: "unsupported_draft", ...unsupported };
        }
        const actual = await audienceSize(broadcast.filters);
        if (actual !== expectedRecipients) {
          return {
            ok: false,
            error: "recipient_count_changed",
            expected: expectedRecipients,
            actual,
          };
        }
      }

      const at = now();
      const previous = await broadcasts.claimForSending(
        id,
        at,
        new Date(at.getTime() - STALE_SEND_MS),
      );
      if (!previous) {
        const current = (await broadcasts.get(id)) ?? broadcast;
        return {
          ok: false,
          error:
            current.status === "sent" ? "already_sent" : "send_in_progress",
          broadcast: current,
        };
      }

      try {
        // Re-read after the claim: an edit that landed before it must be what
        // goes out, and nothing can edit the broadcast once it is `sending`.
        const claimed = await broadcasts.get(id);
        if (!claimed)
          throw new Error("The broadcast disappeared while sending.");
        // A send that stopped before its audience was copied has an empty log.
        if (claimed.recipientCount === 0) {
          await broadcasts.snapshotRecipients(id, claimed.filters);
        }
        await broadcasts.refreshCounts(id);

        for (;;) {
          const round = await broadcasts.nextQueued(id, SEND_ROUND_SIZE);
          if (round.length === 0) break;
          await sendRound(claimed, round);
        }

        const finished = await broadcasts.finish(id, {
          status: "sent",
          sentAt: now(),
        });
        if (!finished)
          throw new Error("The broadcast disappeared while sending.");
        logger.info("broadcast sent", {
          broadcastId: id,
          sent: finished.sentCount,
          failed: finished.failedCount,
        });
        return { ok: true, broadcast: finished };
      } catch (error) {
        const detail = error instanceof Error ? error.message : String(error);
        logger.error("broadcast send stopped", { broadcastId: id, error });
        const failed = await broadcasts
          .finish(id, { status: "failed", error: detail })
          .catch((finishError: unknown) => {
            logger.error("could not mark the broadcast as failed", {
              broadcastId: id,
              error: finishError,
            });
            return undefined;
          });
        return { ok: false, error: "send_failed", detail, broadcast: failed };
      }
    },
  };
}

export type BroadcastService = ReturnType<typeof createBroadcastService>;
