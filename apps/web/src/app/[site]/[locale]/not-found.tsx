import { useTranslations } from "next-intl";

import { Button } from "@iaeste/ui/components/button";

import { Actions } from "@/components/sections/actions";
import { PageHero } from "@/components/sections/page-hero";
import { Link } from "@/i18n/navigation";

export default function NotFound() {
  const t = useTranslations("NotFound");
  return (
    <PageHero title={t("title")} lead={t("body")}>
      <Actions>
        <Button asChild size="lg">
          <Link href="/">{t("home")}</Link>
        </Button>
      </Actions>
    </PageHero>
  );
}
