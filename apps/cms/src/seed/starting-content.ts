import type { Payload, PayloadRequest } from "payload";

import { seedBrand } from "./brand";
import { seedPosts } from "./collections";
import { seedCommitteePages } from "./committee-pages";
import { seedCommitteeSites } from "./committee-sites";
import { seedCommittees } from "./committees";
import { seedExperiences, seedFaq } from "./content";
import { seedGlobals } from "./globals";

/**
 * Writes the content in `@iaeste/content-seed` into a database that has
 * none: the committees, the page copy, the questions, the blog posts, the
 * experiences, the site settings, the brand guide and its files, the legal
 * texts, and Lleida's committee site. `pnpm content:create` compares a
 * database built this way with one built by the migrations alone.
 */
export async function seedStartingContent(
  payload: Payload,
  req: PayloadRequest,
) {
  await seedCommittees(payload, req);
  await seedGlobals(payload, req);
  await seedFaq(payload, req);
  await seedExperiences(payload, req);
  await seedPosts(payload, req);
  await seedCommitteePages(payload, req);
  await seedCommitteeSites(payload, req);
  await seedBrand(payload, req);
}
