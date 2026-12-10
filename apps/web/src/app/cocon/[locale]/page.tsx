import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import type { Locale } from "@iaeste/validators/locale";
import { Button } from "@iaeste/ui/components/button";

import { Actions } from "@/components/sections/actions";
import { Container } from "@/components/sections/container";
import { PageSections } from "@/components/sections/page-sections";
import styles from "../_components/accent.module.css";
import { CoconHero } from "../_components/hero";
import { Dateline } from "../_components/paella/dateline";
import { CoconPolicies } from "../_components/policies";
import { RegisterButton } from "../_components/register-button";
import { coconPage } from "../content";
import { coconMetadata } from "../metadata";
import { coconPath, coconSectionLinks } from "../pages";

interface PageProps {
  params: Promise<{ locale: Locale }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale } = await params;
  return coconMetadata(locale);
}

/**
 * The CoCon event page. Layout and section order stay in code; copy and the
 * banner photo come from the `cocon` global in the CMS. The policies have a
 * page of their own, and so do the workshops' sessions; the home shows the
 * trust person and links to the policies.
 */
export default async function CoConPage({ params }: PageProps) {
  const { locale } = await params;
  const [t, page] = await Promise.all([
    getTranslations({ locale, namespace: "CoCon" }),
    coconPage(locale),
  ]);
  const links = coconSectionLinks(locale, page.sections);
  const policies = page.sections.find(({ id }) => id === "policies");
  const register = page.cta ? (
    <RegisterButton cta={page.cta} place="programme" />
  ) : null;

  return (
    <>
      <CoconHero
        badge
        before={
          page.eyebrow ? (
            <p className="text-sky text-sm font-semibold">{page.eyebrow}</p>
          ) : undefined
        }
        title={page.title}
        dateline={
          page.dateline ? (
            <Dateline text={page.dateline} locale={locale} />
          ) : undefined
        }
        lead={page.lead}
        image={page.heroImage}
      >
        {page.cta || links.length > 0 ? (
          <div className="flex flex-col gap-7">
            {links.length > 0 ? (
              <nav aria-label={t("navLabel")}>
                {/* From lg the hero's wash fades out past half its width, so the links wrap before reaching the photo. */}
                <ul className="flex max-w-2xl flex-wrap gap-x-6 gap-y-2">
                  {links.map((link) => (
                    <li key={link.key}>
                      <a
                        href={link.url}
                        className="font-medium text-white underline decoration-white/45 underline-offset-[6px] transition-colors hover:decoration-white"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ) : null}
            {page.cta ? (
              <Actions>
                <RegisterButton cta={page.cta} place="hero" />
              </Actions>
            ) : null}
          </div>
        ) : null}
      </CoconHero>
      {page.notice ? (
        <Container className="pt-section">
          <p className="text-lead text-ink-soft max-w-3xl">{page.notice}</p>
        </Container>
      ) : null}
      <div className={styles.accent}>
        <PageSections
          sections={page.sections.filter(({ id }) => id !== "policies")}
          actions={{
            programme: register,
            fees: page.cta ? (
              <RegisterButton cta={page.cta} place="fees" />
            ) : null,
            workshops: (
              <Button asChild size="lg" variant="outline">
                <a href={coconPath(locale, "workshops")}>{t("seeWorkshops")}</a>
              </Button>
            ),
          }}
        >
          {policies?.kind === "list" ? (
            <CoconPolicies
              section={policies}
              href={coconPath(locale, "wellbeing")}
            />
          ) : null}
        </PageSections>
      </div>
    </>
  );
}
