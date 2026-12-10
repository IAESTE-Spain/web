import type { ReactNode } from "react";
import Image from "next/image";

import { cn } from "@iaeste/ui/lib/utils";

import type {
  LinkedLogo,
  ListSection,
  PageSection,
  ScheduleDay,
} from "@/lib/content";
import { inlineWithLinks } from "../content/inline-links";
import { RichText } from "../content/rich-text";
import { Photo } from "../media/photo";
import { Actions } from "./actions";
import { CoconSectionParts } from "./cocon-parts";
import { CoconContact, CoconTeamBody } from "./cocon-team";
import { Container } from "./container";
import { buildScheduleGrid } from "./schedule-grid";
import { SectionHeading } from "./section";
import { inlineWithTransit } from "./transit-text";

function CardDescriptionText({
  text,
  inline = inlineWithLinks,
}: {
  text: string;
  inline?: (text: string) => ReactNode;
}) {
  const lines = text.split("\n");
  if (!lines.some((line) => line.startsWith("- "))) {
    return (
      <p className="text-ink-soft mt-2 whitespace-pre-line">{inline(text)}</p>
    );
  }
  const blocks: { kind: "paragraph" | "list"; lines: string[] }[] = [];
  for (const line of lines) {
    if (!line.trim()) continue;
    const previous = blocks.at(-1);
    if (line.startsWith("- ")) {
      if (previous?.kind === "list") previous.lines.push(line.slice(2));
      else blocks.push({ kind: "list", lines: [line.slice(2)] });
    } else if (line.startsWith("  ") && previous?.kind === "list") {
      const index = previous.lines.length - 1;
      previous.lines[index] = `${previous.lines[index] ?? ""}\n${line.trim()}`;
    } else {
      blocks.push({ kind: "paragraph", lines: [line] });
    }
  }
  return (
    <div className="mt-2 flex flex-col gap-3">
      {blocks.map((block, index) =>
        block.kind === "paragraph" ? (
          <p key={index} className="text-ink-soft">
            {inline(block.lines.join("\n"))}
          </p>
        ) : (
          <ul key={index} className="flex flex-col gap-2.5">
            {block.lines.map((bullet) => (
              <li key={bullet} className="flex items-baseline gap-3">
                <span
                  aria-hidden
                  className="size-2.5 shrink-0 -translate-y-0.5 rounded-full bg-[var(--list-bullet-color,var(--blue-strong))]"
                />
                <span className="text-ink-soft whitespace-pre-line">
                  {inline(bullet)}
                </span>
              </li>
            ))}
          </ul>
        ),
      )}
    </div>
  );
}

