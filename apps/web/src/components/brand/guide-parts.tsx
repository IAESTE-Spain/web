import type { ReactNode } from "react";
import { CheckIcon, XIcon } from "lucide-react";

import { cn } from "@iaeste/ui/lib/utils";

import { SectionHeading } from "../sections/section";

/** The sections of the brand page, in order: anchors and nav entries. */
export const guideSections = [
  "tools",
  "logo",
  "colour",
  "type",
  "components",
  "voice",
  "web",
  "photos",
  "social",
  "documents",
] as const;
export type GuideSection = (typeof guideSections)[number];

/** One section of the brand page: its heading, then its content. */
export function GuideSection({
  id,
  title,
  lead,
  action,
  children,
}: {
  id: GuideSection;
  title: string;
  lead?: string;
  /** A button under the lead. */
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="border-line border-t pt-12 first:border-t-0 first:pt-0 lg:pt-16"
    >
      <SectionHeading id={`${id}-title`} title={title} lead={lead} size="sm">
        {action}
      </SectionHeading>
      <div className="mt-10 flex flex-col gap-12 lg:mt-12">{children}</div>
    </section>
  );
}

/** A heading inside a section, with an optional line under it. */
export function SubHeading({
  title,
  body,
  className,
}: {
  title: string;
  body?: string;
  className?: string;
}) {
  return (
    <div className={cn("mb-5 max-w-2xl", className)}>
      <h3 className="text-navy text-lg font-semibold">{title}</h3>
      {body ? <p className="text-ink-soft mt-2">{body}</p> : null}
    </div>
  );
}

/** A short titled note: a rule of the logo, a type or a social media tip. */
export function Note({ title, body }: { title: string; body: ReactNode }) {
  return (
    <div>
      <h3 className="text-navy font-semibold">{title}</h3>
      <p className="text-ink-soft mt-1.5">{body}</p>
    </div>
  );
}

/** A list of rules, each marked with a check, or with a cross for don'ts. */
export function RuleList({
  items,
  kind = "do",
}: {
  items: string[];
  kind?: "do" | "dont";
}) {
  const Icon = kind === "do" ? CheckIcon : XIcon;
  return (
    <ul className="grid max-w-3xl gap-4">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span
            className={cn(
              "mt-0.5 grid size-6 shrink-0 place-items-center rounded-full",
              kind === "do"
                ? "bg-sky-tint text-navy"
                : "bg-paper-deep text-ink-soft",
            )}
          >
            <Icon aria-hidden className="size-3.5" />
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/** The style of a link inside running text. */
export const inlineLink =
  "text-blue-strong decoration-blue-strong/40 hover:decoration-blue-strong font-semibold underline decoration-2 underline-offset-[0.2em] transition-colors";
