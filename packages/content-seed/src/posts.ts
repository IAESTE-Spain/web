import type { PostSeed } from "./post-seed";
import { networkPosts } from "./posts-network";
import { programmePosts } from "./posts-programme";

export type { PostBlock, PostSeed } from "./post-seed";

/** Every blog post, oldest first. */
export const posts: PostSeed[] = [...programmePosts, ...networkPosts];
