"use client";

import type { ComponentProps } from "react";
import Image from "next/image";

import coconLogo from "@/../public/images/Logo Cocon27.png";
import { usePathname } from "@/i18n/pathname";
import { SiteMark } from "../brand/logo";

/** The CoCon event's logo. */
export function CoconMark() {
  return (
    <span className="block w-[8.125rem] sm:w-[9.125rem] xl:w-52 2xl:w-[17.5rem]">
      <Image
        src={coconLogo}
        alt="IAESTE Connect Conference 2027 · València, Spain"
        priority
        className="h-auto w-full object-contain object-left"
      />
    </span>
  );
}

/**
 * The site's mark, or CoCon's on its own site (`cocon`) and on its page of
 * the national one, client navigation included.
 */
export function HeaderMark({
  cocon,
  ...mark
}: ComponentProps<typeof SiteMark> & { cocon?: boolean }) {
  const pathname = usePathname();
  if (cocon || (pathname === "/cocon" && !mark.logo)) return <CoconMark />;
  return <SiteMark {...mark} />;
}
