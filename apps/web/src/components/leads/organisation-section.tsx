import { getTranslations } from "next-intl/server";

import type { Locale } from "@iaeste/validators/locale";

import type { OrganisationInterest } from "./organisation-form";
import { siteContent } from "@/lib/content";
import { FormSection } from "./lead-section";
import { OrganisationForm } from "./organisation-form";

/**
 * The contact form for companies, universities and everyone else, on a
 * section pages link to as `#info`. The office's address stays visible as an
 * alternative to the form.
 */
export async function OrganisationSection({
  interest,
  locale,
}: {
  interest: OrganisationInterest;
  locale: Locale;
}) {
  const [t, settings] = await Promise.all([
    getTranslations({ locale, namespace: "OrganisationForm" }),
    siteContent().then((content) => content.getSiteSettings(locale)),
  ]);
  const email =
    (interest === "company" ? settings.emails.companies : undefined) ??
    (interest === "university" ? settings.emails.universities : undefined) ??
    settings.emails.general;

  return (
    <FormSection
      title={t("title")}
      lead={t(`lead.${interest}`)}
      aside={
        <p className="mt-6 text-white/85">
          {t("orEmail")}{" "}
          <a
            href={`mailto:${email}`}
            className="font-semibold text-white underline underline-offset-4"
          >
            {email}
          </a>
        </p>
      }
    >
      <OrganisationForm interest={interest} />
    </FormSection>
  );
}
