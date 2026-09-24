import { useTranslations } from "next-intl";

import { Button } from "@iaeste/ui/components/button";

import { PageHero } from "@/components/sections/page-hero";
import { Link } from "@/i18n/navigation";

export default function NotFound() {
  const t = useTranslations("NotFound");
  return (
    <PageHero title={t("title")} lead={t("body")}>
      <Button asChild variant="sky" size="lg">
        <Link href="/">{t("home")}</Link>
      </Button>
    </PageHero>
  );
}
