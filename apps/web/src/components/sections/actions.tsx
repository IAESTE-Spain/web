import type { ComponentProps } from "react";

import { cn } from "@iaeste/ui/lib/utils";

/**
 * A row of buttons. On phones they stack and stretch to the full width, so
 * the primary action is always easy to hit; from `sm` they sit side by side.
 */
export function Actions({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "flex flex-col gap-3 *:w-full sm:flex-row sm:flex-wrap sm:items-center sm:*:w-auto",
        className,
      )}
      {...props}
    />
  );
}
