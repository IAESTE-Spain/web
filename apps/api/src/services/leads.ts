import type { EmailSender } from "@iaeste/email";
import type { LeadForm } from "@iaeste/validators/lead";
import type { Locale } from "@iaeste/validators/locale";
import { renderLeadConfirmation, renderLeadNotification } from "@iaeste/email";
import { nameKey } from "@iaeste/validators/lead-admin";

import type {
  CommitteeContact,
  CommitteeDirectory,
} from "../lib/committee-directory";
import type { LinkConfig } from "../lib/links";
import type { Logger } from "../lib/logger";
import type { Lead, LeadPatch, LeadRepository } from "../repositories/types";
import { confirmUrl } from "../lib/links";
import { createToken, hashToken, isTokenShaped } from "../lib/tokens";

/** How long an opt-in link works. */
export const CONFIRM_TOKEN_TTL_DAYS = 7;

/**
 * A known address that submits again within this window gets no email: no
 * second opt-in for a pending lead, no second team notification for a
 * confirmed one. Stops the form being used to flood an inbox.
 */
export const RESUBMIT_COOLDOWN_MS = 60_000;

export type SubmitLeadResult =
  | {
      ok: true;
      /**
       * `ignored`: honeypot filled, nothing stored. `pending`: opt-in email
       * sent. `updated`: already confirmed, lead unchanged, team told.
       * `throttled`: submitted moments ago, nothing sent again.
       * `stored`: newsletter box unticked, no opt-in email. A new address
       * is stored; a known one is left as it is.
       */
      outcome: "ignored" | "pending" | "updated" | "throttled" | "stored";
    }
  | { ok: false; error: "email_failed"; detail: string };

export type ConfirmLeadResult =
  | { ok: true; locale: Locale }
  | { ok: false; error: "invalid" | "expired"; locale?: Locale };

export type UnsubscribeResult =
  { ok: true; locale: Locale } | { ok: false; error: "invalid" };

export interface LeadServiceDependencies {
  leads: LeadRepository;
  email: EmailSender;
  committees: CommitteeDirectory;
  links: LinkConfig;
  /** Inbox told about leads without a committee that has an email. */
  notifyTo: string;
  logger: Logger;
  now: () => Date;
}

