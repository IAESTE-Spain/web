"use server";

import { cookies, headers } from "next/headers";
import { RedirectType } from "next/navigation";
import { getTranslations } from "next-intl/server";

import type { LeadForm } from "@iaeste/validators/lead";
import { createApiClient } from "@iaeste/api-client";
import { env } from "@iaeste/env/web";
import { defaultLocale, isLocale } from "@iaeste/validators/locale";

import type { LeadApiOutcome, LeadErrorTranslator } from "./api-errors";
import type { LeadFormState } from "./form";
import { redirect } from "@/i18n/navigation";
import { leadStateFromApi } from "./api-errors";
import { clientIpFromHeaders } from "./client-ip";
import { emailLinkResult } from "./email-links";
import { leadFormValues, leadInputFromFormData } from "./form";
import { parseUtmCookie, UTM_COOKIE } from "./utm";
import { validateLead } from "./validate";

const API_TIMEOUT_MS = 10_000;

async function postLead(
  lead: LeadForm,
  ip: string | undefined,
): Promise<LeadApiOutcome> {
  const api = createApiClient(env.API_INTERNAL_URL);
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
 * visitor's language, adds first-touch UTMs from the session cookie when
 * there is one, then hands the lead to the API. Works with and without
 * JavaScript.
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

  const stored = parseUtmCookie((await cookies()).get(UTM_COOKIE)?.value);
  const utm = Object.keys(stored).length > 0 ? stored : undefined;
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

/** The status the API answered, or undefined if it could not be reached. */
async function apiStatus(
  call: (init: RequestInit) => Promise<{ status: number }>,
): Promise<number | undefined> {
  try {
    return (await call({ signal: AbortSignal.timeout(API_TIMEOUT_MS) })).status;
  } catch {
    return undefined;
  }
}

function emailLinkForm(formData: FormData) {
  const locale = formData.get("locale");
  const token = formData.get("token");
  return {
    locale: isLocale(locale) ? locale : defaultLocale,
    token: typeof token === "string" ? token : "",
  };
}

/**
 * The button on the page the opt-in link opens. Confirms, then shows the
 * outcome on the same page without the token in the address bar.
 */
export async function confirmSubscription(formData: FormData): Promise<void> {
  const { locale, token } = emailLinkForm(formData);
  const api = createApiClient(env.API_INTERNAL_URL);
  const status = await apiStatus((init) =>
    api.v1.leads.confirm.$post({ query: { token } }, { init }),
  );
  const result = emailLinkResult("confirmed", status);
  redirect(
    { href: { pathname: "/confirmed", query: { result } }, locale },
    RedirectType.replace,
  );
}

/**
 * The button on the page a broadcast's unsubscribe link opens. Unsubscribes,
 * then shows the outcome on the same page without the token.
 */
export async function unsubscribe(formData: FormData): Promise<void> {
  const { locale, token } = emailLinkForm(formData);
  const api = createApiClient(env.API_INTERNAL_URL);
  const status = await apiStatus((init) =>
    api.v1.unsubscribe.$post({ query: { token } }, { init }),
  );
  const result = emailLinkResult("unsubscribed", status);
  redirect(
    { href: { pathname: "/unsubscribed", query: { result } }, locale },
    RedirectType.replace,
  );
}
