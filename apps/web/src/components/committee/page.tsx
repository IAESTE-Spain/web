import { ArrowDownIcon, ArrowRightIcon } from "lucide-react";
import { getTranslations } from "next-intl/server";

import type { Locale } from "@iaeste/validators/locale";
import { Button } from "@iaeste/ui/components/button";

import type {
  CommitteeSite,
  CommitteeSitePage,
  ContentSource,
} from "@/lib/content";
import { SmartLink } from "../content/smart-link";
import { Actions } from "../sections/actions";
import { PageHero } from "../sections/page-hero";
import { formAnchor, SectionList } from "./sections";

/**
 * The hero button that jumps to the page's form, which on a phone is a few
 * screens down. Named after the form's heading.
 */
async function FormJump({
  page,
  locale,
}: {
  page: CommitteeSitePage;
  locale: Locale;
}) {
  const form = page.sections.find(
    (section) => section.kind === "joinForm" || section.kind === "companyForm",
  );
  if (!form) return null;
  const t = await getTranslations({ locale });
  const label =
    form.heading ??
    (form.kind === "joinForm"
      ? t("Committee.formTitle")
      : t("OrganisationForm.title"));
  return (
    <Button
      asChild
      size="lg"
      variant={page.hero.primary ? "outline" : "default"}
    >
      <a
        href={`#${formAnchor[form.kind]}`}
        data-track="cta-click"
        data-track-place="committee-form"
      >
        {label}
        <ArrowDownIcon />
      </a>
    </Button>
  );
}

/**
 * A committee's inner page, its about and join pages included: the hero,
 * then the sections the committee picked. When the page has a form, the hero
 * gets a button that jumps to it.
 */
export async function CommitteePageView({
  page,
  site,
  content,
  locale,
}: {
  page: CommitteeSitePage;
  site: CommitteeSite;
  content: ContentSource;
  locale: Locale;
}) {
  const { hero } = page;
  const jump = await FormJump({ page, locale });
  return (
    <>
      <PageHero
        title={hero.title}
        lead={hero.lead}
        image={hero.image}
        before={
          hero.eyebrow ? (
            <p className="text-sm font-semibold text-white">{hero.eyebrow}</p>
          ) : undefined
        }
      >
        {hero.primary || jump ? (
          <Actions>
            {hero.primary ? (
              <Button asChild size="lg">
                <SmartLink
                  href={hero.primary.href}
                  data-track="cta-click"
                  data-track-place="committee-page"
                >
                  {hero.primary.label}
                  <ArrowRightIcon />
                </SmartLink>
              </Button>
            ) : null}
            {jump}
          </Actions>
        ) : null}
      </PageHero>
      <SectionList
        sections={page.sections}
        site={site}
        content={content}
        locale={locale}
      />
    </>
  );
}
