import { ArrowRightIcon } from "lucide-react";
import { getTranslations } from "next-intl/server";

import type { Locale } from "@iaeste/validators/locale";
import { Button } from "@iaeste/ui/components/button";

import type { Committee, HomePage } from "@/lib/content";
import { SmartLink } from "../content/smart-link";
import { NetworkMap } from "./network-map";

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
    <section aria-labelledby="network-title" className="overflow-hidden">
      <div className="max-w-page px-gutter py-section mx-auto grid items-center gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div>
          <h2
            id="network-title"
            className="type-display text-display-md text-navy"
          >
            {network.title}
          </h2>
          {network.lead ? (
            <p className="text-lead text-ink-soft mt-5 max-w-md">
              {network.lead}
            </p>
          ) : null}
          <Button asChild size="lg" className="mt-9">
            <SmartLink href={cta.href}>
              {cta.label}
              <ArrowRightIcon className="transition-transform duration-300 ease-(--ease-out-expo) group-hover/button:translate-x-1" />
            </SmartLink>
          </Button>
        </div>
        <NetworkMap
          committees={committees}
          label={t("networkMapLabel")}
          legend={{
            committee: t("legendCommittee"),
            city: t("legendCity"),
            canaries: t("legendCanaries"),
            credit: t("mapCredit"),
          }}
          className="lg:-mr-8"
        />
      </div>
    </section>
  );
}
