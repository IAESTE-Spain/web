import { ArrowRightIcon } from "lucide-react";
import { getTranslations } from "next-intl/server";

import type { Locale } from "@iaeste/validators/locale";
import { Button } from "@iaeste/ui/components/button";

import type { Committee, HomePage } from "@/lib/content";
import { SmartLink } from "../content/smart-link";
import { Actions } from "../sections/actions";
import { Section, SectionHeading } from "../sections/section";
import { NetworkMap } from "./network-map";

/** The committees on the map. On a phone the map comes before the button. */
export async function Network({
  network,
  committees,
  locale,
}: {
  network: NonNullable<HomePage["network"]>;
  committees: Committee[];
  locale: Locale;
}) {
  const t = await getTranslations({ locale, namespace: "Home" });
  const cta = network.cta ?? {
    label: t("networkCta"),
    href: "/get-involved",
  };

  return (
    <Section aria-labelledby="network-title" className="overflow-hidden">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:grid-rows-[auto_1fr] lg:gap-x-16 lg:gap-y-8">
        <SectionHeading
          id="network-title"
          title={network.title}
          lead={network.lead}
          className="lg:col-start-1 lg:row-start-1"
        />
        <NetworkMap
          committees={committees}
          label={t("networkMapLabel")}
          legend={{
            committee: t("legendCommittee"),
            city: t("legendCity"),
            canaries: t("legendCanaries"),
            credit: t("mapCredit"),
          }}
          className="lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:-mr-8 lg:self-center"
        />
        <Actions className="lg:col-start-1 lg:row-start-2 lg:self-start">
          <Button asChild size="lg">
            <SmartLink href={cta.href}>
              {cta.label}
              <ArrowRightIcon />
            </SmartLink>
          </Button>
        </Actions>
      </div>
    </Section>
  );
}
