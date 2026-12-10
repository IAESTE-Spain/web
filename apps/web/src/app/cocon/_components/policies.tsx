import { useTranslations } from "next-intl";

import { Button } from "@iaeste/ui/components/button";

import type { ListSection } from "@/lib/content";
import { Actions } from "@/components/sections/actions";
import { SectionRow } from "@/components/sections/page-sections";
import { TrustPerson } from "./trust-person";

/**
 * The policies' row on the CoCon home: the trust person's card and a link to
 * the page with every policy.
 */
export function CoconPolicies({
  section,
  href,
}: {
  section: ListSection;
  href: string;
}) {
  const t = useTranslations("CoCon");
  if (!section.heading) return null;
  return (
    <SectionRow
      id={section.id}
      heading={section.heading}
      intro={section.intro}
      aside={
        <Actions>
          <Button asChild size="lg" variant="outline">
            <a href={href}>{t("seePolicies")}</a>
          </Button>
        </Actions>
      }
    >
      {section.contact ? (
        <TrustPerson
          contact={section.contact}
          heading="h3"
          className="max-w-md"
        />
      ) : null}
    </SectionRow>
  );
}
