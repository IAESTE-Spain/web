import type { ComponentProps } from "react";
import Image from "next/image";

import coconLogo from "@/../public/images/Logo Cocon27.png";
import { SiteMark } from "../brand/logo";

/** The site's mark in the header and the menu: the event's logo on CoCon's. */
export function HeaderMark({
  cocon,
  ...mark
}: ComponentProps<typeof SiteMark> & { cocon: boolean }) {
  if (!cocon) return <SiteMark {...mark} />;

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
