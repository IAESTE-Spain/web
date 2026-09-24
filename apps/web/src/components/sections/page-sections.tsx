import type { PageSection } from "@/lib/content";
import { RichText } from "../content/rich-text";
import { Photo } from "../media/photo";

/**
 * The body of a fixed page: each section's heading holds the left column
 * while its text reads on the right.
 */
export function PageSections({ sections }: { sections: PageSection[] }) {
  if (sections.length === 0) return null;
  return (
    <div className="max-w-page px-gutter py-section mx-auto">
      <div className="divide-ink/12 border-ink/12 divide-y border-y">
        {sections.map((section) => (
          <section
            key={section.id}
            aria-labelledby={`section-${section.id}`}
            className="grid gap-6 py-12 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-12 md:py-16"
          >
            <h2
              id={`section-${section.id}`}
              className="type-display text-display-sm text-navy md:sticky md:top-[calc(var(--header-height)+2rem)] md:self-start"
            >
              {section.heading}
            </h2>
            <div className="flex flex-col gap-8">
              <RichText value={section.body} />
              {section.image ? (
                <Photo
                  image={section.image}
                  sizes="(min-width: 768px) 55vw, 100vw"
                  className="aspect-[3/2] rounded-lg"
                />
              ) : null}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
