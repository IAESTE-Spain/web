import type { Metadata } from "next";
import { CircleAlertIcon, MailXIcon } from "lucide-react";
import { getTranslations } from "next-intl/server";

import type { Locale } from "@iaeste/validators/locale";

import { Outcome } from "@/components/sections/outcome";

// Reads `searchParams`, so it renders per request. The CMS reads it makes are
// still served from the data cache.
export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ locale: Locale }>;
  searchParams: Promise<{ result?: string }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Outcome" });
  return { title: t("metaTitle"), robots: { index: false, follow: false } };
}

/** Where the API sends people after the unsubscribe link. */
export default async function UnsubscribedPage({
  params,
  searchParams,
}: PageProps) {
  const [{ locale }, { result }] = await Promise.all([params, searchParams]);
  const t = await getTranslations({ locale, namespace: "Outcome" });

  if (result === "unsubscribed") {
    return (
      <Outcome
        icon={MailXIcon}
        title={t("unsubscribed.title")}
        body={t("unsubscribed.body")}
      />
    );
  }
  return (
    <Outcome
      icon={CircleAlertIcon}
      title={t("unsubscribeInvalid.title")}
      body={t("unsubscribeInvalid.body")}
      action={{ label: t("contact"), href: "/contact" }}
    />
  );
}
