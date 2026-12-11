import type * as React from "react";

import { cn } from "@iaeste/ui/lib/utils";

/** Shared field chrome for inputs, textareas and select triggers. */
export const fieldClassName =
  "w-full min-w-0 rounded-md border border-input bg-card px-3.5 text-base text-foreground shadow-[inset_0_1px_2px_oklch(0.2_0.05_238/0.06)] transition-[border-color,box-shadow] duration-150 outline-none placeholder:text-ink-soft hover:border-ink/50 focus-visible:border-blue focus-visible:ring-3 focus-visible:ring-blue/25 focus-visible:outline-none disabled:cursor-not-allowed disabled:bg-paper-deep disabled:opacity-60 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20";

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        fieldClassName,
        "h-12 py-2 file:mr-3 file:border-0 file:bg-transparent file:text-sm file:font-semibold",
        className,
      )}
      {...props}
    />
  );
}

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(fieldClassName, "min-h-32 resize-y py-3", className)}
      {...props}
    />
  );
}

export { Input, Textarea };
