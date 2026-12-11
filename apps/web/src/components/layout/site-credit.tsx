import { SITE_AUTHOR, SOURCE_CODE_URL } from "@/lib/site-author";

const LINK =
  "underline decoration-white/30 underline-offset-4 hover:text-white hover:decoration-white";

/**
 * «Web creada por Joel Taylor Pedrós», linked to the author's site, and a
 * link to the source. The credit is a condition of the licence: see
 * LICENSE-ADDITIONAL-TERMS.md.
 */
export function SiteCredit({
  label,
  sourceLabel,
}: {
  label: string;
  sourceLabel: string;
}) {
  return (
    <>
      <span>
        {label}{" "}
        <a href={SITE_AUTHOR.url} className={LINK}>
          {SITE_AUTHOR.name}
        </a>
      </span>
      <a href={SOURCE_CODE_URL} className={LINK}>
        {sourceLabel}
      </a>
    </>
  );
}