export function ListBody({
  section,
}: {
  section: Pick<ListSection, "style" | "items" | "contact" | "journeys"> & {
    id?: string;
  };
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

  if (section.style === "bullets") {
    return (
      <ul className="flex flex-col gap-5">
        {section.items.map((item) => (
          <li key={item.title} className="flex items-baseline gap-4">
            <span
              aria-hidden
              className="size-3 shrink-0 -translate-y-0.5 rounded-full bg-[var(--list-bullet-color,var(--blue-strong))]"
            />
            <div className="flex flex-1 flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <h3 className="text-ink text-lg font-bold">{item.title}</h3>
              {item.description ? (
                <p className="text-ink-soft text-lg tabular-nums">
                  {item.description}
                </p>
              ) : null}
            </div>
          </li>
        ))}
      </ul>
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
    <ul
      className={cn(
        "grid gap-x-8 gap-y-8",
        section.items.length > 1 && "sm:grid-cols-2",
      )}
    >
      {section.contact ? (
        <CoconContact contact={section.contact}>
          {section.contact.description ? (
            <CardDescriptionText text={section.contact.description} />
          ) : null}
        </CoconContact>
      ) : null}
      {section.items.map((item) => (
        <li
          key={item.title}
          data-slot="list-card"
          className={cn(
            "border-blue border-t-2 pt-4",
            section.id === "policies" && "sm:col-span-2",
          )}
        >
          <h3 className="text-ink text-lg font-bold">{item.title}</h3>
          {item.description ? (
            <CardDescriptionText
              text={item.description}
              // The cards beside CoCon's journeys are about getting around, so their line codes show as icons.
              inline={section.journeys ? inlineWithTransit : undefined}
            />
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

export function ScheduleBody({ days }: { days: ScheduleDay[] }) {
  if (days.length === 0) return null;
  const grid = buildScheduleGrid(days);

  return (
    <>
      {grid ? (
        <div
          className="border-navy/25 bg-card hidden overflow-hidden rounded-lg border sm:grid"
          style={{
            gridTemplateColumns: `repeat(${String(grid.days.length)}, minmax(0, 1fr))`,
            gridTemplateRows: `auto repeat(${String(grid.rowCount)}, minmax(1.75rem, auto))`,
          }}
        >
          {grid.days.map((day, index) => (
            <h3
              key={day}
              style={{ gridColumn: index + 1, gridRow: 1 }}
              className={cn(
                "bg-navy border-navy/25 border-b px-2.5 py-2 text-center text-sm font-bold text-white",
                index + 1 < grid.days.length && "border-r",
              )}
            >
              {day}
            </h3>
          ))}
          {grid.cells.map((cell) => {
            const borders = cn(
              "border-navy/25",
              cell.col < grid.days.length && "border-r",
              cell.rowEnd < grid.rowCount + 2 && "border-b",
            );
            return cell.slot ? (
              <div
                key={`${String(cell.col)}-${String(cell.rowStart)}`}
                style={{
                  gridColumn: cell.col,
                  gridRow: `${String(cell.rowStart)} / ${String(cell.rowEnd)}`,
                }}
                className={cn(
                  borders,
                  "flex flex-col items-center justify-center px-2.5 py-3 text-center",
                )}
              >
                <p className="text-ink text-xs font-semibold tabular-nums">
                  {cell.slot.time}
                </p>
                <p className="text-ink-soft mt-1 text-xs leading-snug whitespace-pre-line">
                  {cell.slot.title}
                </p>
              </div>
            ) : (
              <div
                key={`${String(cell.col)}-${String(cell.rowStart)}-empty`}
                aria-hidden
                style={{
                  gridColumn: cell.col,
                  gridRow: `${String(cell.rowStart)} / ${String(cell.rowEnd)}`,
                }}
                className={cn(borders, "bg-paper/70")}
              />
            );
          })}
        </div>
      ) : null}
      <div
        className={cn(
          "border-navy/25 bg-card grid overflow-hidden rounded-lg border-t border-l",
          grid ? "sm:hidden" : "sm:grid-cols-2 lg:grid-cols-4",
        )}
      >
        {days.map((day) => (
          <div
            key={day.day}
            className="border-navy/25 flex flex-col border-r border-b"
          >
            <h3 className="bg-navy px-4 py-2 text-sm font-bold text-white sm:px-2.5 sm:text-center">
              {day.day}
            </h3>
            {/* On phones a day reads as a timetable, the time beside what happens. */}
            <ol className="divide-navy/25 flex flex-1 flex-col divide-y">
              {day.slots.map((slot, index) => (
                <li
                  key={`${slot.time}-${String(index)}`}
                  className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-x-3 px-4 py-3 text-sm sm:flex sm:flex-col sm:items-center sm:justify-center sm:px-2.5 sm:text-center sm:text-xs sm:last:flex-1"
                >
                  <p className="text-ink font-semibold tabular-nums">
                    {slot.time}
                  </p>
                  <p className="text-ink-soft leading-snug whitespace-pre-line sm:mt-1">
                    {slot.title}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </>
  );
}

function SectionBody({ section }: { section: PageSection }) {
  switch (section.kind) {
    case "list":
      return (
        <>
          <CoconSectionParts section={section} />
          {section.items.length > 0 || section.contact ? (
            <ListBody section={section} />
          ) : null}
        </>
      );
    case "logos":
      return <LogosBody logos={section.logos} />;
    case "people":
      return <CoconTeamBody people={section.people} />;
    case "schedule":
      return <ScheduleBody days={section.days} />;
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
 * One section of a fixed page: the heading, its lead and whatever goes under
 * them hold the left column, and the content reads on the right. On phones
 * it is one column and the aside comes after the content, so a button follows
 * what it acts on.
 */
export function SectionRow({
  id,
  heading,
  intro,
  aside,
  children,
}: {
  id: string;
  heading: string;
  intro?: string;
  /** Under the heading and its lead: buttons, or a short text and buttons. */
  aside?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`section-${id}`}
      className="grid scroll-mt-[var(--header-height)] gap-8 py-12 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-12 md:py-16"
    >
      <div className="contents md:sticky md:top-[calc(var(--header-height)+2rem)] md:block md:max-w-md md:self-start">
        <SectionHeading
          id={`section-${id}`}
          title={heading}
          lead={intro}
          size="split"
        />
        {aside ? <div className="order-last md:mt-7">{aside}</div> : null}
      </div>
      <div className="flex flex-col gap-8">{children}</div>
    </section>
  );
}

/**
 * The body of a fixed page: each section's heading holds the left column
 * while its content reads on the right. A section without a heading (a legal
 * text) reads as one column. Rows a page builds itself go after the sections.
 */
export function PageSections({
  sections,
  actions,
  children,
}: {
  sections: PageSection[];
  /** Buttons or links under a section's heading, by section id. */
  actions?: Partial<Record<string, ReactNode>>;
  /** More rows, usually `SectionRow`s, after the sections. */
  children?: ReactNode;
}) {
  if (sections.length === 0 && !children) return null;
  return (
    <Container className="pb-section md:pt-section pt-4">
      <div className="divide-ink/12 border-ink/12 divide-y border-b md:border-y">
        {sections.map((section) =>
          section.heading ? (
            <SectionRow
              key={section.id}
              id={section.id}
              heading={section.heading}
              intro={section.intro}
              aside={
                actions?.[section.id] ? (
                  <Actions>{actions[section.id]}</Actions>
                ) : undefined
              }
            >
              <SectionBody section={section} />
            </SectionRow>
          ) : (
            <div
              key={section.id}
              className="mx-auto flex max-w-prose flex-col gap-8 py-10 md:py-16"
            >
              <SectionBody section={section} />
            </div>
          ),
        )}
        {children}
      </div>
    </Container>
  );
}
