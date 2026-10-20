/**
 * Starting content: `pnpm --filter @iaeste/cms seed`. Safe to run more than
 * once; it only creates what is missing. Refuses to run with
 * `NODE_ENV=production`.
 *
 * Creates the first administrator from `CMS_SEED_ADMIN_EMAIL`, then the
 * content in `@iaeste/content-seed`: the local committees, the page copy, the
 * questions, the blog posts, the volunteer testimonials, the site settings,
 * the brand guide and its files,
 * and the old legal texts as a draft awaiting legal review. Lleida gets a committee site with a page of
 * its own for companies, its own posts, events and a company testimonial.
 *
 * Only when `CMS_DATABASE_URL` is on this machine: one entry titled
 * «Ejemplo» each for national events and the team, which have no real
 * content yet, and an editor account per committee site,
 * `lleida@example.com`. Every account signs in with a link sent to its email,
 * which the CMS logs when no email provider is set.
 */
import config from "@payload-config";
import { createLocalReq, getPayload } from "payload";

import { env } from "@iaeste/env/cms";

import { seedBrand } from "./brand";
import { seedExamples, seedPosts } from "./collections";
import { seedCommitteePages } from "./committee-pages";
import { seedCommitteeEditors, seedCommitteeSites } from "./committee-sites";
import { seedCommittees } from "./committees";
import { seedExperiences, seedFaq } from "./content";
import { seedGlobals } from "./globals";
import { isLocalDatabase } from "./local-database";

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

if (email) {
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
      data: { email, name: "Administración", role: "administrator" },
    });
    payload.logger.info(`Seed: administrador ${email} creado`);
  }
} else {
  payload.logger.warn(
    "Seed: sin CMS_SEED_ADMIN_EMAIL no se crea ningún usuario",
  );
}

await seedCommittees(payload, req);
await seedGlobals(payload, req);
await seedFaq(payload, req);
await seedExperiences(payload, req);
await seedPosts(payload, req);
await seedCommitteePages(payload, req);
await seedCommitteeSites(payload, req);
await seedBrand(payload, req);

if (isLocalDatabase(env.CMS_DATABASE_URL)) {
  await seedExamples(payload, req);
  await seedCommitteeEditors(payload, req);
} else {
  payload.logger.warn(
    "Seed: la base de datos no está en este equipo; no se crean las entradas «Ejemplo» ni las cuentas de editor de prueba",
  );
}

payload.logger.info("Seed: terminado");
process.exit(0);
