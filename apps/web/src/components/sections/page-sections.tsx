import Image from "next/image";
import { ArrowRightIcon } from "lucide-react";

import { Button } from "@iaeste/ui/components/button";
import { cn } from "@iaeste/ui/lib/utils";

import type {
  CallToAction,
  LinkedLogo,
  ListSection,
  PageSection,
  ScheduleDay,
} from "@/lib/content";
import { RichText } from "../content/rich-text";
import { SmartLink } from "../content/smart-link";
import { Photo } from "../media/photo";
import { Actions } from "./actions";
import { CoconTeamBody } from "./cocon-team";
import { Container } from "./container";
import { buildScheduleGrid } from "./schedule-grid";
import { SectionHeading } from "./section";

const LINK_RE = /\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g;

function inlineWithLinks(text: string) {
  const parts: (string | { label: string; href: string })[] = [];
  let last = 0;
  for (const match of text.matchAll(LINK_RE)) {
    const index = match.index;
    if (index > last) parts.push(text.slice(last, index));
    if (match[1] && match[2]) {
      parts.push({ label: match[1], href: match[2] });
    }
    last = index + match[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts.map((part, i) =>
    typeof part === "string" ? (
      part
    ) : (
      <a
        key={i}
        href={part.href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-strong hover:text-navy font-medium underline underline-offset-2"
      >
        {part.label}
      </a>
    ),
  );
}

function CardDescriptionText({ text }: { text: string }) {
  const lines = text.split("\n");
  if (!lines.some((line) => line.startsWith("- "))) {
    return (
      <p className="text-ink-soft mt-2 whitespace-pre-line">
        {inlineWithLinks(text)}
      </p>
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
            {inlineWithLinks(block.lines.join("\n"))}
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
                  {inlineWithLinks(bullet)}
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
  section: Pick<ListSection, "style" | "items" | "contact"> & { id?: string };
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
    <>
      <ul
        className={cn(
          "grid gap-x-8 gap-y-8",
          section.items.length > 1 && "sm:grid-cols-2",
        )}
      >
        {section.items.map((item, index) => (
        <li
          key={item.title}
          className={cn(
            "border-blue border-t-2 pt-4",
            section.id === "arrival" && index === 0 && "sm:col-span-2",
            section.id === "policies" && "sm:col-span-2",
          )}
        >
          <h3 className="text-ink text-lg font-bold">{item.title}</h3>
          {section.contact && index === 0 ? (
            <div className="mt-4 grid items-start gap-8 sm:grid-cols-2">
              <div>
                {section.contact.photo ? (
                  <Photo
                    image={section.contact.photo}
                    sizes="(min-width: 640px) 40vw, 90vw"
                    className="aspect-[4/5] max-w-sm overflow-hidden rounded-lg"
                  />
                ) : null}
              </div>
              <div>
                <h4 className="text-ink text-lg font-bold">
                  {section.contact.name}
                  {section.contact.role ? ` · ${section.contact.role}` : ""}
                </h4>
                <div className="text-ink-soft mt-2 mb-4 space-y-1">
                  {section.contact.email ? <p>{section.contact.email}</p> : null}
                  {section.contact.phone ? <p>{section.contact.phone}</p> : null}
                </div>
                {item.description ? (
                  <CardDescriptionText text={item.description} />
                ) : null}
              </div>
            </div>
          ) : item.description ? (
            <CardDescriptionText text={item.description} />
          ) : null}
        </li>
        ))}
      </ul>
    </>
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
            <h3 className="bg-navy px-2.5 py-2 text-center text-sm font-bold text-white">
              {day.day}
            </h3>
            <ol className="divide-navy/25 flex flex-1 flex-col divide-y">
              {day.slots.map((slot, index) => (
                <li
                  key={`${slot.time}-${String(index)}`}
                  className="flex flex-col items-center justify-center px-2.5 py-3 text-center last:flex-1"
                >
                  <p className="text-ink text-xs font-semibold tabular-nums">
                    {slot.time}
                  </p>
                  <p className="text-ink-soft mt-1 text-xs leading-snug whitespace-pre-line">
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
      return <ListBody section={section} />;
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
 * The body of a fixed page: each section's heading holds the left column
 * while its content reads on the right. A section without a heading (a legal
 * text) reads as one column.
 */
export function PageSections({
  sections,
  programmeCta,
}: {
  sections: PageSection[];
  programmeCta?: CallToAction;
}) {
  if (sections.length === 0) return null;
  return (
    <Container className="py-section">
      <div className="divide-ink/12 border-ink/12 divide-y border-y">
        {sections.map((section) =>
          section.heading ? (
            <section
              key={section.id}
              id={section.id}
              aria-labelledby={`section-${section.id}`}
              className="grid scroll-mt-[var(--header-height)] gap-6 py-10 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-12 md:py-16"
            >
              <SectionHeading
                id={`section-${section.id}`}
                title={section.heading}
                lead={section.intro}
                size="sm"
                className="md:sticky md:top-[calc(var(--header-height)+2rem)] md:max-w-md md:self-start"
              >
                {section.id === "programme" && programmeCta ? (
                  <Actions>
                    <Button asChild size="lg">
                      <SmartLink
                        href={programmeCta.href}
                        data-track="cta-click"
                        data-track-place="cocon-programme"
                      >
                        {programmeCta.label}
                        <ArrowRightIcon />
                      </SmartLink>
                    </Button>
                  </Actions>
                ) : null}
              </SectionHeading>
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
