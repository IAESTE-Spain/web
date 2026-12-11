import { ArrowRightIcon } from "lucide-react";
import { getTranslations } from "next-intl/server";

import type { Locale } from "@iaeste/validators/locale";
import { Button } from "@iaeste/ui/components/button";

import type { ContentSource, PageSection } from "@/lib/content";
import { provenanceFor } from "@/lib/provenance";
import { PostRow } from "../content/post-row";
import { SmartLink } from "../content/smart-link";
import { Actions } from "../sections/actions";
import { Section, SectionHeading } from "../sections/section";

/**
 * What being in a committee is like: the join page's text beside the latest
 * posts by committees that the national site also lists.
 */
export async function CommitteeLife({
  life,
  content,
  locale,
}: {
  life: PageSection;
  content: ContentSource;
  locale: Locale;
}) {
  const [t, posts, origin] = await Promise.all([
    getTranslations({ locale, namespace: "Home" }),
    content.listPosts(locale),
    provenanceFor(content, "/blog/[slug]", locale),
  ]);
  const examples = posts.filter((post) => post.committee).slice(0, 2);

  return (
    <Section tone="paper-deep" aria-labelledby="committee-life-title">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div>
          <SectionHeading
            id="committee-life-title"
            title={life.heading ?? ""}
            lead={life.intro}
          />
          <Actions className="mt-8">
            <Button asChild variant="outline" size="lg">
              <SmartLink
                href={`/students#${life.id}`}
                data-track="cta-click"
                data-track-place="committee-life"
              >
                {t("committeeLifeCta")}
                <ArrowRightIcon />
              </SmartLink>
            </Button>
          </Actions>
        </div>
        {examples.length > 0 ? (
          <ul className="flex flex-col gap-10">
            {examples.map((post) => (
              <li key={post.id}>
                <PostRow
                  post={post}
                  locale={locale}
                  headingLevel="h3"
                  {...origin(post)}
                />
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </Section>
  );
}
