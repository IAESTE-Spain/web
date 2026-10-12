import type { Metadata } from "next";
import { CircleAlertIcon, MailIcon, MailXIcon } from "lucide-react";
import { getTranslations } from "next-intl/server";

import type { Locale } from "@iaeste/validators/locale";
import { Button } from "@iaeste/ui/components/button";

import { TrackOnMount } from "@/components/analytics/track-on-mount";
import { Outcome } from "@/components/sections/outcome";
import { unsubscribe } from "@/lib/leads/actions";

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
 * The page a broadcast's unsubscribe link opens, with `?token=`. It
 * unsubscribes only when the button is pressed, because mail scanners open
 * links too. The button's action comes back with `?result=`.
 */
export default async function UnsubscribedPage({
  params,
  searchParams,
}: PageProps) {
  const [{ locale }, { result, token }] = await Promise.all([
    params,
    searchParams,
  ]);
  const t = await getTranslations({ locale, namespace: "Outcome" });
  const tracking = result ? (
    <TrackOnMount event="newsletter-unsubscribed" data={{ result }} />
  ) : null;

  if (typeof token === "string" && token && !result) {
    return (
      <Outcome
        icon={MailIcon}
        title={t("unsubscribePrompt.title")}
        body={t("unsubscribePrompt.body")}
      >
        <form action={unsubscribe}>
          <input type="hidden" name="locale" value={locale} />
          <input type="hidden" name="token" value={token} />
          <Button type="submit" size="lg" className="w-full">
            {t("unsubscribePrompt.action")}
          </Button>
        </form>
      </Outcome>
    );
  }
  if (result === "unsubscribed") {
    return (
      <>
        <Outcome
          icon={MailXIcon}
          title={t("unsubscribed.title")}
          body={t("unsubscribed.body")}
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
          title={t("unsubscribeFailed.title")}
          body={t("unsubscribeFailed.body")}
        />
        {tracking}
      </>
    );
  }
  return (
    <>
      <Outcome
        icon={CircleAlertIcon}
        title={t("unsubscribeInvalid.title")}
        body={t("unsubscribeInvalid.body")}
        action={{ label: t("contact"), href: "/contact" }}
      />
      {tracking}
    </>
  );
}
