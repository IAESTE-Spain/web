"use client";

import type { ComponentProps } from "react";
import Image from "next/image";

import coconLogo from "@/../public/images/Logo Cocon27.png";
import { usePathname } from "@/i18n/pathname";
import { SiteMark } from "../brand/logo";

/** Keep the event identity local to CoCon, including client navigation. */
export function HeaderMark(props: ComponentProps<typeof SiteMark>) {
  const pathname = usePathname();
  if (pathname !== "/cocon" || props.logo) return <SiteMark {...props} />;

  return (
    <span className="relative block h-10 w-[8.125rem] sm:w-[9.125rem]">
      <Image
        src={coconLogo}
        alt="IAESTE Connect Conference 2027 · València, Spain"
        priority
        className="absolute top-1/2 left-0 h-auto w-full max-w-none -translate-y-1/2 object-contain object-left xl:w-52 2xl:w-[17.5rem]"
      />
    </span>
  );
}
