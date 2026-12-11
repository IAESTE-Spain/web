import type { ReactNode } from "react";
import { ArrowRightIcon } from "lucide-react";
import { getTranslations } from "next-intl/server";

import type { Locale } from "@iaeste/validators/locale";
import { Button } from "@iaeste/ui/components/button";

import type { StaticPage } from "@/lib/content";
import { FactList } from "../content/fact-list";
import { SmartLink } from "../content/smart-link";
import { Actions } from "./actions";
import { CtaBand } from "./cta-band";
import { PageHero } from "./page-hero";
import { PageSections } from "./page-sections";

/**
 * The template for fixed pages: hero, the page's own sections and figures,
 * then whatever the route adds (lists, FAQs), then the closing band. Pass
 * `closing` to replace the page's own closing band, or `null` for none,
 * as on pages with the lead form.
 */
export async function StaticPageView({
  page,
  locale,
  children,
  closing,
  sectionActions,
}: {
  page: StaticPage;
  locale: Locale;
  /** Buttons under a section's heading, by section id. */
  sectionActions?: Partial<Record<string, ReactNode>>;
  children?: ReactNode;
  closing?: ReactNode;
}) {
  const t = await getTranslations({ locale, namespace: "Common" });
  const actions = [page.cta, page.secondaryCta].filter(
    (cta) => cta !== undefined,
  );
  return (
    <>
      <PageHero
        title={page.title}
        lead={page.lead}
        image={page.heroImage}
        before={
          page.eyebrow ? (
            <p className="text-blue-strong w-fit rounded-full bg-white px-3 py-1 text-sm font-bold">
              {page.eyebrow}
            </p>
          ) : undefined
        }
      >
        {actions.length > 0 ? (
          <Actions>
            {actions.map((cta, index) => (
              <Button
                key={cta.href}
                asChild
                variant={index === 0 ? "default" : "outline"}
                size="lg"
              >
                <SmartLink
                  href={cta.href}
                  data-track="cta-click"
                  data-track-place="page"
                >
                  {cta.label}
                  {index === 0 ? <ArrowRightIcon /> : null}
                </SmartLink>
              </Button>
            ))}
          </Actions>
        ) : null}
      </PageHero>
      <PageSections sections={page.sections} actions={sectionActions} />
      {page.facts?.length ? (
        <FactList facts={page.facts} locale={locale} title={t("figures")} />
      ) : null}
      {children}
      {closing !== undefined ? (
        closing
      ) : page.closing ? (
        <CtaBand
          title={page.closing.title}
          lead={page.closing.lead}
          image={page.closing.image}
          primary={page.closing.primary}
          secondary={page.closing.secondary}
        />
      ) : null}
    </>
  );
}
