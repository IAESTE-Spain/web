import { ArrowUpRightIcon } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";

import { Button } from "@iaeste/ui/components/button";
import { cn } from "@iaeste/ui/lib/utils";
import { defaultLocale, isLocale } from "@iaeste/validators/locale";
import { COCON_SITE } from "@iaeste/validators/site";

import type { MenuAction, MenuGroup, MenuLink, NavItem } from "./nav";
import { Link } from "@/i18n/navigation";
import { contentFor } from "@/lib/content";
import { localizedPath } from "@/lib/routes";
import { absoluteUrl } from "@/lib/site";
import { currentSiteKey } from "@/lib/sites/current";
import { resolveSite } from "@/lib/sites/registry";
import { SmartLink } from "../content/smart-link";
import { Container } from "../sections/container";
import { HeaderMark } from "./header-mark";
import { LocaleSwitcher } from "./locale-switcher";
import { MobileNav } from "./mobile-nav";
import {
  committeeNav,
  navLinkClass,
  primaryNav,
  programmeNav,
  secondaryNav,
  withCommitteePages,
} from "./nav";
import { NavLink } from "./nav-link";

/**
 * The line under the IAESTE wordmark on a committee's site: its name
 * without the «IAESTE» the wordmark already says, nor «LC».
 */
function signatureName(name: string): string {
  return name.replace(/^IAESTE\s+(LC\s+)?/i, "") || name;
}

/**
 * Every page opens on a night band, so the header sits on top of it in white.
 * It sticks to the top; where scroll-driven animations are supported it
 * starts transparent and gains a backdrop once the page scrolls. The main
 * action is always in it, at every width; the languages move into the menu
 * below `xl`.
 *
 * On a committee's site it carries the committee's logo, or its name under
 * the IAESTE wordmark, links to the committee's pages, the ones it picked
 * for its menu included, and leads back to the national site, in the bar
 * and in the menu. CoCon's site does the same with its logo, the sections of
 * its page and its registration link.
 */
export async function Header() {
  const [t, requested, site] = await Promise.all([
    getTranslations(),
    getLocale(),
    currentSiteKey().then(resolveSite),
  ]);
  const locale = isLocale(requested) ? requested : defaultLocale;
  const committee = site?.kind === "committee" ? site : null;
  const committeeSite = committee
    ? await contentFor(committee.key).getCommitteeSite(locale)
    : null;

  // The header still renders without the page, whose own error explains why.
  const onCocon = site?.kind === "cocon";
  const cocon = onCocon
    ? await contentFor(site.key)
        .getStaticPage("cocon", locale)
        .catch((error: unknown) => {
          console.error("CoCon page unavailable", error);
          return null;
        })
    : null;
  const coconSections = (cocon?.sections ?? []).flatMap(
    ({ id, heading }): MenuLink[] =>
      heading ? [{ key: id, label: heading, url: `#${id}` }] : [],
  );
  const local = committee !== null || onCocon;

  const internal = (item: NavItem): MenuLink => ({
    key: item.key,
    label: t(`Nav.${item.key}`),
    route: item.href,
  });
  const onNational = (item: NavItem): MenuLink => ({
    key: item.key,
    label: t(`Nav.${item.key}`),
    url: absoluteUrl(localizedPath(locale, item.href)),
  });

  const nationalHome = absoluteUrl(localizedPath(locale, "/"));
  const primary = committeeSite
    ? withCommitteePages(committeeNav.map(internal), committeeSite.menu)
    : onCocon
      ? coconSections
      : [
          ...primaryNav.map(internal),
          {
            key: "cocon",
            label: t("Nav.cocon"),
            url: absoluteUrl(localizedPath(locale, "/"), COCON_SITE),
          },
        ];
  const more: MenuGroup = local
    ? {
        title: t("Layout.nationalSite"),
        href: nationalHome,
        links: programmeNav.map(onNational),
      }
    : { title: t("Layout.moreLinks"), links: secondaryNav.map(internal) };
  const cta: MenuAction = committee
    ? { label: t("Layout.committeeCta"), href: "/get-involved#info" }
    : onCocon
      ? (cocon?.cta ?? { label: t("Layout.nationalSite"), href: nationalHome })
      : { label: t("Layout.headerCta"), href: "/students" };
  const country = committee
    ? signatureName(committee.name)
    : t("Layout.country");
  const mark = {
    country,
    logo: committeeSite?.committee.logo?.onDark,
    name: committee?.name ?? t("Layout.homeLabel"),
    cocon: onCocon,
  };

  return (
    <header className="site-header on-night sticky top-0 z-40 -mb-(--header-height) h-(--header-height) text-white">
      <Container className="flex h-full items-center justify-between gap-4">
        <Link
          href="/"
          aria-label={
            local
              ? t("Layout.siteHomeLabel", {
                  name: committee?.name ?? t("Nav.cocon"),
                })
              : t("Layout.homeLabel")
          }
          className="shrink-0 rounded-sm"
        >
          <HeaderMark {...mark} />
        </Link>

        <nav aria-label={t("Layout.mainNav")} className="hidden xl:block">
          <ul
            className={cn(
              "flex items-center",
              committeeSite?.menu.length ? "gap-0" : "gap-1",
            )}
          >
            {/* CoCon's sections do not fit; its hero lists them instead. */}
            {(onCocon ? [] : primary).map((item) => (
              <li key={item.key}>
                {"url" in item ? (
                  <a
                    href={item.url}
                    className={cn(
                      navLinkClass,
                      "text-white/80 hover:text-white",
                    )}
                  >
                    {item.label}
                  </a>
                ) : (
                  <NavLink link={item} />
                )}
              </li>
            ))}
            {/* The bar has no room for both a committee's own pages and the
                national site, which the menu and the footer also link. */}
            {local && !committeeSite?.menu.length ? (
              <li
                className={
                  committee ? "ml-2 border-l border-white/20 pl-2" : undefined
                }
              >
                <a
                  href={nationalHome}
                  className={cn(
                    navLinkClass,
                    "flex items-center gap-1 text-white/80 hover:text-white",
                  )}
                >
                  {t("Layout.nationalSite")}
                  <ArrowUpRightIcon aria-hidden className="size-4" />
                </a>
              </li>
            ) : null}
          </ul>
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <LocaleSwitcher className="hidden xl:flex" />
          <Button asChild size="sm">
            <SmartLink
              href={cta.href}
              data-track="cta-click"
              data-track-place="header"
            >
              {cta.label}
            </SmartLink>
          </Button>
          <MobileNav mark={mark} primary={primary} more={more} cta={cta} />
        </div>
      </Container>
    </header>
  );
}
