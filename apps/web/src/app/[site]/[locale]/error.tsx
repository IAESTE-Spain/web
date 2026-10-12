"use client";

import { useEffect } from "react";
import { useTranslations } from "next-intl";

import { Button } from "@iaeste/ui/components/button";

import { Actions } from "@/components/sections/actions";
import { PageHero } from "@/components/sections/page-hero";
import { Link } from "@/i18n/navigation";
import { track } from "@/lib/analytics";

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
    track("page-error", error.digest ? { digest: error.digest } : undefined);
  }, [error]);

  return (
    <PageHero title={t("title")} lead={t("body")}>
      <Actions>
        <Button
          size="lg"
          onClick={() => {
            retry();
          }}
        >
          {t("retry")}
        </Button>
        <Button asChild variant="outline" size="lg">
          <Link href="/">{t("home")}</Link>
        </Button>
      </Actions>
    </PageHero>
  );
}
