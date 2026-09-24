import { getFormatter } from "next-intl/server";

import type { Locale } from "@iaeste/validators/locale";
import { Badge } from "@iaeste/ui/components/badge";
import { cn } from "@iaeste/ui/lib/utils";

import type { Post } from "@/lib/content";
import { Link } from "@/i18n/navigation";
import { Photo } from "../media/photo";

/** A post in a list. `featured` gives the first one a large cover. */
export async function PostRow({
  post,
  locale,
  featured = false,
}: {
  post: Post;
  locale: Locale;
  featured?: boolean;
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
          sizes={featured ? "(min-width: 768px) 55vw, 100vw" : "12rem"}
          tone="paper"
          className="absolute inset-0 transition-transform duration-700 ease-(--ease-out-expo) group-hover:scale-[1.03]"
        />
      </div>
      <div>
        <div className="text-ink-soft flex flex-wrap items-center gap-3 text-sm">
          <time dateTime={post.publishedAt} className="tabular">
            {format.dateTime(new Date(post.publishedAt), { dateStyle: "long" })}
          </time>
          {post.tags.map((tag) => (
            <Badge key={tag} variant="outline">
              {tag}
            </Badge>
          ))}
        </div>
        <h2
          className={cn(
            "text-ink mt-3 font-bold",
            featured ? "type-display text-display-sm" : "text-xl leading-snug",
          )}
        >
          <Link
            href={{ pathname: "/blog/[slug]", params: { slug: post.slug } }}
            className="group-hover:text-blue-strong after:absolute after:inset-0"
          >
            {post.title}
          </Link>
        </h2>
        <p className="text-ink-soft mt-3 max-w-xl">{post.excerpt}</p>
      </div>
    </article>
  );
}
