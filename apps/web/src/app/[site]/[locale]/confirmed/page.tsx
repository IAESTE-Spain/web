import type { Metadata } from "next";
import { CircleAlertIcon, CircleCheckIcon, ClockIcon } from "lucide-react";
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

/** Where the API sends people after the double opt-in link. */
export default async function ConfirmedPage({
  params,
  searchParams,
}: PageProps) {
  const [{ locale }, { result }] = await Promise.all([params, searchParams]);
  const [t, common] = await Promise.all([
    getTranslations({ locale, namespace: "Outcome" }),
    getTranslations({ locale, namespace: "Common" }),
  ]);

  if (result === "confirmed") {
    return (
      <Outcome
        icon={CircleCheckIcon}
        title={t("confirmed.title")}
        body={t("confirmed.body")}
        action={{ label: common("allExperiences"), href: "/experiences" }}
      />
    );
  }
  const expired = result === "expired";
  return (
    <Outcome
      icon={expired ? ClockIcon : CircleAlertIcon}
      title={t(expired ? "expired.title" : "invalid.title")}
      body={t(expired ? "expired.body" : "invalid.body")}
      action={{ label: t("retry"), href: "/students" }}
    />
  );
}
