/**
 * Development data: `pnpm --filter @iaeste/cms seed`. Safe to run more than
 * once; it only creates what is missing. Refuses to run in production.
 *
 * Creates the first administrator from `CMS_SEED_ADMIN_EMAIL` and
 * `CMS_SEED_ADMIN_PASSWORD`, starting headings for each page, the site
 * settings, the committees on public record and a few entries titled
 * «Ejemplo».
 */
import config from "@payload-config";
import { createLocalReq, getPayload } from "payload";

import { env } from "@iaeste/env/cms";

import { seedExamples } from "./collections";
import { seedCommittees } from "./committees";
import { seedGlobals } from "./globals";

if (env.NODE_ENV === "production") {
  throw new Error("The seed script only runs in development.");
}

const payload = await getPayload({ config });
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

await seedGlobals(payload, req);
await seedCommittees(payload, req);
await seedExamples(payload, req);

payload.logger.info("Seed: terminado");
process.exit(0);
