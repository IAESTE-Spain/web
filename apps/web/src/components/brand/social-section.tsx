import { ArrowRightIcon } from "lucide-react";

import { Button } from "@iaeste/ui/components/button";
import { cn } from "@iaeste/ui/lib/utils";

import type { BrandFile, BrandGuide } from "@/lib/content";
import { Link } from "@/i18n/navigation";
import { FileGrid } from "./files";
import { GuideSection, inlineLink, Note, SubHeading } from "./guide-parts";

/**
 * Instagram's two formats drawn to the same scale, 1080 px wide. The story
 * shades the 250 px at the top and 340 px at the bottom that Instagram covers.
 */
const formats = [
  { key: "feed", ratio: "4:5", aspect: "aspect-[4/5]", safe: null },
  {
    key: "story",
    ratio: "9:16",
    aspect: "aspect-[9/16]",
    safe: { top: `${(250 / 1920) * 100}%`, bottom: `${(340 / 1920) * 100}%` },
  },
] as const;

/** Text with each @handle linked to its Instagram profile. */
function withHandles(text: string) {
  return text.split(/(@[\w.]*\w)/).map((part, index) =>
    index % 2 === 1 ? (
      <a
        key={index}
        href={`https://www.instagram.com/${part.slice(1)}/`}
        target="_blank"
        rel="noopener noreferrer"
        className={inlineLink}
      >
        {part}
      </a>
    ) : (
      part
    ),
  );
}

/**
 * The post and story formats, who to tag, alt text, and the profile covers
 * with a link to the cover maker.
 */
export function SocialSection({
  copy,
  files,
  coversCta,
}: {
  copy: BrandGuide["social"];
  files: BrandFile[];
  /** The label of the link to the cover maker. */
  coversCta: string;
}) {
  return (
    <GuideSection id="social" title={copy.heading} lead={copy.lead}>
      <div className="grid gap-12 xl:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] xl:gap-16">
        <div className="grid grid-cols-2 gap-4 sm:max-w-xl sm:gap-8">
          {formats.map(({ key, ratio, aspect, safe }) => (
            <figure key={key} className="flex flex-col gap-4">
              <div
                aria-hidden
                className={cn(
                  "bg-sky-tint border-navy/15 relative grid w-full max-w-56 place-items-center overflow-clip rounded-lg border",
                  aspect,
                )}
              >
                {safe ? (
                  <>
                    <span
                      className="bg-navy/10 border-navy/25 absolute inset-x-0 top-0 border-b border-dashed"
                      style={{ height: safe.top }}
                    />
                    <span
                      className="bg-navy/10 border-navy/25 absolute inset-x-0 bottom-0 border-t border-dashed"
                      style={{ height: safe.bottom }}
                    />
                  </>
                ) : null}
                <span className="text-navy/70 tabular text-sm font-semibold">
                  {ratio}
                </span>
              </div>
              <figcaption>
                <Note title={copy[key].title} body={copy[key].body} />
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="grid content-start gap-8 md:grid-cols-2 xl:grid-cols-1">
          <Note
            title={copy.tagging.title}
            body={withHandles(copy.tagging.body)}
          />
          <Note title={copy.alt.title} body={copy.alt.body} />
        </div>
      </div>
      <div>
        <SubHeading title={copy.coversHeading} body={copy.coversBody} />
        <Button asChild variant="outline" className="mb-6">
          <Link href="/brand/covers">
            {coversCta}
            <ArrowRightIcon />
          </Link>
        </Button>
        {files.length > 0 ? <FileGrid files={files} /> : null}
      </div>
    </GuideSection>
  );
}
