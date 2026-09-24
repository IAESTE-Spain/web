"use client";

import { useState } from "react";
import { MenuIcon } from "lucide-react";
import { useTranslations } from "next-intl";

import { Button } from "@iaeste/ui/components/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@iaeste/ui/components/sheet";

import { Link } from "@/i18n/navigation";
import { LocaleSwitcher } from "./locale-switcher";
import { footerNav } from "./nav";

export function MobileNav() {
  const t = useTranslations();
  const [open, setOpen] = useState(false);
  const close = () => {
    setOpen(false);
  };

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="outline-light"
          size="icon"
          className="lg:hidden"
          aria-label={t("Layout.openMenu")}
        >
          <MenuIcon className="size-5" />
        </Button>
      </SheetTrigger>
      <SheetContent
        side="right"
        tone="night"
        closeLabel={t("Layout.closeMenu")}
        className="overflow-y-auto px-6 pt-5 pb-8"
      >
        <SheetTitle className="type-display text-display-xs text-white/60">
          {t("Layout.menu")}
        </SheetTitle>
        <SheetDescription className="sr-only">
          {t("Layout.mainNav")}
        </SheetDescription>
        <nav
          aria-label={t("Layout.mainNav")}
          className="mt-4 flex flex-col gap-8"
        >
          {footerNav.map((group) => (
            <div key={group.title}>
              <p className="text-sky text-sm font-semibold">
                {t(`Footer.${group.title}`)}
              </p>
              <ul className="mt-2">
                {group.items.map((item) => (
                  <li key={item.key}>
                    <Link
                      href={item.href}
                      onClick={close}
                      className="type-display hover:text-sky block py-1.5 text-[2rem] leading-none text-white transition-colors"
                    >
                      {t(`Nav.${item.key}`)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
        <div className="mt-auto flex items-center justify-between gap-4 border-t border-white/15 pt-6">
          <LocaleSwitcher />
          <Button asChild variant="sky">
            <Link href="/students" onClick={close}>
              {t("Layout.headerCta")}
            </Link>
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
