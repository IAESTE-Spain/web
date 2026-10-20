"use client";

import { useEffect, useState } from "react";
import { CheckIcon, CopyIcon } from "lucide-react";

import { Button } from "@iaeste/ui/components/button";
import { cn } from "@iaeste/ui/lib/utils";

/** Copies a colour's hex value, then says so for two seconds. */
export function CopyHex({
  hex,
  label,
  copiedLabel,
  className,
}: {
  hex: string;
  /** The button's accessible name, e.g. "Copy #0B3D59". */
  label: string;
  copiedLabel: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => {
      setCopied(false);
    }, 2000);
    return () => {
      clearTimeout(timer);
    };
  }, [copied]);

  return (
    <>
      <Button
        type="button"
        variant="ghost"
        size="sm"
        aria-label={label}
        className={cn("-ml-3 font-mono", className)}
        onClick={() => {
          navigator.clipboard.writeText(hex).then(
            () => {
              setCopied(true);
            },
            // Clipboard access can be refused; the hex stays visible to copy by hand.
            () => undefined,
          );
        }}
      >
        {copied ? <CheckIcon aria-hidden /> : <CopyIcon aria-hidden />}
        {copied ? copiedLabel : hex}
      </Button>
      <span role="status" className="sr-only">
        {copied ? copiedLabel : ""}
      </span>
    </>
  );
}
