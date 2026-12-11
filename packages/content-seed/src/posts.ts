import type { PostSeed } from "./post-seed";
import { comparisonPosts } from "./posts-comparison";
import { networkPosts } from "./posts-network";
import { programmePosts } from "./posts-programme";

export type { PostSeed } from "./post-seed";
export { postBody } from "./post-seed";

/** Every blog post, oldest first. */
export const posts: PostSeed[] = [
  ...programmePosts,
  ...networkPosts,
  ...comparisonPosts,
];
