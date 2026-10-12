import { SITE_AUTHOR } from "@/lib/site-author";

/** «Web creada por Joel Taylor Pedrós», linked to the author's site. */
export function SiteCredit({ label }: { label: string }) {
  return (
    <span>
      {label}{" "}
      <a
        href={SITE_AUTHOR.url}
        className="underline decoration-white/30 underline-offset-4 hover:text-white hover:decoration-white"
      >
        {SITE_AUTHOR.name}
      </a>
    </span>
  );
}
