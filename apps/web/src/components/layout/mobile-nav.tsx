"use client";

import { useState } from "react";
import { ArrowRightIcon, ArrowUpRightIcon, MenuIcon } from "lucide-react";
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

import type { MenuAction, MenuGroup, MenuLink } from "./nav";
import { Link } from "@/i18n/navigation";
import { usePathname } from "@/i18n/pathname";
import { Signature } from "../brand/logo";
import { LocaleSwitcher } from "./locale-switcher";

/** A page of this site through the locale-aware `Link`; anything else as a plain anchor. */
function MenuAnchor({
  link,
  className,
  onClick,
  current,
}: {
  link: MenuLink;
  className: string;
  onClick: () => void;
  current?: boolean;
}) {
  if ("route" in link) {
    return (
      <Link
        href={link.route}
        onClick={onClick}
        aria-current={current ? "page" : undefined}
        className={className}
      >
        {link.label}
      </Link>
    );
  }
  return (
    <a href={link.url} onClick={onClick} className={className}>
      {link.label}
    </a>
  );
}

/**
 * The menu below `xl`: the site's main destinations large, a group of
 * further links small in two columns, and the main action pinned at the
 * bottom with the languages. Everything fits a 667px screen without
 * scrolling.
 */
export function MobileNav({
  country,
  primary,
  more,
  cta,
}: {
  /** The line under the wordmark, as in the header. */
  country: string;
  primary: MenuLink[];
  more: MenuGroup;
  cta: MenuAction;
}) {
  const t = useTranslations();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const close = () => {
    setOpen(false);
  };
  const isCurrent = (link: MenuLink) =>
    "route" in link &&
    (pathname === link.route || pathname.startsWith(`${link.route}/`));

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="-mr-2 xl:hidden"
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
          <Signature country={country} />
        </div>
        <SheetTitle className="sr-only">{t("Layout.menu")}</SheetTitle>
        <SheetDescription className="sr-only">
          {t("Layout.mainNav")}
        </SheetDescription>

        <nav aria-label={t("Layout.mainNav")} className="mt-3">
          <ul className="flex flex-col">
            {primary.map((link) => {
              const current = isCurrent(link);
              return (
                <li key={link.key}>
                  <MenuAnchor
                    link={link}
                    onClick={close}
                    current={current}
                    className={cn(
                      "flex items-center gap-3 py-1.5 text-2xl font-bold tracking-tight transition-colors",
                      current ? "text-sky" : "hover:text-sky text-white",
                    )}
                  />
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="mt-4 border-t border-white/15 pt-3">
          {more.href ? (
            <a
              href={more.href}
              onClick={close}
              className="text-sky flex w-fit items-center gap-1 text-sm font-semibold transition-colors hover:text-white"
            >
              {more.title}
              <ArrowUpRightIcon aria-hidden className="size-4" />
            </a>
          ) : (
            <p className="text-sky text-sm font-semibold">{more.title}</p>
          )}
          <ul className="mt-1 grid grid-cols-2 gap-x-6">
            {more.links.map((link) => (
              <li key={link.key}>
                <MenuAnchor
                  link={link}
                  onClick={close}
                  className="block py-1.5 text-white/75 transition-colors hover:text-white"
                />
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-auto flex flex-col gap-2 pt-5">
          <Button asChild className="w-full">
            <Link href={cta.href} onClick={close}>
              {cta.label}
              <ArrowRightIcon />
            </Link>
          </Button>
          <LocaleSwitcher labels="names" className="justify-center" />
        </div>
      </SheetContent>
    </Sheet>
  );
}
