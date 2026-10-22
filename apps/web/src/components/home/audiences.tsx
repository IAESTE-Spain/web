import { ArrowUpRightIcon } from "lucide-react";

import { Card, CardDescription, CardTitle } from "@iaeste/ui/components/card";

import type { HomePage } from "@/lib/content";
import { SmartLink } from "../content/smart-link";
import { Section, SectionHeading } from "../sections/section";

/**
 * The ways into IAESTE, one card each. The whole card is the link. Students
 * are the default path, so their card is the navy one. Without a visible
 * heading from the content, `heading` labels the section for screen readers.
 */
export function Audiences({
  audiences,
  headingId,
  heading,
}: {
  audiences: HomePage["audiences"];
  headingId: string;
  heading: string;
}) {
  if (audiences.items.length === 0) return null;
  return (
    <Section aria-labelledby={headingId}>
      {audiences.title ? (
        <SectionHeading
          id={headingId}
          title={audiences.title}
          lead={audiences.lead}
          className="mb-10"
        />
      ) : (
        <h2 id={headingId} className="sr-only">
          {heading}
        </h2>
      )}
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(15rem,1fr))]">
        {audiences.items.map((audience) => (
          <li key={audience.key}>
            <Card
              tone={audience.key === "students" ? "night" : "paper"}
              interactive
              className="group h-full"
            >
              <CardTitle>{audience.title}</CardTitle>
              <CardDescription>{audience.summary}</CardDescription>
              <SmartLink
                href={audience.href}
                data-track="cta-click"
                data-track-place="audiences"
                className="text-blue-strong on-night:text-sky mt-auto inline-flex items-center gap-2 pt-4 font-bold after:absolute after:inset-0 after:rounded-xl"
              >
                {audience.cta ?? audience.title}
                <ArrowUpRightIcon
                  aria-hidden
                  className="size-4 transition-transform duration-300 ease-(--ease-out-expo) group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </SmartLink>
            </Card>
          </li>
        ))}
      </ul>
    </Section>
  );
}
