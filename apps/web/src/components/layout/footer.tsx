import { getTranslations } from "next-intl/server";

import type { Locale } from "@iaeste/validators/locale";
import { Button } from "@iaeste/ui/components/button";
import { COCON_SITE } from "@iaeste/validators/site";

import { contentFor, loadSiteSettings } from "@/lib/content";
import { localizedPath } from "@/lib/routes";
import { absoluteUrl } from "@/lib/site";
import { currentSiteKey } from "@/lib/sites/current";
import { Lockup } from "../brand/logo";
import { SOCIAL_NETWORKS, SocialIcon } from "../brand/social-icon";
import { SmartLink } from "../content/smart-link";
import { Container } from "../sections/container";
import { CommitteeFooter } from "./committee-footer";
import { CookieSettingsButton } from "./cookie-banner";
import { footerNav } from "./nav";
import { SiteCredit } from "./site-credit";

export async function Footer({ locale }: { locale: Locale }) {
  const site = await currentSiteKey();
  const [t, settings, committeeSite] = await Promise.all([
    getTranslations({ locale }),
    loadSiteSettings(site, locale),
    contentFor(site)
      .getCommitteeSite(locale)
      .catch((error: unknown) => {
        console.error("Committee site unavailable", error);
        return null;
      }),
  ]);
  if (committeeSite) {
    return (
      <CommitteeFooter
        site={committeeSite}
        pages={await contentFor(site).listCommitteePages(locale)}
        settings={settings}
        locale={locale}
      />
    );
  }

  return (
    <footer className="on-night bg-night relative overflow-hidden">
      <Container className="grid gap-12 pt-16 pb-10 lg:grid-cols-[1.1fr_2fr] lg:gap-20 lg:pt-20">
        <div className="flex flex-col gap-6 lg:gap-8">
          <Lockup className="w-24 lg:w-28" />
          <p className="max-w-sm text-white/75">
            {settings.footer.about ?? t("Footer.tagline")}
          </p>
          <address className="text-sm leading-relaxed text-white/70 not-italic">
            <span className="block font-bold text-white">
              {settings.office?.name ?? t("Contact.office")}
            </span>
            {settings.office?.lines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
            {settings.emails.general ? (
              <a
                href={`mailto:${settings.emails.general}`}
                className="text-sky decoration-sky/40 hover:decoration-sky mt-2 inline-block font-semibold underline underline-offset-4"
              >
                {settings.emails.general}
              </a>
            ) : null}
          </address>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3">
          {footerNav.map((group) => (
            <nav key={group.title} aria-label={t(`Footer.${group.title}`)}>
              <p className="text-sky text-sm font-semibold">
                {t(`Footer.${group.title}`)}
              </p>
              <ul className="mt-3 space-y-0.5">
                {group.items.map((item) => (
                  <li key={item.key}>
                    <SmartLink
                      // The CoCon site has none of these pages.
                      href={
                        site === COCON_SITE
                          ? absoluteUrl(localizedPath(locale, item.href))
                          : item.href
                      }
                      className="inline-block py-1 text-white/80 transition-colors hover:text-white"
                    >
                      {t(`Nav.${item.key}`)}
                    </SmartLink>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <div className="col-span-2 sm:col-span-3">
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
        </div>
      </Container>

      <Container className="flex flex-col gap-3 border-t border-white/10 py-6 text-sm text-white/60 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <span>
            {settings.footer.legalName
              ? `© ${String(new Date().getFullYear())} ${settings.footer.legalName}`
              : t("Footer.rights", { year: new Date().getFullYear() })}
          </span>
          <CookieSettingsButton label={t("Footer.cookies")} />
          <SiteCredit label={t("Footer.credit")} />
        </p>
        <p>
          <a
            href="https://iaeste.org"
            className="underline decoration-white/30 underline-offset-4 hover:text-white hover:decoration-white"
          >
            {t("Footer.partOf")}
          </a>
        </p>
      </Container>
    </footer>
  );
}
