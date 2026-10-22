import type {
  CollectionSlug,
  GlobalSlug,
  PayloadRequest,
  Plugin,
} from "payload";
import { mcpPlugin } from "@payloadcms/plugin-mcp";
import { UnauthorizedError } from "payload";

import type { MCPAccessSettings } from "@payloadcms/plugin-mcp";

const content = { find: true, create: true, update: true } as const;
const editable = { find: true, update: true } as const;
const readOnly = { find: true } as const;

// Deleting stays in the admin, where it goes to the trash. Media is created
// by uploading a file, which MCP cannot carry (`scripts/upload-media.ts`).
const collections = {
  posts: content,
  experiences: content,
  events: content,
  faq: content,
  team: content,
  tags: content,
  "committee-pages": content,
  "committee-sites": editable,
  media: editable,
  committees: readOnly,
  "brand-files": readOnly,
} satisfies Partial<Record<CollectionSlug, object>>;

const globals = [
  "home",
  "about",
  "students",
  "companies",
  "universities",
  "join",
  "contact",
  "legal",
  "site-settings",
  "brand",
] satisfies GlobalSlug[];

/** The plugin reads each slug's permissions under its camel-cased name. */
const camel = (slug: string) =>
  slug.replace(/-(\w)/g, (_, letter: string) => letter.toUpperCase());

const permissions: Record<string, Record<string, boolean>> = {
  ...Object.fromEntries(
    Object.entries(collections).map(([slug, ops]) => [camel(slug), ops]),
  ),
  ...Object.fromEntries(globals.map((slug) => [camel(slug), editable])),
};

/**
 * Lets an MCP client act as the user whose API key it sends
 * (`Authorization: users API-Key <key>`), with that user's access. The same
 * key works on the REST API, so one key serves an agent's tools and scripts.
 * Session cookies are refused so that a page open in the admin cannot drive
 * the endpoint.
 */
export function mcpAccess(req: PayloadRequest): MCPAccessSettings {
  const user = req.user;
  if (
    user?.collection !== "users" ||
    !("_strategy" in user && user._strategy === "api-key")
  ) {
    throw new UnauthorizedError();
  }
  return { ...permissions, user };
}

const instructions = `The IAESTE Spain website CMS. You act as the CMS user that owns your API key, with that user's permissions.
Content is in Spanish (es), English (en) and Catalan (ca). Spanish is the source and the other two fall back to it field by field. Read and write one language at a time with the locale argument, and write the Spanish text first.
Pages and posts keep versions. Pass draft: true to save a change for an editor to review in the admin; without it the change is published straight away.
Images are the media collection. Uploading a new file is done with the repository's media upload script, not here; here you can find images and edit their alt text.`;

const mcp = mcpPlugin({
  collections: Object.fromEntries(
    Object.entries(collections).map(([slug, enabled]) => [slug, { enabled }]),
  ),
  globals: Object.fromEntries(
    globals.map((slug) => [slug, { enabled: editable }]),
  ),
  userCollection: "users",
  overrideAuth: mcpAccess,
  mcp: {
    serverOptions: {
      instructions,
      serverInfo: { name: "IAESTE Spain CMS", version: "1.0.0" },
    },
  },
});

/**
 * The MCP endpoint, `/api/mcp`. The plugin also adds a collection of its own
 * keys, which only its default sign-in reads; `mcpAccess` replaces that, so
 * the collection is left out.
 */
export const agentAccess: Plugin = async (config) => {
  const withMcp = await mcp(config);
  return {
    ...withMcp,
    collections: withMcp.collections?.filter(
      ({ slug }) => slug !== "payload-mcp-api-keys",
    ),
  };
};
