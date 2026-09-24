import Image from "next/image";

import type { ListSection, LogosSection, PageSection } from "@/lib/content";
import { RichText } from "../content/rich-text";
import { Photo } from "../media/photo";

function ListBody({ section }: { section: ListSection }) {
  if (section.style === "steps") {
    return (
      <ol className="flex flex-col gap-7">
        {section.items.map((item, index) => (
          <li key={item.title} className="grid grid-cols-[3rem_1fr] gap-4">
            <span
              aria-hidden
              className="type-display border-navy text-navy grid size-12 place-items-center rounded-full border-2 text-2xl"
            >
              {index + 1}
            </span>
            <div className="pt-2">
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
        <li key={item.title} className="border-navy border-t-2 pt-4">
          <h3 className="text-ink text-lg font-bold">{item.title}</h3>
          {item.description ? (
            <p className="text-ink-soft mt-2">{item.description}</p>
          ) : null}
        </li>
      ))}
    </ul>
  );
}

function LogosBody({ section }: { section: LogosSection }) {
  if (section.logos.length === 0) return null;
  return (
    <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3">
      {section.logos.map((logo) => (
        <li
          key={logo.url}
          className="bg-card shadow-soft relative grid aspect-[3/2] place-items-center rounded-lg p-6"
        >
          <Image
            src={logo.url}
            alt={logo.alt}
            width={logo.width}
            height={logo.height}
            sizes="12rem"
            className="max-h-full w-auto object-contain"
          />
        </li>
      ))}
    </ul>
  );
}

function SectionBody({ section }: { section: PageSection }) {
  switch (section.kind) {
    case "list":
      return <ListBody section={section} />;
    case "logos":
      return <LogosBody section={section} />;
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
    <div className="max-w-page px-gutter py-section mx-auto">
      <div className="divide-ink/12 border-ink/12 divide-y border-y">
        {sections.map((section) =>
          section.heading ? (
            <section
              key={section.id}
              aria-labelledby={`section-${section.id}`}
              className="grid gap-6 py-12 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-12 md:py-16"
            >
              <div className="md:sticky md:top-[calc(var(--header-height)+2rem)] md:self-start">
                <h2
                  id={`section-${section.id}`}
                  className="type-display text-display-sm text-navy"
                >
                  {section.heading}
                </h2>
                {section.intro ? (
                  <p className="text-ink-soft mt-4 max-w-md text-lg">
                    {section.intro}
                  </p>
                ) : null}
              </div>
              <div className="flex flex-col gap-8">
                <SectionBody section={section} />
              </div>
            </section>
          ) : (
            <div
              key={section.id}
              className="mx-auto flex max-w-prose flex-col gap-8 py-12 md:py-16"
            >
              <SectionBody section={section} />
            </div>
          ),
        )}
      </div>
    </div>
  );
}
