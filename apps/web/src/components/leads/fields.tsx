import type { ComponentProps, ReactNode } from "react";
import { ChevronDownIcon } from "lucide-react";
import { useTranslations } from "next-intl";

import { fieldClassName } from "@iaeste/ui/components/input";
import { cn } from "@iaeste/ui/lib/utils";

/** Ids of the hint and error that describe a control, space-separated. */
export function describedBy(
  id: string,
  { hint, error }: { hint?: boolean; error?: string },
): string | undefined {
  const ids = [hint ? `${id}-hint` : null, error ? `${id}-error` : null]
    .filter(Boolean)
    .join(" ");
  return ids || undefined;
}

export function FieldError({ id, error }: { id: string; error?: string }) {
  if (!error) return null;
  return (
    <p
      id={`${id}-error`}
      className="text-destructive flex items-start gap-1.5 text-sm font-medium"
    >
      <svg
        aria-hidden
        viewBox="0 0 16 16"
        className="mt-0.5 size-4 shrink-0 fill-current"
      >
        <path d="M8 1a7 7 0 1 0 0 14A7 7 0 0 0 8 1Zm-.75 3.5h1.5v5h-1.5v-5Zm0 6.25h1.5v1.5h-1.5v-1.5Z" />
      </svg>
      {error}
    </p>
  );
}

/** A label, the control, an optional hint and the error, stacked. */
export function Field({
  id,
  label,
  hint,
  error,
  className,
  children,
}: {
  id: string;
  label: ReactNode;
  hint?: ReactNode;
  error?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label htmlFor={id} className="text-ink text-sm font-semibold">
        {label}
      </label>
      {children}
      {hint ? (
        <p id={`${id}-hint`} className="text-ink-soft text-sm">
          {hint}
        </p>
      ) : null}
      <FieldError id={id} error={error} />
    </div>
  );
}

/** A field's label, saying it may be left empty. */
export function OptionalLabel({ children }: { children: ReactNode }) {
  const t = useTranslations("LeadForm");
  return (
    <>
      {children}{" "}
      <span className="text-ink-soft font-normal">({t("optional")})</span>
    </>
  );
}

/** A native select: works without JavaScript and uses the phone's picker. */
export function NativeSelect({
  className,
  children,
  ...props
}: ComponentProps<"select">) {
  return (
    <div className="relative">
      <select
        className={cn(
          fieldClassName,
          "invalid:text-ink-soft h-12 cursor-pointer appearance-none py-2 pr-10",
          className,
        )}
        {...props}
      >
        {children}
      </select>
      <ChevronDownIcon
        aria-hidden
        className="text-ink-soft pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2"
      />
    </div>
  );
}
