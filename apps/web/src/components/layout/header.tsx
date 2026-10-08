import { ArrowUpRightIcon } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";

import { Button } from "@iaeste/ui/components/button";
import { cn } from "@iaeste/ui/lib/utils";
import { defaultLocale, isLocale } from "@iaeste/validators/locale";

import type { MenuAction, MenuGroup, MenuLink, NavItem } from "./nav";
import { Link } from "@/i18n/navigation";
import { localizedPath } from "@/lib/routes";
import { absoluteUrl } from "@/lib/site";
import { currentSiteKey } from "@/lib/sites/current";
import { resolveSite } from "@/lib/sites/registry";
import { Signature } from "../brand/logo";
import { Container } from "../sections/container";
import { LocaleSwitcher } from "./locale-switcher";
import { MobileNav } from "./mobile-nav";
import {
  committeeNav,
  navLinkClass,
  primaryNav,
  programmeNav,
  secondaryNav,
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
 * below `lg`.
 *
 * On a committee's site it carries the committee's name, links to the
 * committee's own pages, and leads back to the national site: from `xl` in
 * the bar, where it fits beside the committee's pages, and in the menu.
 */
export async function Header() {
  const [t, requested, site] = await Promise.all([
    getTranslations(),
    getLocale(),
    currentSiteKey().then(resolveSite),
  ]);
  const locale = isLocale(requested) ? requested : defaultLocale;
  const committee = site?.kind === "committee" ? site : null;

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
  const primary = (committee ? committeeNav : primaryNav).map(internal);
  const more: MenuGroup = committee
    ? {
        title: t("Layout.nationalSite"),
        href: nationalHome,
        links: programmeNav.map(onNational),
      }
    : { title: t("Layout.moreLinks"), links: secondaryNav.map(internal) };
  const cta: MenuAction = committee
    ? {
        label: t("Layout.committeeCta"),
        href: { pathname: "/get-involved", hash: "info" },
      }
    : { label: t("Layout.headerCta"), href: { pathname: "/students" } };
  const country = committee
    ? signatureName(committee.name)
    : t("Layout.country");

  return (
    <header className="site-header on-night sticky top-0 z-40 -mb-(--header-height) h-(--header-height) text-white">
      <Container className="flex h-full items-center justify-between gap-4">
        <Link
          href="/"
          aria-label={
            committee
              ? t("Layout.siteHomeLabel", { name: committee.name })
              : t("Layout.homeLabel")
          }
          className="shrink-0 rounded-sm"
        >
          <Signature country={country} />
        </Link>

        <nav aria-label={t("Layout.mainNav")} className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {primary.map((item) =>
              "route" in item ? (
                <li key={item.key}>
                  <NavLink href={item.route}>{item.label}</NavLink>
                </li>
              ) : null,
            )}
            {committee ? (
              <li className="ml-2 hidden border-l border-white/20 pl-2 xl:block">
                <a
                  href={nationalHome}
                  className={cn(
                    navLinkClass,
                    "flex items-center gap-1 whitespace-nowrap text-white/80 hover:text-white",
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
          <LocaleSwitcher className="hidden lg:flex" />
          <Button asChild size="sm">
            <Link href={cta.href}>{cta.label}</Link>
          </Button>
          <MobileNav
            country={country}
            primary={primary}
            more={more}
            cta={cta}
          />
        </div>
      </Container>
    </header>
  );
}
