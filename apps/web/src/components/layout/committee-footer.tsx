import Image from "next/image";
import { ArrowUpRightIcon } from "lucide-react";
import { getTranslations } from "next-intl/server";

import type { Locale } from "@iaeste/validators/locale";
import { Button } from "@iaeste/ui/components/button";

import type { NavItem } from "./nav";
import type { StaticPathname } from "@/i18n/routing";
import type {
  CommitteePageLink,
  CommitteeSite,
  SiteSettings,
} from "@/lib/content";
import { Link } from "@/i18n/navigation";
import { localizedPath } from "@/lib/routes";
import { absoluteUrl } from "@/lib/site";
import { Lockup } from "../brand/logo";
import { SOCIAL_NETWORKS, SocialIcon } from "../brand/social-icon";
import { Container } from "../sections/container";
import { CookieSettingsButton } from "./cookie-banner";
import {
  committeeNav,
  legalNav,
  pageHref,
  programmeNav,
  withCommitteePages,
} from "./nav";
import { SiteCredit } from "./site-credit";

const linkClass =
  "inline-block py-1 text-white/80 transition-colors hover:text-white";

/**
 * The footer of a committee's site: how to reach the committee, its pages,
 * every one of its own pages included, and the national site it belongs
 * to, where the programme pages and the privacy policy live.
 */
export async function CommitteeFooter({
  site,
  pages,
  settings,
  locale,
}: {
  site: CommitteeSite;
  /** The committee's published pages. */
  pages: CommitteePageLink[];
  settings: SiteSettings;
  locale: Locale;
}) {
  const t = await getTranslations({ locale });
  const { committee } = site;
  const logo = committee.logo?.onDark;
  const links = withCommitteePages(
    committeeNav.map((item) => ({
      key: item.key,
      label: t(`Nav.${item.key}`),
      route: item.href,
    })),
    pages,
  );
  const national = (route: StaticPathname) =>
    absoluteUrl(localizedPath(locale, route));
  const nationalLinks: NavItem[] = [
    ...programmeNav,
    { key: "committees", href: "/committees" },
  ];
  const year = String(new Date().getFullYear());

  return (
    <footer className="on-night bg-night relative overflow-hidden">
      <Container className="grid gap-12 pt-16 pb-10 lg:grid-cols-[1.1fr_2fr] lg:gap-20 lg:pt-20">
        <div className="flex flex-col gap-6 lg:gap-8">
          {logo ? (
            <Image
              src={logo.url}
              alt={committee.name}
              width={Math.round((56 * logo.width) / logo.height)}
              height={56}
              className="h-12 w-fit lg:h-14"
            />
          ) : (
            <Lockup className="w-24 lg:w-28" />
          )}
          <div className="flex max-w-sm flex-col gap-3 text-white/75">
            {committee.description ? <p>{committee.description}</p> : null}
            <p>
              {t.rich("Footer.committeePartOf", {
                name: committee.name,
                link: (chunks) => (
                  <a
                    href={national("/")}
                    className="font-semibold text-white underline decoration-white/30 underline-offset-4 hover:decoration-white"
                  >
                    {chunks}
                  </a>
                ),
              })}
            </p>
          </div>
          <address className="text-sm leading-relaxed text-white/70 not-italic">
            <span className="block font-bold text-white">{committee.name}</span>
            {committee.universities.map((university) => (
              <span key={university} className="block">
                {university}
              </span>
            ))}
            {committee.email ? (
              <a
                href={`mailto:${committee.email}`}
                className="text-sky decoration-sky/40 hover:decoration-sky mt-2 inline-block font-semibold underline underline-offset-4"
              >
                {committee.email}
              </a>
            ) : null}
          </address>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3">
          <nav aria-label={committee.name}>
            <p className="text-sky text-sm font-semibold">{committee.name}</p>
            <ul className="mt-3 space-y-0.5">
              {links.map((link) =>
                "url" in link ? null : (
                  <li key={link.key}>
                    <Link
                      href={"route" in link ? link.route : pageHref(link.page)}
                      className={linkClass}
                    >
                      {link.label}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </nav>
          <nav aria-label={t("Layout.nationalSite")}>
            <a
              href={national("/")}
              className="text-sky flex w-fit items-center gap-1 text-sm font-semibold transition-colors hover:text-white"
            >
              {t("Layout.nationalSite")}
              <ArrowUpRightIcon aria-hidden className="size-4" />
            </a>
            <ul className="mt-3 space-y-0.5">
              {nationalLinks.map((item) => (
                <li key={item.key}>
                  <a href={national(item.href)} className={linkClass}>
                    {t(`Nav.${item.key}`)}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          {settings.socials.length > 0 ? (
            <div className="col-span-2 sm:col-span-1">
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
              href={national(href)}
              className="underline decoration-white/30 underline-offset-4 hover:text-white hover:decoration-white"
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
