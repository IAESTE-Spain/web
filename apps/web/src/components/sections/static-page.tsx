import type { ReactNode } from "react";
import { ArrowRightIcon } from "lucide-react";
import { getTranslations } from "next-intl/server";

import type { Locale } from "@iaeste/validators/locale";
import { Button } from "@iaeste/ui/components/button";

import type { StaticPage } from "@/lib/content";
import { FactList } from "../content/fact-list";
import { SmartLink } from "../content/smart-link";
import { CtaBand } from "./cta-band";
import { PageHero } from "./page-hero";
import { PageSections } from "./page-sections";

/**
 * The template for fixed pages: hero, the page's own sections and figures,
 * then whatever the route adds (lists, FAQs), then the closing band. Pass
 * `closing` to replace the page's own closing band.
 */
export async function StaticPageView({
  page,
  locale,
  children,
  heroExtra,
  closing,
}: {
  page: StaticPage;
  locale: Locale;
  children?: ReactNode;
  heroExtra?: ReactNode;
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
            <p className="text-sky font-semibold">{page.eyebrow}</p>
          ) : undefined
        }
      >
        {actions.length > 0 || heroExtra ? (
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            {actions.map((cta, index) => (
              <Button
                key={cta.href}
                asChild
                variant={index === 0 ? "sky" : "outline-light"}
                size="lg"
              >
                <SmartLink href={cta.href}>
                  {cta.label}
                  {index === 0 ? <ArrowRightIcon /> : null}
                </SmartLink>
              </Button>
            ))}
            {heroExtra}
          </div>
        ) : null}
      </PageHero>
      <PageSections sections={page.sections} />
      {page.facts?.length ? (
        <FactList facts={page.facts} locale={locale} title={t("sources")} />
      ) : null}
      {children}
      {closing ??
        (page.closing ? (
          <CtaBand
            title={page.closing.title}
            lead={page.closing.lead}
            image={page.closing.image}
            primary={page.closing.primary}
            secondary={page.closing.secondary}
          />
        ) : null)}
    </>
  );
}
