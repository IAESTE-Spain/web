"use client";

import { useState } from "react";
import { ArrowRightIcon, MenuIcon } from "lucide-react";
import { useTranslations } from "next-intl";

import { Button } from "@iaeste/ui/components/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@iaeste/ui/components/sheet";
import { cn } from "@iaeste/ui/lib/utils";

import { Link } from "@/i18n/navigation";
import { usePathname } from "@/i18n/pathname";
import { Signature } from "../brand/logo";
import { LocaleSwitcher } from "./locale-switcher";
import { primaryNav, secondaryNav } from "./nav";

/**
 * The menu below `lg`: the six main destinations large, the rest small in
 * two columns, and the main action pinned at the bottom with the languages.
 * Everything fits a 667px screen without scrolling.
 */
export function MobileNav() {
  const t = useTranslations();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const close = () => {
    setOpen(false);
  };
  const isCurrent = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="-mr-2 lg:hidden"
          aria-label={t("Layout.openMenu")}
        >
          <MenuIcon className="size-6" />
        </Button>
      </SheetTrigger>
      <SheetContent
        side="right"
        tone="night"
        closeLabel={t("Layout.closeMenu")}
        className="px-gutter gap-0 overflow-y-auto pb-[max(1.5rem,env(safe-area-inset-bottom))]"
      >
        <div className="flex h-(--header-height) shrink-0 items-center">
          <Signature country={t("Layout.country")} />
        </div>
        <SheetTitle className="sr-only">{t("Layout.menu")}</SheetTitle>
        <SheetDescription className="sr-only">
          {t("Layout.mainNav")}
        </SheetDescription>

        <nav aria-label={t("Layout.mainNav")} className="mt-3">
          <ul className="flex flex-col">
            {primaryNav.map((item) => {
              const current = isCurrent(item.href);
              return (
                <li key={item.key}>
                  <Link
                    href={item.href}
                    onClick={close}
                    aria-current={current ? "page" : undefined}
                    className={cn(
                      "flex items-center gap-3 py-1.5 text-2xl font-bold tracking-tight transition-colors",
                      current ? "text-sky" : "hover:text-sky text-white",
                    )}
                  >
                    {t(`Nav.${item.key}`)}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="mt-4 border-t border-white/15 pt-3">
          <p className="text-sky text-sm font-semibold">
            {t("Layout.moreLinks")}
          </p>
          <ul className="mt-1 grid grid-cols-2 gap-x-6">
            {secondaryNav.map((item) => (
              <li key={item.key}>
                <Link
                  href={item.href}
                  onClick={close}
                  className="block py-1.5 text-white/75 transition-colors hover:text-white"
                >
                  {t(`Nav.${item.key}`)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-auto flex flex-col gap-2 pt-5">
          <Button asChild className="w-full">
            <Link href="/students" onClick={close}>
              {t("Layout.headerCta")}
              <ArrowRightIcon />
            </Link>
          </Button>
          <LocaleSwitcher labels="names" className="justify-center" />
        </div>
      </SheetContent>
    </Sheet>
  );
}
