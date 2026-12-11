import { ArrowDownIcon } from "lucide-react";
import { getTranslations } from "next-intl/server";

import type { Locale } from "@iaeste/validators/locale";
import { Button } from "@iaeste/ui/components/button";

import type { Committee, HomePage } from "@/lib/content";
import { Link } from "@/i18n/navigation";
import { Actions } from "../sections/actions";
import { Section, SectionHeading } from "../sections/section";
import { NetworkMap } from "./network-map";

/**
 * The committees on the map, with the same committees as a list of links
 * under the heading: the map shows where, the list is what you tap. Under
 * it, what to do without one, with a button to the page's lead form
 * (`#info`). On a phone the order is heading, map, list, button.
 */
export async function Network({
  network,
  committees,
  locale,
}: {
  network: NonNullable<HomePage["network"]>;
  committees: Committee[];
  locale: Locale;
}) {
  const t = await getTranslations({ locale });
  const sorted = [...committees].sort((a, b) =>
    a.city.localeCompare(b.city, locale),
  );

  return (
    <Section aria-labelledby="network-title" className="overflow-clip">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:grid-rows-[auto_1fr] lg:gap-x-16 lg:gap-y-8">
        <SectionHeading
          id="network-title"
          title={network.title}
          lead={network.lead}
          className="lg:col-start-1 lg:row-start-1"
        />
        <NetworkMap
          committees={committees}
          label={t("Home.networkMapLabel")}
          legend={{
            canaries: t("Home.legendCanaries"),
            credit: t("Home.mapCredit"),
          }}
          className="lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:-mr-8 lg:self-center"
        />
        <div className="lg:col-start-1 lg:row-start-2 lg:self-start">
          <p className="text-ink-soft text-sm font-semibold">
            {t("Home.committeeCount", { count: committees.length })}
          </p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {sorted.map((committee) => (
              <li key={committee.id}>
                <Button asChild variant="outline" size="sm">
                  <Link
                    href={{ pathname: "/committees", hash: committee.slug }}
                  >
                    {committee.city}
                  </Link>
                </Button>
              </li>
            ))}
          </ul>
          <div className="border-ink/12 mt-8 border-t pt-6">
            <h3 className="text-ink text-lg font-bold">
              {t("Finder.missingTitle")}
            </h3>
            <p className="text-ink-soft mt-1.5">{t("Finder.missingBody")}</p>
            <Actions className="mt-5">
              <Button asChild variant="outline">
                <a
                  href="#info"
                  data-track="cta-click"
                  data-track-place="network"
                >
                  {t("Contact.write")}
                  <ArrowDownIcon />
                </a>
              </Button>
            </Actions>
          </div>
        </div>
      </div>
    </Section>
  );
}
