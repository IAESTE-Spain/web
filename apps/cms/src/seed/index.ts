/**
 * Development data: `pnpm --filter @iaeste/cms seed`. Safe to run more than
 * once; it only creates what is missing. Refuses to run in production.
 *
 * Creates the first administrator from `CMS_SEED_ADMIN_EMAIL` and
 * `CMS_SEED_ADMIN_PASSWORD`, then the site's content: the local committees
 * (`data/committees.md`), the page copy, the questions, the blog posts, the
 * volunteer testimonials, the site settings, and the old legal texts as a
 * draft awaiting legal review. National events and the team have no real
 * content yet and get one entry titled «Ejemplo» each. Lleida gets a
 * committee site with a page of its own for companies, its own posts, events
 * and a company testimonial, and an editor account, `lleida@example.com`,
 * with the same password.
 */
import config from "@payload-config";
import { createLocalReq, getPayload } from "payload";

import { env } from "@iaeste/env/cms";

import { seedExamples } from "./collections";
import { seedCommitteePages } from "./committee-pages";
import { seedCommitteeEditors, seedCommitteeSites } from "./committee-sites";
import { seedCommittees } from "./committees";
import { seedExperiences, seedFaq } from "./content";
import { seedGlobals } from "./globals";

if (env.NODE_ENV === "production") {
  throw new Error("The seed script only runs in development.");
}

const payload = await getPayload({ config });
// Every call below names its locale: operations that share a `req` also
// share its locale, so a call without one would inherit the last locale used.
const req = await createLocalReq(
  { context: { skipRevalidation: true } },
  payload,
);

const email = env.CMS_SEED_ADMIN_EMAIL;
const password = env.CMS_SEED_ADMIN_PASSWORD;

if (email && password) {
  const existing = await payload.find({
    collection: "users",
    where: { email: { equals: email } },
    limit: 1,
    req,
  });
  if (existing.totalDocs === 0) {
    await payload.create({
      collection: "users",
      req,
      data: { email, password, name: "Administración", role: "administrator" },
    });
    payload.logger.info(`Seed: administrador ${email} creado`);
  }
} else {
  payload.logger.warn(
    "Seed: sin CMS_SEED_ADMIN_EMAIL y CMS_SEED_ADMIN_PASSWORD no se crea ningún usuario",
  );
}

await seedCommittees(payload, req);
await seedGlobals(payload, req);
await seedFaq(payload, req);
await seedExperiences(payload, req);
await seedExamples(payload, req);
await seedCommitteePages(payload, req);
await seedCommitteeSites(payload, req);
if (password) await seedCommitteeEditors(payload, req, password);

payload.logger.info("Seed: terminado");
process.exit(0);
