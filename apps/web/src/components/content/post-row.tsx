import { getFormatter } from "next-intl/server";

import type { Locale } from "@iaeste/validators/locale";
import { Badge } from "@iaeste/ui/components/badge";
import { cn } from "@iaeste/ui/lib/utils";

import type { Post } from "@/lib/content";
import { Photo } from "../media/photo";
import { DocLink } from "./doc-link";

/**
 * A post in a list. `featured` gives the first one a large cover. `committee`
 * names the committee that wrote it, for lists that mix several; `away` is
 * its URL when it belongs to another site.
 */
export async function PostRow({
  post,
  locale,
  featured = false,
  committee,
  away,
  headingLevel: Heading = "h2",
}: {
  post: Post;
  locale: Locale;
  featured?: boolean;
  committee?: string;
  away?: string | null;
  headingLevel?: "h2" | "h3";
}) {
  const format = await getFormatter({ locale });
  return (
    <article
      className={cn(
        "group relative grid gap-6",
        featured
          ? "md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:items-end md:gap-12"
          : "sm:grid-cols-[12rem_minmax(0,1fr)] sm:gap-8",
      )}
    >
      <div
        className={cn(
          "relative overflow-hidden rounded-lg",
          featured ? "aspect-[16/10]" : "aspect-[4/3]",
        )}
      >
        <Photo
          image={post.cover}
          sizes={
            featured
              ? "(min-width: 768px) 55vw, 100vw"
              : "(min-width: 640px) 12rem, 100vw"
          }
          tone="paper"
          className="absolute inset-0 transition-transform duration-700 ease-(--ease-out-expo) group-hover:scale-[1.03]"
        />
      </div>
      <div>
        <div className="text-ink-soft flex flex-wrap items-center gap-3 text-sm">
          <time dateTime={post.publishedAt} className="tabular">
            {format.dateTime(new Date(post.publishedAt), { dateStyle: "long" })}
          </time>
          {committee ? <Badge>{committee}</Badge> : null}
          {post.tags.map((tag) => (
            <Badge key={tag} variant="outline">
              {tag}
            </Badge>
          ))}
        </div>
        <Heading
          className={cn(
            "mt-3 font-bold",
            featured ? "type-display text-display-sm" : "text-xl leading-snug",
          )}
        >
          <DocLink
            route="/blog/[slug]"
            slug={post.slug}
            away={away}
            className="text-navy group-hover:text-blue-strong after:absolute after:inset-0"
          >
            {post.title}
          </DocLink>
        </Heading>
        <p className="text-ink-soft mt-3 max-w-xl">{post.excerpt}</p>
      </div>
    </article>
  );
}
