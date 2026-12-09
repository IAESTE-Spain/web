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
