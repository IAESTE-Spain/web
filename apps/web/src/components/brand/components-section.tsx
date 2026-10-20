import type { ComponentsCopy } from "@iaeste/content-seed/brand-components";

import { componentDemos } from "./component-demos";
import { GuideSection, Note } from "./guide-parts";

/** The site's UI pieces, each rendered live next to its note. */
export function ComponentsSection({ copy }: { copy: ComponentsCopy }) {
  return (
    <GuideSection id="components" title={copy.heading} lead={copy.lead}>
      {copy.items.map((item) => {
        // An item saved with a key this build has no demo for is skipped.
        if (!Object.hasOwn(componentDemos, item.key)) return null;
        const Demo = componentDemos[item.key];
        return (
          <div
            key={item.key}
            className="grid gap-5 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-10"
          >
            <Note title={item.title} body={item.body} />
            <div className="min-w-0">
              <Demo />
            </div>
          </div>
        );
      })}
    </GuideSection>
  );
}
