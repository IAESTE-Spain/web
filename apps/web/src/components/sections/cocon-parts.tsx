import type { ListSection } from "@/lib/content";
import { CoconFee } from "./cocon-fee";
import { CoconJourneys } from "./cocon-journeys";
import { CoconPlaces } from "./cocon-places";

/** The structured parts some CoCon sections show above their cards. */
export function CoconSectionParts({ section }: { section: ListSection }) {
  return (
    <>
      {section.places ? <CoconPlaces places={section.places} /> : null}
      {section.journeys ? <CoconJourneys journeys={section.journeys} /> : null}
      {section.fee ? <CoconFee fee={section.fee} /> : null}
    </>
  );
}
