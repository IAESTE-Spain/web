"use client";

import { useParams } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";

import type { Locale } from "@iaeste/validators/locale";
import { cn } from "@iaeste/ui/lib/utils";
import { locales } from "@iaeste/validators/locale";

import { Link, usePathname } from "@/i18n/navigation";

const NAMES: Record<Locale, string> = { es: "Español", en: "English" };

/**
 * Links to the current page in the other languages. Detail pages keep the
 * current slug in the link; the target page redirects to its translated slug.
 */
export function LocaleSwitcher({ className }: { className?: string }) {
  const t = useTranslations("Layout");
  const current = useLocale();
  const pathname = usePathname();
  const params = useParams<Record<string, string>>();

  return (
    <nav
      aria-label={t("languageLabel")}
      className={cn("flex items-center", className)}
    >
      <ul className="flex items-center gap-1">
        {locales.map((locale) => {
          const active = locale === current;
          return (
            <li key={locale}>
              <Link
                // The pathname and params come from the current route, so
                // they always match; next-intl cannot prove that statically.
                href={
                  { pathname, params } as Parameters<typeof Link>[0]["href"]
                }
                locale={locale}
                hrefLang={locale}
                lang={locale}
                aria-current={active ? "true" : undefined}
                aria-label={
                  active
                    ? NAMES[locale]
                    : t("switchTo", { language: NAMES[locale] })
                }
                className={cn(
                  "grid h-9 min-w-9 place-items-center rounded-full px-2 text-xs font-bold transition-colors",
                  active
                    ? "bg-white/15 text-white"
                    : "text-white/70 hover:bg-white/10 hover:text-white",
                )}
              >
                {locale}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
