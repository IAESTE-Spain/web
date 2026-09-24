import type { VariantProps } from "class-variance-authority";
import type * as React from "react";
import { cva } from "class-variance-authority";
import { Slot } from "radix-ui";

import { cn } from "@iaeste/ui/lib/utils";

const buttonVariants = cva(
  "group/button aria-invalid:ring-destructive/40 inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition-[background-color,color,box-shadow,translate] duration-200 ease-(--ease-out-quart) outline-none select-none active:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:ring-2 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground shadow-soft hover:bg-blue-deep",
        /** High-emphasis action on a night band: IAESTE light blue, navy text. */
        sky: "bg-sky text-navy shadow-soft hover:bg-white",
        /** Secondary action on a night band. */
        "outline-light":
          "border border-white/45 text-white hover:border-white hover:bg-white/10",
        destructive:
          "bg-destructive hover:bg-destructive/90 focus-visible:outline-destructive text-white",
        outline:
          "border-ink/25 text-ink hover:border-ink hover:bg-ink/5 border bg-transparent",
        secondary: "bg-paper-deep text-ink hover:bg-line",
        ghost: "text-ink hover:bg-ink/5",
        link: "text-blue-strong rounded-sm px-0 underline decoration-1 underline-offset-4 hover:decoration-2",
      },
      size: {
        default: "h-11 px-5 text-[0.9375rem] has-[>svg]:px-4",
        xs: "h-7 gap-1 px-3 text-xs has-[>svg]:px-2.5 [&_svg:not([class*='size-'])]:size-3",
        sm: "h-9 gap-1.5 px-4 text-sm has-[>svg]:px-3",
        lg: "h-13 px-7 text-base has-[>svg]:px-6",
        icon: "size-11",
        "icon-xs": "size-7 [&_svg:not([class*='size-'])]:size-3",
        "icon-sm": "size-9",
        "icon-lg": "size-13",
      },
    },
    compoundVariants: [{ variant: "link", className: "h-auto" }],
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
