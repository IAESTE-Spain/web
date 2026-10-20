import type { ReactNode } from "react";

import { cn } from "@iaeste/ui/lib/utils";

interface Option<T extends string> {
  value: T;
  label: ReactNode;
  /** A second line under the label (cards only). */
  description?: ReactNode;
}

interface ChoicesProps<T extends string> {
  legend: ReactNode;
  name: string;
  value: T;
  options: Option<T>[];
  onChange: (value: T) => void;
  /** Cards for a few options with descriptions, a pill for two or three short ones. */
  variant: "cards" | "segmented";
}

/** Radio buttons styled as cards (like the lead form's) or a segmented pill. */
export function Choices<T extends string>({
  legend,
  name,
  value,
  options,
  onChange,
  variant,
}: ChoicesProps<T>) {
  const cards = variant === "cards";
  return (
    <fieldset className="flex flex-col gap-2">
      <legend className="text-ink mb-2 text-sm font-semibold">{legend}</legend>
      <div
        className={cn(
          cards
            ? "grid gap-2.5 sm:grid-cols-2"
            : "bg-paper-deep ring-line inline-flex w-full gap-1 rounded-full p-1 ring-1 sm:w-auto sm:self-start",
        )}
      >
        {options.map((option) => (
          <label
            key={option.value}
            className={cn(
              "has-focus-visible:ring-blue/25 cursor-pointer transition-colors has-focus-visible:ring-3",
              cards
                ? "border-input bg-card hover:border-ink/50 has-checked:border-navy has-checked:bg-sky-tint flex flex-col gap-1 rounded-md border p-3.5 text-sm leading-snug"
                : "text-ink-soft hover:text-ink has-checked:bg-card has-checked:text-ink has-checked:shadow-soft flex h-10 flex-1 items-center justify-center gap-2 rounded-full px-4 text-sm font-semibold whitespace-nowrap sm:flex-none",
            )}
          >
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={value === option.value}
              onChange={() => {
                onChange(option.value);
              }}
              className="sr-only"
            />
            {cards ? (
              <span className="text-ink font-semibold">{option.label}</span>
            ) : (
              option.label
            )}
            {cards && option.description ? (
              <span className="text-ink-soft">{option.description}</span>
            ) : null}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
