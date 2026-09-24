import { ArrowUpRightIcon } from "lucide-react";

import { cn } from "@iaeste/ui/lib/utils";

import type { HomePage } from "@/lib/content";
import { SmartLink } from "../content/smart-link";

/**
 * The ways into IAESTE as an index, not a card grid: each audience is a
 * full-width row whose name is set in the display face. Without a visible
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
    <section
      aria-labelledby={headingId}
      className="max-w-page px-gutter py-section mx-auto"
    >
      {audiences.title ? (
        <div className="mb-10 max-w-2xl">
          <h2 id={headingId} className="type-display text-display-md text-navy">
            {audiences.title}
          </h2>
          {audiences.lead ? (
            <p className="text-lead text-ink-soft mt-5">{audiences.lead}</p>
          ) : null}
        </div>
      ) : (
        <h2 id={headingId} className="sr-only">
          {heading}
        </h2>
      )}
      <ul className="border-ink/15 border-t">
        {audiences.items.map((audience, index) => (
          <li key={audience.key} className="border-ink/15 border-b">
            <SmartLink
              href={audience.href}
              className="group relative grid items-baseline gap-x-10 gap-y-3 py-8 transition-colors md:grid-cols-[minmax(0,6fr)_minmax(0,5fr)_minmax(0,3fr)] md:py-10"
            >
              <span
                className={cn(
                  "type-display text-navy group-hover:text-blue-strong leading-none transition-[color,translate] duration-500 ease-(--ease-out-expo) group-hover:translate-x-2",
                  index === 0 ? "text-display-lg" : "text-display-md",
                )}
              >
                {audience.title}
              </span>
              <span className="text-ink-soft max-w-md text-lg">
                {audience.summary}
              </span>
              <span className="text-ink inline-flex items-center gap-2 font-bold md:justify-self-end">
                {audience.cta ?? (
                  <span className="sr-only">{audience.title}</span>
                )}
                <span className="border-ink/20 group-hover:border-navy group-hover:bg-navy grid size-10 place-items-center rounded-full border transition-[background-color,border-color,color,rotate] duration-300 ease-(--ease-out-expo) group-hover:rotate-45 group-hover:text-white">
                  <ArrowUpRightIcon className="size-4" />
                </span>
              </span>
            </SmartLink>
          </li>
        ))}
      </ul>
    </section>
  );
}
