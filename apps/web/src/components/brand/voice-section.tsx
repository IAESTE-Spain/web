import { ArrowUpRightIcon, CheckIcon, XIcon } from "lucide-react";
import { useTranslations } from "next-intl";

import { Badge } from "@iaeste/ui/components/badge";
import { Button } from "@iaeste/ui/components/button";
import { Card } from "@iaeste/ui/components/card";

import type { BrandFile, BrandGuide } from "@/lib/content";
import { brandLinks } from "@/lib/brand/guide";
import { FileGrid } from "./files";
import { GuideSection, RuleList, SubHeading } from "./guide-parts";

/** How we write, with one post before and after. */
export function VoiceSection({ copy }: { copy: BrandGuide["voice"] }) {
  const t = useTranslations("Brand.voice");
  return (
    <GuideSection id="voice" title={copy.heading} lead={copy.lead}>
      <RuleList items={copy.rules.map((row) => row.text)} />
      <div>
        <SubHeading title={t("exampleTitle")} />
        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <Badge variant="outline">
              <XIcon aria-hidden />
              {t("beforeLabel")}
            </Badge>
            <p className="text-ink-soft text-lg">{copy.before}</p>
          </Card>
          <Card tone="night">
            <Badge>
              <CheckIcon aria-hidden />
              {t("afterLabel")}
            </Badge>
            <p className="text-lg text-white">{copy.after}</p>
          </Card>
        </div>
      </div>
    </GuideSection>
  );
}

/** What makes a good photo for us, and where to find one. */
export function PhotosSection({
  copy,
  files,
}: {
  copy: BrandGuide["photos"];
  files: BrandFile[];
}) {
  const t = useTranslations("Brand.photos");
  return (
    <GuideSection
      id="photos"
      title={copy.heading}
      lead={copy.lead}
      action={
        <Button asChild variant="outline">
          <a href={brandLinks.pexels} target="_blank" rel="noopener noreferrer">
            {t("pexels")}
            <ArrowUpRightIcon />
          </a>
        </Button>
      }
    >
      <RuleList items={copy.rules.map((row) => row.text)} />
      {files.length > 0 ? (
        <div>
          <SubHeading title={copy.filesHeading} body={copy.filesBody} />
          <FileGrid files={files} fit="cover" />
        </div>
      ) : null}
    </GuideSection>
  );
}
