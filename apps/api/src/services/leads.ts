import type { EmailSender } from "@iaeste/email";
import type { LeadForm } from "@iaeste/validators/lead";
import type { Locale } from "@iaeste/validators/locale";
import { renderLeadConfirmation, renderLeadNotification } from "@iaeste/email";
import { OTHER_CITY } from "@iaeste/validators/lead";
import { cityKey } from "@iaeste/validators/lead-admin";

import type { LinkConfig } from "../lib/links";
import type { Logger } from "../lib/logger";
import type { Lead, LeadPatch, LeadRepository } from "../repositories/types";
import { confirmUrl } from "../lib/links";
import { createToken, hashToken, isTokenShaped } from "../lib/tokens";

/** How long an opt-in link works. */
export const CONFIRM_TOKEN_TTL_DAYS = 7;

/**
 * A pending lead who submits again within this window does not get another
 * opt-in email. Stops the form being used to flood someone's inbox.
 */
export const OPT_IN_RESEND_COOLDOWN_MS = 60_000;

export type SubmitLeadResult =
  | {
      ok: true;
      /**
       * `ignored`: honeypot filled, nothing stored. `pending`: opt-in email
       * sent. `updated`: already confirmed, details refreshed, no email.
       * `throttled`: pending and emailed moments ago, not emailed again.
       */
      outcome: "ignored" | "pending" | "updated" | "throttled";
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
  links: LinkConfig;
  /** Inbox told about each new lead. */
  notifyTo: string;
  logger: Logger;
  now: () => Date;
}

export function createLeadService({
  leads,
  email,
  links,
  notifyTo,
  logger,
  now,
}: LeadServiceDependencies) {
  async function sendOptIn(lead: Lead, token: string) {
    const message = await renderLeadConfirmation({
      locale: lead.locale,
      name: lead.name,
      confirmUrl: confirmUrl(links, token),
      expiresInDays: CONFIRM_TOKEN_TTL_DAYS,
      siteUrl: links.webPublicUrl,
    });
    return email.send({ to: lead.email, ...message });
  }

  /** The team notification is best effort: a failure is logged, not shown. */
  async function notifyTeam(lead: Lead, returning: boolean) {
    try {
      const message = await renderLeadNotification({
        lead,
        returning,
        siteUrl: links.webPublicUrl,
      });
      const result = await email.send({
        to: notifyTo,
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
     * the opt-in, a confirmed lead just has its details refreshed.
     */
    async submit(
      form: LeadForm,
      meta: { ip: string | undefined },
    ): Promise<SubmitLeadResult> {
      if (form.website) return { ok: true, outcome: "ignored" };

      const at = now();
      const cityOther =
        form.city === OTHER_CITY ? (form.cityOther ?? null) : null;
      const details = {
        name: form.name,
        city: form.city,
        cityOther,
        cityKey: cityKey(cityOther ?? form.city),
        university: form.university,
        degree: form.degree,
        studyYear: form.studyYear,
        interest: form.interest,
        locale: form.locale,
        utmSource: form.utmSource ?? null,
        utmMedium: form.utmMedium ?? null,
        utmCampaign: form.utmCampaign ?? null,
        consentAt: at,
        consentIp: meta.ip ?? null,
      } satisfies LeadPatch;

      const optIn = freshOptIn(at);
      let existing = await leads.findByEmail(form.email);
      let lead: Lead | undefined;

      if (!existing) {
        lead = await leads.insert({
          email: form.email,
          ...details,
          ...optIn.patch,
          status: "pending",
          unsubscribeToken: createToken(),
        });
        // Lost a race with a concurrent submission of the same address.
        existing = lead ? undefined : await leads.findByEmail(form.email);
      }

      if (existing?.status === "confirmed") {
        lead = await leads.update(existing.id, details);
        if (lead) await notifyTeam(lead, true);
        return { ok: true, outcome: "updated" };
      }

      if (existing) {
        const recentlyEmailed =
          existing.status === "pending" &&
          at.getTime() - existing.updatedAt.getTime() <
            OPT_IN_RESEND_COOLDOWN_MS;
        if (recentlyEmailed) return { ok: true, outcome: "throttled" };

        lead = await leads.update(existing.id, {
          ...details,
          ...optIn.patch,
          status: "pending",
          unsubscribedAt: null,
        });
      }

      if (!lead) throw new Error(`Lead ${form.email} vanished while saving.`);

      const [sent] = await Promise.all([
        sendOptIn(lead, optIn.token),
        existing?.status === "pending"
          ? Promise.resolve()
          : notifyTeam(lead, existing !== undefined),
      ]);
      if (!sent.ok) {
        logger.error("opt-in email was not sent", {
          leadId: lead.id,
          error: sent.error,
        });
        return { ok: false, error: "email_failed", detail: sent.error };
      }
      return { ok: true, outcome: "pending" };
    },

    /** Follows an opt-in link. Following it twice is fine. */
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

    /** Follows an unsubscribe link. Idempotent. */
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
