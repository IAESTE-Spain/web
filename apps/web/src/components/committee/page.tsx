import type { ReactNode } from "react";
import { ArrowRightIcon } from "lucide-react";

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
import { SectionList } from "./sections";

/**
 * A committee's inner page, its about and join pages included: the hero,
 * then the sections the committee picked.
 */
export function CommitteePageView({
  page,
  site,
  content,
  locale,
  heroExtra,
}: {
  page: CommitteeSitePage;
  site: CommitteeSite;
  content: ContentSource;
  locale: Locale;
  /** An action after the hero's own button. */
  heroExtra?: ReactNode;
}) {
  const { hero } = page;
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
        {hero.primary || heroExtra ? (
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
            {heroExtra}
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
