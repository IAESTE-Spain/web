import type { ClassValue } from "clsx";
import { clsx } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// Without the theme's custom font sizes, tailwind-merge reads `text-lead` or
// `text-display-sm` as a colour and drops the real colour next to it.
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: [
        "2xs",
        "lead",
        "display-xs",
        "display-sm",
        "display-md",
        "display-lg",
      ],
    },
  },
});

/** Joins class names and resolves conflicting Tailwind utilities. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
