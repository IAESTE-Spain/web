import { ArrowRightIcon } from "lucide-react";

import { Button } from "@iaeste/ui/components/button";

import type { CallToAction } from "@/lib/content";
import { SmartLink } from "@/components/content/smart-link";

/** The registration link, tracked by where on the site it was clicked. */
export function RegisterButton({
  cta,
  place,
}: {
  cta: CallToAction;
  place: string;
}) {
  return (
    <Button asChild size="lg">
      <SmartLink
        href={cta.href}
        data-track="cta-click"
        data-track-place={`cocon-${place}`}
      >
        {cta.label}
        <ArrowRightIcon />
      </SmartLink>
    </Button>
  );
}
