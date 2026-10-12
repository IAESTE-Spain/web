import type { Metadata } from "next";
import {
  CircleAlertIcon,
  CircleCheckIcon,
  ClockIcon,
  MailCheckIcon,
} from "lucide-react";
import { getTranslations } from "next-intl/server";

import type { Locale } from "@iaeste/validators/locale";
import { Button } from "@iaeste/ui/components/button";

import { TrackOnMount } from "@/components/analytics/track-on-mount";
import { AutoSubmitForm } from "@/components/sections/auto-submit-form";
import { Outcome } from "@/components/sections/outcome";
import { confirmSubscription } from "@/lib/leads/actions";

// Reads `searchParams`, so it renders per request. The CMS reads it makes are
// still served from the data cache.
export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ locale: Locale }>;
  searchParams: Promise<{ result?: string; token?: string | string[] }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Outcome" });
  return { title: t("metaTitle"), robots: { index: false, follow: false } };
}

/**
 * The page the opt-in link opens, with `?token=`. It confirms by submitting a
 * form, never on the page load itself, because mail scanners open links too.
 * The form submits itself in a browser and has a button as a fallback. Its
 * action comes back with `?result=`.
 */
export default async function ConfirmedPage({
  params,
  searchParams,
}: PageProps) {
  const [{ locale }, { result, token }] = await Promise.all([
    params,
    searchParams,
  ]);
  const [t, common] = await Promise.all([
    getTranslations({ locale, namespace: "Outcome" }),
    getTranslations({ locale, namespace: "Common" }),
  ]);
  const tracking = result ? (
    <TrackOnMount
      event={
        result === "confirmed"
          ? "newsletter-confirmed"
          : "newsletter-confirm-failed"
      }
      data={{ result }}
    />
  ) : null;

  if (typeof token === "string" && token && !result) {
    return (
      <Outcome
        icon={MailCheckIcon}
        title={t("confirmPrompt.title")}
        body={t("confirmPrompt.body")}
      >
        <AutoSubmitForm action={confirmSubscription}>
          <input type="hidden" name="locale" value={locale} />
          <input type="hidden" name="token" value={token} />
          <Button type="submit" size="lg" className="w-full">
            {t("confirmPrompt.action")}
          </Button>
        </AutoSubmitForm>
      </Outcome>
    );
  }
  if (result === "confirmed") {
    return (
      <>
        <Outcome
          icon={CircleCheckIcon}
          title={t("confirmed.title")}
          body={t("confirmed.body")}
          action={{ label: common("allExperiences"), href: "/experiences" }}
        />
        {tracking}
      </>
    );
  }
  if (result === "error") {
    return (
      <>
        <Outcome
          icon={CircleAlertIcon}
          title={t("confirmFailed.title")}
          body={t("confirmFailed.body")}
        />
        {tracking}
      </>
    );
  }
  const expired = result === "expired";
  return (
    <>
      <Outcome
        icon={expired ? ClockIcon : CircleAlertIcon}
        title={t(expired ? "expired.title" : "invalid.title")}
        body={t(expired ? "expired.body" : "invalid.body")}
        action={{ label: t("retry"), href: "/students" }}
      />
      {tracking}
    </>
  );
}
