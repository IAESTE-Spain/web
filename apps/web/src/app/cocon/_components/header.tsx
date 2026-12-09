import { ArrowUpRightIcon } from "lucide-react";
import { getTranslations } from "next-intl/server";

import type { Locale } from "@iaeste/validators/locale";
import { Button } from "@iaeste/ui/components/button";
import { cn } from "@iaeste/ui/lib/utils";

import { SmartLink } from "@/components/content/smart-link";
import { LocaleSwitcher } from "@/components/layout/locale-switcher";
import { MobileNav } from "@/components/layout/mobile-nav";
import { navLinkClass, programmeNav } from "@/components/layout/nav";
import { Container } from "@/components/sections/container";
import { Link } from "@/i18n/navigation";
import { localizedPath } from "@/lib/routes";
import { absoluteUrl } from "@/lib/site";
import { coconPage } from "../content";
import { CoconMark } from "./mark";

/**
 * The event's logo, the way to the national site and the registration link.
 * The page's sections are in the menu; on large screens its hero lists them.
 */
export async function CoconHeader({ locale }: { locale: Locale }) {
  const [t, page] = await Promise.all([
    getTranslations({ locale }),
    // Without the page, whose own error explains why, the header still works.
    coconPage(locale).catch((error: unknown) => {
      console.error("CoCon page unavailable", error);
      return null;
    }),
  ]);
  const nationalSite = t("Layout.nationalSite");
  const nationalHome = absoluteUrl(localizedPath(locale, "/"));
  const cta = page?.cta ?? { label: nationalSite, href: nationalHome };

  return (
    <header className="site-header on-night sticky top-0 z-40 -mb-(--header-height) h-(--header-height) text-white">
      <Container className="flex h-full items-center justify-between gap-4">
        <Link
          href="/"
          aria-label={t("Layout.siteHomeLabel", { name: t("Nav.cocon") })}
          className="shrink-0 rounded-sm"
        >
          <CoconMark />
        </Link>

        <nav aria-label={t("Layout.mainNav")} className="hidden xl:block">
          <a
            href={nationalHome}
            className={cn(
              navLinkClass,
              "flex items-center gap-1 text-white/80 hover:text-white",
            )}
          >
            {nationalSite}
            <ArrowUpRightIcon aria-hidden className="size-4" />
          </a>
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
          <MobileNav
            mark={<CoconMark />}
            primary={(page?.sections ?? []).flatMap(({ id, heading }) =>
              heading ? [{ key: id, label: heading, url: `#${id}` }] : [],
            )}
            more={{
              title: nationalSite,
              href: nationalHome,
              links: programmeNav.map(({ key, href }) => ({
                key,
                label: t(`Nav.${key}`),
                url: absoluteUrl(localizedPath(locale, href)),
              })),
            }}
            cta={cta}
          />
        </div>
      </Container>
    </header>
  );
}
