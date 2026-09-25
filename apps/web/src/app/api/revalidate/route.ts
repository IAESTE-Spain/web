import { revalidateTag } from "next/cache";
import { z } from "zod";

import { env } from "@iaeste/env/web";

import { revalidationProfile } from "@/lib/revalidation";
import { bearerToken, secretMatches } from "@/lib/secret";

const bodySchema = z.object({
  tags: z.array(z.string().min(1).max(256)).min(1).max(100),
  source: z
    .object({
      operation: z.string().optional(),
    })
    .optional(),
});

/**
 * On-demand revalidation for the CMS.
 *
 *     POST /api/revalidate
 *     Authorization: Bearer <WEB_REVALIDATE_SECRET>
 *     Content-Type: application/json
 *
 *     { "tags": ["posts", "posts:42", "posts:es:hola-mundo"], "source": { … } }
 *
 * Tags are marked stale with the `max` profile, so the next visitor gets the
 * cached page while it regenerates, except for unpublish and delete, which
 * expire immediately. Tag names are defined in `@/lib/content/tags`.
 */
export async function POST(request: Request) {
  const token = bearerToken(request.headers.get("authorization"));
  if (!secretMatches(token, env.WEB_REVALIDATE_SECRET)) {
    return Response.json({ error: "unauthorized" }, { status: 401 });
  }

  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return Response.json({ error: "invalid_json" }, { status: 400 });
  }

  const parsed = bodySchema.safeParse(json);
  if (!parsed.success) {
    return Response.json(
      { error: "invalid_body", issues: z.treeifyError(parsed.error) },
      { status: 400 },
    );
  }

  const tags = [...new Set(parsed.data.tags)];
  const profile = revalidationProfile(parsed.data.source?.operation);
  for (const tag of tags) revalidateTag(tag, profile);

  return Response.json({ revalidated: tags, now: Date.now() });
}
