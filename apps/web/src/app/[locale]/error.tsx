"use client";

import { useEffect } from "react";
import { useTranslations } from "next-intl";

import { Button } from "@iaeste/ui/components/button";

import { PageHero } from "@/components/sections/page-hero";
import { Link } from "@/i18n/navigation";

/**
 * Shown when a page cannot load its content, typically because the CMS is
 * unreachable. Pages already in the cache keep being served from it; this
 * only appears for a page that was never rendered successfully.
 */
export default function PageError({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  const t = useTranslations("Error");
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <PageHero title={t("title")} lead={t("body")}>
      <div className="flex flex-col gap-3 sm:flex-row">
        <Button
          variant="sky"
          size="lg"
          onClick={() => {
            retry();
          }}
        >
          {t("retry")}
        </Button>
        <Button asChild variant="outline-light" size="lg">
          <Link href="/">{t("home")}</Link>
        </Button>
      </div>
    </PageHero>
  );
}
