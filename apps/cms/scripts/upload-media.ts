/**
 * Uploads one image to the CMS's media and prints the new document's id, to
 * set on a page or post through the admin or an agent's MCP tools.
 *
 *   pnpm --filter @iaeste/cms media:upload <file> --alt-es "…" \
 *     [--alt-en "…"] [--alt-ca "…"] [--caption-es "…"] [--credit "…"]
 *
 * pnpm runs it from apps/cms, so give the file as an absolute path. Targets
 * CMS_URL as the user that owns CMS_API_KEY (docs/cms-agent.md).
 */
import path from "node:path";
import { parseArgs } from "node:util";

import { env } from "@iaeste/env/agent";

import { createCmsClient } from "./lib/cms-client";

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    "alt-es": { type: "string" },
    "alt-en": { type: "string" },
    "alt-ca": { type: "string" },
    "caption-es": { type: "string" },
    "caption-en": { type: "string" },
    "caption-ca": { type: "string" },
    credit: { type: "string" },
  },
});

const [file] = positionals;
const altEs = values["alt-es"];
if (!file || !altEs) {
  throw new Error('Usage: media:upload <file> --alt-es "…" [options]');
}
const captionEs = values["caption-es"];

const cms = createCmsClient(env.CMS_URL, env.CMS_API_KEY);
const user = await cms.whoAmI();
const doc = await cms.uploadMedia({
  file: path.resolve(file),
  alt: { es: altEs, en: values["alt-en"], ca: values["alt-ca"] },
  caption: captionEs
    ? { es: captionEs, en: values["caption-en"], ca: values["caption-ca"] }
    : undefined,
  credit: values.credit,
});
console.log(
  JSON.stringify({ id: doc.id, filename: doc.filename, by: user.email }),
);
