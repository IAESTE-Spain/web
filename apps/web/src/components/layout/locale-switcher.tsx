"use client";

// The plain link: the one from `@/i18n/navigation` writes `/es` in front of
// Spanish URLs when it changes language.
import Link from "next/link";
import { useParams } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";

import type { Locale } from "@iaeste/validators/locale";
import { buttonVariants } from "@iaeste/ui/components/button";
import { cn } from "@iaeste/ui/lib/utils";
import { locales } from "@iaeste/validators/locale";

import { getPathname } from "@/i18n/navigation";
import { usePathname } from "@/i18n/pathname";

const NAMES: Record<Locale, string> = {
  es: "Español",
  en: "English",
  ca: "Català",
};

/**
 * Links to the current page in the other languages. Detail pages keep the
 * current slug in the link; the target page redirects to its translated slug.
 * `labels="names"` spells the languages out, for the menu.
 */
export function LocaleSwitcher({
  className,
  labels = "codes",
}: {
  className?: string;
  labels?: "codes" | "names";
}) {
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
                href={getPathname({
                  href: { pathname, params } as Parameters<
                    typeof getPathname
                  >[0]["href"],
                  locale,
                })}
                prefetch={false}
                hrefLang={locale}
                lang={locale}
                data-track="locale-switch"
                data-track-to={locale}
                aria-current={active ? "true" : undefined}
                aria-label={
                  active
                    ? NAMES[locale]
                    : t("switchTo", { language: NAMES[locale] })
                }
                className={cn(
                  buttonVariants({ variant: "ghost", size: "sm" }),
                  "aria-[current]:bg-ink/10 on-night:aria-[current]:bg-white/15 on-night:aria-[current]:text-white",
                  labels === "codes"
                    ? "min-w-9 px-2 text-xs"
                    : "text-ink-soft on-night:text-white/75",
                )}
              >
                {labels === "codes" ? locale : NAMES[locale]}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