export function createLeadService({
  leads,
  email,
  committees,
  links,
  notifyTo,
  logger,
  now,
}: LeadServiceDependencies) {
  async function sendOptIn(lead: Lead, token: string) {
    const message = await renderLeadConfirmation({
      locale: lead.locale,
      name: lead.name,
      confirmUrl: confirmUrl(links, lead.locale, token),
      expiresInDays: CONFIRM_TOKEN_TTL_DAYS,
      siteUrl: links.webPublicUrl,
    });
    return email.send({ to: lead.email, ...message });
  }

  /**
   * Tells the lead's committee, or the national inbox when it has none with
   * an email. Best effort: a failure is logged, not shown.
   */
  async function notifyTeam(
    lead: Lead,
    committee: CommitteeContact | null,
    returning: boolean,
  ) {
    try {
      const message = await renderLeadNotification({
        lead,
        returning,
        siteUrl: links.webPublicUrl,
      });
      const result = await email.send({
        to: committee?.email ?? notifyTo,
        replyTo: lead.email,
        ...message,
      });
      if (!result.ok) {
        logger.error("lead notification was not sent", {
          leadId: lead.id,
          error: result.error,
        });
      }
    } catch (error) {
      logger.error("lead notification failed", { leadId: lead.id, error });
    }
  }

  function freshOptIn(at: Date) {
    const token = createToken();
    const expires = new Date(
      at.getTime() + CONFIRM_TOKEN_TTL_DAYS * 24 * 60 * 60 * 1000,
    );
    return {
      token,
      patch: {
        confirmTokenHash: hashToken(token),
        confirmTokenExpiresAt: expires,
      },
    };
  }

  return {
    /**
     * Stores a form submission. The email is unique, so a repeat submission
     * updates the existing lead: a pending or unsubscribed lead is (re)sent
     * the opt-in. A confirmed lead is left as it is, and the team is sent
     * what was submitted. Without the newsletter, a new address is stored
     * with no opt-in and no consent, and a known one is left as it is,
     * whatever its status; the team is sent what was submitted. The
     * team hears about every lead except a repeat from one still pending,
     * which it has already been told about.
     */
    async submit(
      form: LeadForm,
      meta: { ip: string | undefined },
    ): Promise<SubmitLeadResult> {
      if (form.website) return { ok: true, outcome: "ignored" };

      const at = now();
      const student = "university" in form ? form : null;
      const committee = student
        ? await committees.forUniversity(student.university)
        : "committee" in form && form.committee
          ? await committees.forSlug(form.committee)
          : null;
      const details = {
        name: form.name,
        university: student?.university ?? null,
        universityKey: student ? nameKey(student.university) : null,
        committee: committee?.slug ?? null,
        degree: student?.degree ?? null,
        phone: student?.phone ?? null,
        organisation:
          "organisation" in form ? (form.organisation ?? null) : null,
        message: form.message ?? null,
        interest: form.interest,
        locale: form.locale,
        utmSource: form.utmSource ?? null,
        utmMedium: form.utmMedium ?? null,
        utmCampaign: form.utmCampaign ?? null,
      } satisfies LeadPatch;

      if (!form.newsletter) {
        let existing = await leads.findByEmail(form.email);
        if (!existing) {
          const lead = await leads.insert({
            email: form.email,
            ...details,
            status: "not_subscribed",
            unsubscribeToken: createToken(),
          });
          if (lead) {
            await notifyTeam(lead, committee, false);
            return { ok: true, outcome: "stored" };
          }
          // Lost a race with a concurrent submission of the same address,
          // which has just told the team.
          existing = await leads.findByEmail(form.email);
          if (!existing) throw new Error("A lead vanished while saving.");
        }
        // Anyone can submit any address, so this never changes a known lead:
        // not its status, details, consent or links. The team gets the
        // submitted details instead; touching the lead starts the cooldown.
        const elapsed = at.getTime() - existing.updatedAt.getTime();
        if (elapsed >= RESUBMIT_COOLDOWN_MS) {
          await leads.update(existing.id, {});
          await notifyTeam(
            { ...existing, ...details, status: "not_subscribed" },
            committee,
            true,
          );
        }
        return { ok: true, outcome: "stored" };
      }

      const consent = { consentAt: at, consentIp: meta.ip ?? null };
      const optIn = freshOptIn(at);
      let existing = await leads.findByEmail(form.email);
      let lead: Lead | undefined;

      if (!existing) {
        lead = await leads.insert({
          email: form.email,
          ...details,
          ...consent,
          ...optIn.patch,
          status: "pending",
          unsubscribeToken: createToken(),
        });
        // Lost a race with a concurrent submission of the same address.
        existing = lead ? undefined : await leads.findByEmail(form.email);
      }

      const recentlySubmitted =
        existing !== undefined &&
        at.getTime() - existing.updatedAt.getTime() < RESUBMIT_COOLDOWN_MS;

      if (existing?.status === "confirmed") {
        // Anyone can submit any address, so the form never rewrites a
        // confirmed lead's name, language or committee. The team gets the
        // submitted details instead; touching the lead starts the cooldown.
        if (recentlySubmitted) return { ok: true, outcome: "throttled" };
        await leads.update(existing.id, {});
        await notifyTeam({ ...existing, ...details }, committee, true);
        return { ok: true, outcome: "updated" };
      }

      if (existing) {
        // A pending lead without a token was not emailed: its opt-in failed.
        const recentlyEmailed =
          recentlySubmitted &&
          existing.status === "pending" &&
          existing.confirmTokenHash !== null;
        if (recentlyEmailed) return { ok: true, outcome: "throttled" };

        lead = await leads.update(existing.id, {
          ...details,
          ...consent,
          ...optIn.patch,
          status: "pending",
          unsubscribedAt: null,
        });
      }

      if (!lead) throw new Error("A lead vanished while saving.");

      const [sent] = await Promise.all([
        sendOptIn(lead, optIn.token),
        existing?.status === "pending"
          ? Promise.resolve()
          : notifyTeam(lead, committee, existing !== undefined),
      ]);
      if (!sent.ok) {
        logger.error("opt-in email was not sent", {
          leadId: lead.id,
          error: sent.error,
        });
        await leads.update(lead.id, {
          confirmTokenHash: null,
          confirmTokenExpiresAt: null,
        });
        return { ok: false, error: "email_failed", detail: sent.error };
      }
      return { ok: true, outcome: "pending" };
    },

    /** The language of the lead an opt-in token belongs to. Changes nothing. */
    async confirmTokenLocale(token: string): Promise<Locale | undefined> {
      if (!isTokenShaped(token)) return undefined;
      return (await leads.findByConfirmTokenHash(hashToken(token)))?.locale;
    },

    /** Confirms the lead an opt-in token belongs to. Doing it twice is fine. */
    async confirm(token: string): Promise<ConfirmLeadResult> {
      if (!isTokenShaped(token)) return { ok: false, error: "invalid" };

      const lead = await leads.findByConfirmTokenHash(hashToken(token));
      if (!lead) return { ok: false, error: "invalid" };
      if (lead.status === "confirmed") return { ok: true, locale: lead.locale };
      // Someone who unsubscribed must fill in the form again to come back.
      if (lead.status === "unsubscribed") {
        return { ok: false, error: "invalid", locale: lead.locale };
      }

      const at = now();
      if (!lead.confirmTokenExpiresAt || lead.confirmTokenExpiresAt <= at) {
        return { ok: false, error: "expired", locale: lead.locale };
      }

      await leads.update(lead.id, { status: "confirmed", confirmedAt: at });
      return { ok: true, locale: lead.locale };
    },

    /**
     * The language of the lead an unsubscribe token belongs to. Changes
     * nothing.
     */
    async unsubscribeTokenLocale(token: string): Promise<Locale | undefined> {
      if (!isTokenShaped(token)) return undefined;
      return (await leads.findByUnsubscribeToken(token))?.locale;
    },

    /** Unsubscribes the lead a token belongs to. Idempotent. */
    async unsubscribe(token: string): Promise<UnsubscribeResult> {
      if (!isTokenShaped(token)) return { ok: false, error: "invalid" };

      const lead = await leads.findByUnsubscribeToken(token);
      if (!lead) return { ok: false, error: "invalid" };
      if (lead.status !== "unsubscribed") {
        await leads.update(lead.id, {
          status: "unsubscribed",
          unsubscribedAt: now(),
          confirmTokenHash: null,
          confirmTokenExpiresAt: null,
        });
      }
      return { ok: true, locale: lead.locale };
    },
  };
}

export type LeadService = ReturnType<typeof createLeadService>;
