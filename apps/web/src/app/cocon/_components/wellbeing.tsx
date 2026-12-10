import { ChevronDownIcon } from "lucide-react";

import type { ListSection, Media } from "@/lib/content";
import { Container } from "@/components/sections/container";
import { CoconHero } from "./hero";
import { Paragraphs } from "./paragraphs";
import { TrustPerson } from "./trust-person";

/**
 * The wellbeing page: the trust person first, with every way to reach them,
 * then each policy as a row that opens to its full text.
 */
export function CoconWellbeing({
  section,
  image,
}: {
  section: ListSection;
  image?: Media;
}) {
  return (
    <>
      <CoconHero
        title={section.heading}
        lead={section.intro}
        image={image}
        size="compact"
      />
      <Container className="py-section grid items-start gap-12 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-16">
        {section.contact ? (
          <TrustPerson
            contact={section.contact}
            className="md:sticky md:top-[calc(var(--header-height)+2rem)]"
          />
        ) : null}
        <ul className="divide-ink/12 border-ink/12 divide-y border-y md:col-start-2">
          {section.items.map((item) => (
            <li key={item.title}>
              <details className="group">
                <summary className="text-ink flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg font-bold [&::-webkit-details-marker]:hidden">
                  {item.title}
                  <ChevronDownIcon
                    aria-hidden
                    className="text-ink-soft size-5 shrink-0 transition-transform group-open:rotate-180 motion-reduce:transition-none"
                  />
                </summary>
                {item.description ? (
                  <div className="flex max-w-prose flex-col gap-3 pb-6">
                    <Paragraphs
                      text={item.description}
                      className="text-ink-soft"
                    />
                  </div>
                ) : null}
              </details>
            </li>
          ))}
        </ul>
      </Container>
    </>
  );
}
