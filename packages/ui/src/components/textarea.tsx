import type * as React from "react";

import { fieldClassName } from "@iaeste/ui/components/input";
import { cn } from "@iaeste/ui/lib/utils";

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        fieldClassName,
        "field-sizing-content min-h-28 py-3 leading-relaxed",
        className,
      )}
      {...props}
    />
  );
}

export { Textarea };
