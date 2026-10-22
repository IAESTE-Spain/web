import type { VariantProps } from "class-variance-authority";
import type * as React from "react";
import { cva } from "class-variance-authority";
import { Slot } from "radix-ui";

import { cn } from "@iaeste/ui/lib/utils";

/**
 * The one button. Three levels of emphasis; the colours follow the surface:
 * on paper the default is IAESTE blue, on a night band (`.on-night`) it is a
 * white chip with blue text, as on IAESTE's posts, and outline/ghost switch
 * to white. A trailing
 * icon (an arrow, usually) nudges right on hover by itself.
 */
const buttonVariants = cva(
  "group/button aria-invalid:ring-destructive/40 inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full font-bold whitespace-nowrap transition-[background-color,color,border-color,box-shadow,translate] duration-200 ease-(--ease-out-quart) outline-none select-none active:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:ring-2 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&>svg:last-child:not(:only-child)]:transition-transform [&>svg:last-child:not(:only-child)]:duration-300 [&>svg:last-child:not(:only-child)]:ease-(--ease-out-expo) hover:[&>svg:last-child:not(:only-child)]:translate-x-0.5",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground shadow-soft hover:bg-blue-deep on-night:bg-white on-night:text-blue-strong on-night:hover:bg-sky-tint",
        outline:
          "border-ink/25 text-ink hover:border-ink hover:bg-ink/5 on-night:border-white/45 on-night:text-white on-night:hover:border-white on-night:hover:bg-white/10 border bg-transparent",
        ghost:
          "text-ink hover:bg-ink/5 on-night:text-white on-night:hover:bg-white/10",
      },
      size: {
        default: "h-11 px-5 text-[0.9375rem] has-[>svg]:px-4",
        sm: "h-9 gap-1.5 px-4 text-sm has-[>svg]:px-3",
        lg: "h-13 px-7 text-base has-[>svg]:px-6",
        icon: "size-11",
        "icon-sm": "size-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  }) {
  const Comp = asChild ? Slot.Root : "button";

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
