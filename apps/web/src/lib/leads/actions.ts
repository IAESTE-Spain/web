"use server";

import { cookies, headers } from "next/headers";
import { getTranslations } from "next-intl/server";

import type { LeadForm } from "@iaeste/validators/lead";
import { createApiClient } from "@iaeste/api-client";
import { env } from "@iaeste/env/web";
import { defaultLocale, isLocale } from "@iaeste/validators/locale";

import type { LeadApiOutcome, LeadErrorTranslator } from "./api-errors";
import type { LeadFormState } from "./form";
import { leadStateFromApi } from "./api-errors";
import { clientIpFromHeaders } from "./client-ip";
import { leadFormValues, leadInputFromFormData } from "./form";
import { parseUtmCookie, UTM_COOKIE } from "./utm";
import { validateLead } from "./validate";

const API_TIMEOUT_MS = 10_000;

async function postLead(
  lead: LeadForm,
  ip: string | undefined,
): Promise<LeadApiOutcome> {
  const api = createApiClient(env.API_INTERNAL_URL ?? env.NEXT_PUBLIC_API_URL);
  try {
    const response = await api.v1.leads.$post(
      { json: lead },
      {
        // The API records the consent IP and rate-limits per address. Pass on
        // the visitor's, or every lead would carry the site server's.
        headers: ip ? { "x-forwarded-for": ip } : {},
        init: { signal: AbortSignal.timeout(API_TIMEOUT_MS) },
      },
    );
    const body: unknown = await response.json().catch(() => null);
    return { kind: "response", status: response.status, body };
  } catch {
    return { kind: "unreachable" };
  }
}

/**
 * The lead form's server action. Validates with the shared schema and the
 * visitor's language, adds first-touch UTMs from the session cookie, then
 * hands the lead to the API. Works with and without JavaScript.
 */
export async function submitLead(
  _previous: LeadFormState,
  formData: FormData,
): Promise<LeadFormState> {
  const submittedLocale = formData.get("locale");
  const locale = isLocale(submittedLocale) ? submittedLocale : defaultLocale;
  const tErrors = await getTranslations({
    locale,
    namespace: "LeadForm.errors",
  });
  const t: LeadErrorTranslator = (key, values) => tErrors(key, values);

  const utm = parseUtmCookie((await cookies()).get(UTM_COOKIE)?.value);
  const values = leadFormValues(formData);
  const validation = validateLead(
    leadInputFromFormData(formData, { locale, utm }),
    t,
  );
  if (!validation.ok) {
    return { status: "error", fieldErrors: validation.fieldErrors, values };
  }

  const outcome = await postLead(
    validation.data,
    clientIpFromHeaders(await headers()),
  );
  return leadStateFromApi(outcome, {
    email: validation.data.email,
    newsletter: !validation.data.newsletterOptOut,
    values,
    t,
  });
}
