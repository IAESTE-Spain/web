import type { ComponentProps } from "react";

import { cn } from "@iaeste/ui/lib/utils";

/** The page column: full width on phones with the fluid gutter, 80rem at most. */
export function Container({ className, ...props }: ComponentProps<"div">) {
  return (
    <div className={cn("max-w-page px-gutter mx-auto", className)} {...props} />
  );
}
