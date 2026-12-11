import { getTranslations } from "next-intl/server";

import type { Locale } from "@iaeste/validators/locale";
import { tags as seedTags } from "@iaeste/content-seed/post-seed";

import { siteContent } from "@/lib/content";
import { CtaBand } from "./cta-band";

/**
 * The ask that closes a post or an experience. The national site sends
 * students to its form, and readers of a post tagged for companies to the
 * companies page. A committee's site sends everyone to its own form.
 */
export async function ClosingCta({
  locale,
  place,
  tags = [],
}: {
  locale: Locale;
  place: "post" | "experience";
  tags?: string[];
}) {
  const content = await siteContent();
  const [site, t] = await Promise.all([
    content.getCommitteeSite(locale),
    getTranslations({ locale }),
  ]);
  if (site) {
    const { title, lead, image } = site.join.hero;
    return (
      <CtaBand
        title={title}
        lead={lead}
        image={image}
        primary={{
          label: t("Committee.joinCta"),
          href: "/get-involved#info",
        }}
        place={place}
      />
    );
  }
  const forCompanies = tags.includes(seedTags.companies[locale]);
  const copy = forCompanies ? "ClosingCta.companies" : "ClosingCta.students";
  return (
    <CtaBand
      title={t(`${copy}.title`)}
      lead={t(`${copy}.lead`)}
      primary={{
        label: t(`${copy}.button`),
        href: forCompanies ? "/companies" : "/students#info",
      }}
      place={place}
    />
  );
}
