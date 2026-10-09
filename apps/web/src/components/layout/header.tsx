import { useTranslations } from "next-intl";

import { Button } from "@iaeste/ui/components/button";

import { Link } from "@/i18n/navigation";
import { Signature } from "../brand/logo";
import { Container } from "../sections/container";
import { LocaleSwitcher } from "./locale-switcher";
import { MobileNav } from "./mobile-nav";
import { primaryNav } from "./nav";
import { NavLink } from "./nav-link";

/**
 * Every page opens on a night band, so the header sits on top of it in white.
 * It sticks to the top; where scroll-driven animations are supported it
 * starts transparent and gains a backdrop once the page scrolls. The main
 * action is always in it, at every width; the languages move into the menu
 * below `xl`.
 */
export function Header() {
  const t = useTranslations();

  return (
    <header className="site-header on-night sticky top-0 z-40 -mb-(--header-height) h-(--header-height) text-white">
      <Container className="flex h-full items-center justify-between gap-4">
        <Link
          href="/"
          aria-label={t("Layout.homeLabel")}
          className="shrink-0 rounded-sm"
        >
          <Signature country={t("Layout.country")} />
        </Link>

        <nav aria-label={t("Layout.mainNav")} className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {primaryNav.map((item) => (
              <li key={item.key}>
                <NavLink href={item.href}>{t(`Nav.${item.key}`)}</NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <LocaleSwitcher className="hidden xl:flex" />
          <Button asChild size="sm">
            <Link href="/students">{t("Layout.headerCta")}</Link>
          </Button>
          <MobileNav />
        </div>
      </Container>
    </header>
  );
}
