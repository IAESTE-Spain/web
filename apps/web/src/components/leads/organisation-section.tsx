import { getTranslations } from "next-intl/server";

import type { Locale } from "@iaeste/validators/locale";

import type { OrganisationInterest } from "./organisation-form";
import type { CallToAction, Media, StaticPage } from "@/lib/content";
import { siteContent } from "@/lib/content";
import { FormSection } from "./lead-section";
import { OrganisationForm } from "./organisation-form";

/**
 * The page with its buttons to the contact page going to the form on the
 * page itself, which knows who is writing.
 */
export function linkToOwnForm(page: StaticPage): StaticPage {
  const own = (cta?: CallToAction) =>
    cta?.href === "/contact" ? { ...cta, href: "#info" } : cta;
  return { ...page, cta: own(page.cta), secondaryCta: own(page.secondaryCta) };
}

/**
 * The contact form for companies, universities and everyone else, on a
 * section pages link to as `#info`. The office's address stays visible as an
 * alternative to the form.
 */
export async function OrganisationSection({
  interest,
  intro,
  locale,
}: {
  interest: OrganisationInterest;
  /** The page's own words for the section, when it has them. */
  intro?: { title: string; lead?: string; image?: Media };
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
      title={intro?.title ?? t("title")}
      lead={intro?.lead ?? t("lead")}
      image={intro?.image}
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
