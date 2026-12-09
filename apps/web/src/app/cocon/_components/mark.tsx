import Image from "next/image";

import coconLogo from "@/../public/images/Logo Cocon27.png";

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
