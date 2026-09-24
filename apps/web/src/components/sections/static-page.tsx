import type { ReactNode } from "react";
import { ArrowRightIcon } from "lucide-react";

import { Button } from "@iaeste/ui/components/button";

import type { StaticPage } from "@/lib/content";
import { SmartLink } from "../content/smart-link";
import { PageHero } from "./page-hero";
import { PageSections } from "./page-sections";

/**
 * The template for fixed pages: hero, then the page's own sections, then
 * whatever the route adds (lists, FAQs, calls to action).
 */
export function StaticPageView({
  page,
  children,
  heroExtra,
}: {
  page: StaticPage;
  children?: ReactNode;
  heroExtra?: ReactNode;
}) {
  return (
    <>
      <PageHero title={page.title} lead={page.lead} image={page.heroImage}>
        {page.cta || heroExtra ? (
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            {page.cta ? (
              <Button asChild variant="sky" size="lg">
                <SmartLink href={page.cta.href}>
                  {page.cta.label}
                  <ArrowRightIcon />
                </SmartLink>
              </Button>
            ) : null}
            {heroExtra}
          </div>
        ) : null}
      </PageHero>
      <PageSections sections={page.sections} />
      {children}
    </>
  );
}
