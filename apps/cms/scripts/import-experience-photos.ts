/**
 * Gives each experience its person's photo from the photo archive kept
 * outside the repository: a folder with `manifest.json` and `photos/`.
 *
 *   pnpm --filter @iaeste/cms experiences:import-photos <archive-dir> [--write]
 *
 * Without --write it only reports what it would do. With it, each photo is
 * uploaded as media with its alt text in every language and set as the
 * experience's main photo, keeping the experience's draft or published state.
 * Experiences that already show their photo are skipped, so it can be rerun.
 * Targets CMS_URL as the user that owns CMS_API_KEY (docs/cms-agent.md).
 */
import { readFile } from "node:fs/promises";
import path from "node:path";
import { parseArgs } from "node:util";

import { env } from "@iaeste/env/agent";

import type { PhotoEntry, StoredExperience } from "./lib/experience-photos";
import { createCmsClient } from "./lib/cms-client";
import { planPhotoImport } from "./lib/experience-photos";

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: { write: { type: "boolean", default: false } },
});
const [archive] = positionals;
if (!archive) {
  throw new Error("Usage: experiences:import-photos <archive-dir> [--write]");
}
const dir = path.resolve(archive);

const entries = JSON.parse(
  await readFile(path.join(dir, "manifest.json"), "utf8"),
) as PhotoEntry[];

const cms = createCmsClient(env.CMS_URL, env.CMS_API_KEY);
const user = await cms.whoAmI();
console.log(`${env.CMS_URL} as ${user.email} (${user.role})`);

const { docs } = await cms.request<{ docs: StoredExperience[] }>(
  "GET",
  "/api/experiences?limit=1000&depth=1&locale=es&draft=true&select[slug]=true&select[photo]=true&select[_status]=true",
);
const { upload, done, missing } = planPhotoImport(entries, docs);
for (const entry of missing) {
  console.log(`no experience «${entry.slug}» for ${entry.filename}`);
}
console.log(
  `${done.length} already have their photo, ${upload.length} to upload, ${missing.length} without an experience`,
);

if (!values.write) {
  for (const { entry } of upload) {
    console.log(`would upload ${entry.filename} for «${entry.slug}»`);
  }
  console.log("Dry run. Pass --write to upload.");
} else {
  for (const { entry, experience } of upload) {
    const media = await cms.uploadMedia({
      file: path.join(dir, "photos", entry.filename),
      alt: entry.alt,
      credit: entry.credit,
    });
    const status = experience._status ?? "published";
    await cms.request(
      "PATCH",
      `/api/experiences/${experience.id}?locale=es&depth=0${status === "draft" ? "&draft=true" : ""}`,
      { photo: media.id, _status: status },
    );
    console.log(`«${entry.slug}» shows ${media.filename} (media ${media.id})`);
  }
}
