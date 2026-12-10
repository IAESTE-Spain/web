"use client";

import type { PointerEvent, ReactNode } from "react";
import { useRef, useState } from "react";
import { InfoIcon } from "lucide-react";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@iaeste/ui/components/popover";

/**
 * An info button whose text opens on mouse hover, and on click, tap or the
 * keyboard. A click while it is open from hovering keeps it open, rather
 * than closing it under the pointer.
 */
export function TrustPersonInfo({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const fromHover = useRef(false);
  const closing = useRef<number | undefined>(undefined);

  function enter(event: PointerEvent) {
    if (event.pointerType !== "mouse") return;
    window.clearTimeout(closing.current);
    if (!open) fromHover.current = true;
    setOpen(true);
  }
  function leave(event: PointerEvent) {
    if (event.pointerType !== "mouse" || !fromHover.current) return;
    // A short delay lets the pointer cross from the button to the text.
    closing.current = window.setTimeout(() => {
      setOpen(false);
    }, 150);
  }

  return (
    <Popover
      open={open}
      onOpenChange={(next) => {
        fromHover.current = false;
        setOpen(next);
      }}
    >
      <PopoverTrigger
        aria-label={label}
        onPointerEnter={enter}
        onPointerLeave={leave}
        onClick={(event) => {
          if (!fromHover.current) return;
          event.preventDefault();
          fromHover.current = false;
        }}
        className="grid size-8 shrink-0 place-items-center rounded-full text-white/75 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        <InfoIcon aria-hidden className="size-5" />
      </PopoverTrigger>
      <PopoverContent
        align="start"
        onPointerEnter={enter}
        onPointerLeave={leave}
        className="flex flex-col gap-3"
      >
        {children}
      </PopoverContent>
    </Popover>
  );
}
