import type { BrandFile, BrandGuide } from "@/lib/content";
import { FileGrid } from "./files";
import { GuideSection, Note } from "./guide-parts";

/** How content is written and laid out on the site itself. */
export function WebSection({ copy }: { copy: BrandGuide["web"] }) {
  return (
    <GuideSection id="web" title={copy.heading} lead={copy.lead}>
      <ul className="grid gap-8 md:grid-cols-2">
        {copy.rules.map((rule) => (
          <li key={rule.title}>
            <Note title={rule.title} body={rule.body} />
          </li>
        ))}
      </ul>
    </GuideSection>
  );
}

/** Any other files to download. The page leaves it out when there are none. */
export function DocumentsSection({
  copy,
  files,
}: {
  copy: BrandGuide["documents"];
  files: BrandFile[];
}) {
  return (
    <GuideSection id="documents" title={copy.heading} lead={copy.lead}>
      <FileGrid files={files} />
    </GuideSection>
  );
}
