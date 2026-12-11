import { ArrowUpRightIcon } from "lucide-react";
import { getTranslations } from "next-intl/server";

import type { Locale } from "@iaeste/validators/locale";
import { Button } from "@iaeste/ui/components/button";

import type { SiteSettings } from "@/lib/content";
import { Lockup } from "@/components/brand/logo";
import { SOCIAL_NETWORKS, SocialIcon } from "@/components/brand/social-icon";
import { CookieSettingsButton } from "@/components/layout/cookie-banner";
import { legalNav } from "@/components/layout/nav";
import { SiteCredit } from "@/components/layout/site-credit";
import { Container } from "@/components/sections/container";
import { localizedPath } from "@/lib/routes";
import { absoluteUrl } from "@/lib/site";

const linkClass =
  "underline decoration-white/30 underline-offset-4 hover:text-white hover:decoration-white";

/** Who runs the event, how to reach them, and the legal links. */
export async function CoconFooter({
  locale,
  settings,
}: {
  locale: Locale;
  settings: SiteSettings;
}) {
  const t = await getTranslations({ locale });
  const year = String(new Date().getFullYear());

  return (
    <footer className="on-night bg-night relative overflow-hidden">
      <Container className="grid gap-12 pt-16 pb-10 lg:grid-cols-2 lg:gap-20 lg:pt-20">
        <div className="flex flex-col gap-6 lg:gap-8">
          <Lockup className="w-24 lg:w-28" />
          <p className="max-w-sm text-white/75">
            {settings.footer.about ?? t("Footer.tagline")}
          </p>
          {settings.emails.general ? (
            <a
              href={`mailto:${settings.emails.general}`}
              className="text-sky decoration-sky/40 hover:decoration-sky w-fit text-sm font-semibold underline underline-offset-4"
            >
              {settings.emails.general}
            </a>
          ) : null}
        </div>

        <div className="flex flex-col gap-8">
          <a
            href={absoluteUrl(localizedPath(locale, "/"))}
            className="text-sky flex w-fit items-center gap-1 text-sm font-semibold transition-colors hover:text-white"
          >
            {t("Layout.nationalSite")}
            <ArrowUpRightIcon aria-hidden className="size-4" />
          </a>
          {settings.socials.length > 0 ? (
            <div>
              <p className="text-sky text-sm font-semibold">
                {t("Footer.follow")}
              </p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {settings.socials.map((social) => (
                  <li key={social.network}>
                    <Button asChild variant="outline" size="sm">
                      <a href={social.url} rel="me noopener">
                        <SocialIcon network={social.network} />
                        {SOCIAL_NETWORKS[social.network].name}
                        <span className="sr-only">: {social.handle}</span>
                      </a>
                    </Button>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </Container>

      <Container className="flex flex-col gap-3 border-t border-white/10 py-6 text-sm text-white/60 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <span>
            {settings.footer.legalName
              ? `© ${year} ${settings.footer.legalName}`
              : t("Footer.rights", { year })}
          </span>
          {legalNav.map(({ key, href }) => (
            <a
              key={key}
              href={absoluteUrl(localizedPath(locale, href))}
              className={linkClass}
            >
              {t(`Nav.${key}`)}
            </a>
          ))}
          <CookieSettingsButton label={t("Footer.cookies")} />
          <SiteCredit
            label={t("Footer.credit")}
            sourceLabel={t("Footer.source")}
          />
        </p>
        <p>
          <a href="https://iaeste.org" className={linkClass}>
            {t("Footer.partOf")}
          </a>
        </p>
      </Container>
    </footer>
  );
}
