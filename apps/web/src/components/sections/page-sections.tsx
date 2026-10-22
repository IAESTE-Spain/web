import Image from "next/image";

import { cn } from "@iaeste/ui/lib/utils";

import type { LinkedLogo, ListSection, PageSection } from "@/lib/content";
import { RichText } from "../content/rich-text";
import { Photo } from "../media/photo";
import { Container } from "./container";
import { SectionHeading } from "./section";

export function ListBody({
  section,
}: {
  section: Pick<ListSection, "style" | "items">;
}) {
  if (section.style === "steps") {
    return (
      <ol className="flex flex-col gap-7">
        {section.items.map((item, index) => (
          <li key={item.title} className="flex gap-4">
            <span
              aria-hidden
              className="type-display bg-blue-strong grid size-10 shrink-0 place-items-center rounded-full text-lg text-white"
            >
              {index + 1}
            </span>
            <div className="pt-1.5">
              <h3 className="text-ink text-lg font-bold">{item.title}</h3>
              {item.description ? (
                <p className="text-ink-soft mt-1">{item.description}</p>
              ) : null}
            </div>
          </li>
        ))}
      </ol>
    );
  }

  if (section.style === "timeline") {
    return (
      <ol className="border-ink/15 flex flex-col border-l-2">
        {section.items.map((item) => (
          <li
            key={`${item.label ?? ""}-${item.title}`}
            className="relative pb-8 pl-8 last:pb-0"
          >
            <span
              aria-hidden
              className="bg-blue absolute top-2 -left-[7px] size-3 rounded-full"
            />
            {item.label ? (
              <p className="type-display tabular text-display-xs text-navy">
                {item.label}
              </p>
            ) : null}
            <h3 className="text-ink mt-1 text-lg font-bold">{item.title}</h3>
            {item.description ? (
              <p className="text-ink-soft mt-1">{item.description}</p>
            ) : null}
          </li>
        ))}
      </ol>
    );
  }

  return (
    <ul className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
      {section.items.map((item) => (
        <li key={item.title} className="border-blue border-t-2 pt-4">
          <h3 className="text-ink text-lg font-bold">{item.title}</h3>
          {item.description ? (
            <p className="text-ink-soft mt-2">{item.description}</p>
          ) : null}
        </li>
      ))}
    </ul>
  );
}

const logoCard = "bg-card shadow-soft relative block aspect-[3/2] rounded-lg";

/** Logos on white cards; a logo with an `href` links to the organisation. */
export function LogosBody({ logos }: { logos: LinkedLogo[] }) {
  if (logos.length === 0) return null;
  return (
    <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3">
      {logos.map((logo) => {
        const image = (
          <span className="absolute inset-6">
            <Image
              src={logo.url}
              alt={logo.alt}
              fill
              sizes="12rem"
              className="object-contain"
            />
          </span>
        );
        return (
          <li key={logo.url}>
            {logo.href ? (
              <a
                href={logo.href}
                rel="noopener"
                className={cn(logoCard, "hover:shadow-lift transition-shadow")}
              >
                {image}
              </a>
            ) : (
              <div className={logoCard}>{image}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}

function SectionBody({ section }: { section: PageSection }) {
  switch (section.kind) {
    case "list":
      return <ListBody section={section} />;
    case "logos":
      return <LogosBody logos={section.logos} />;
    default:
      return (
        <>
          <RichText value={section.body} />
          {section.image ? (
            <Photo
              image={section.image}
              sizes="(min-width: 768px) 55vw, 100vw"
              className="aspect-[3/2] rounded-lg"
            />
          ) : null}
        </>
      );
  }
}

/**
 * The body of a fixed page: each section's heading holds the left column
 * while its content reads on the right. A section without a heading (a legal
 * text) reads as one column.
 */
export function PageSections({ sections }: { sections: PageSection[] }) {
  if (sections.length === 0) return null;
  return (
    <Container className="py-section">
      <div className="divide-ink/12 border-ink/12 divide-y border-y">
        {sections.map((section) =>
          section.heading ? (
            <section
              key={section.id}
              aria-labelledby={`section-${section.id}`}
              className="grid gap-6 py-10 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-12 md:py-16"
            >
              <SectionHeading
                id={`section-${section.id}`}
                title={section.heading}
                lead={section.intro}
                size="sm"
                className="md:sticky md:top-[calc(var(--header-height)+2rem)] md:max-w-md md:self-start"
              />
              <div className="flex flex-col gap-8">
                <SectionBody section={section} />
              </div>
            </section>
          ) : (
            <div
              key={section.id}
              className="mx-auto flex max-w-prose flex-col gap-8 py-10 md:py-16"
            >
              <SectionBody section={section} />
            </div>
          ),
        )}
      </div>
    </Container>
  );
}
