# Agents and scripts in the CMS

An AI agent (Claude Code or any other MCP client) and the scripts in `apps/cms/scripts` work in the CMS as a CMS user, signed in with that user's API key. The key opens two doors with the same access: the REST API (`/api/...`) and an MCP server at `/api/mcp`. Neither can do anything the user could not do in the admin.

## Give an agent an account

1. In the admin, an administrator creates a user under Ajustes › Usuarios: name «Agente IA» (or the agent's purpose), role Editor, and an email address the team reads, since the account invitation goes there. Leave Comité local empty for the national site, or pick a committee to keep the agent inside that committee's content. Never give an agent the administrator role.
2. Save. On the saved user's page, press «Generar Nueva Clave API» under «Clave API» and confirm with «Generar». The key is saved at once and shown only this time: copy it with the icon next to «Clave API». Only administrators see the button, and only on a saved account, so nobody can issue a key for themselves.
3. Keep the key in a secret manager. It is the account's password, so it never goes in the repository, a `.env` file or a chat.

To replace a key, press the circular arrows to the right of it; the old one stops working at once. «Revoke API key» removes it. Guide 07 in `docs/guias` shows these steps with screenshots.

## Connect Claude Code

The MCP server is `<cms>/api/mcp`, for example `http://localhost:3001/api/mcp` locally. It takes the key in the header `Authorization: users API-Key <key>`. Requests without a key, or signed in with an admin session cookie instead, are refused.

Register it in the local scope, which stays on your machine. With `headersHelper`, Claude Code runs a command that prints the header each time it connects, so the key stays in the secret manager rather than in Claude Code's configuration:

```sh
claude mcp add-json -s local iaeste-cms '{
  "type": "http",
  "url": "https://<cms>/api/mcp",
  "headersHelper": "<command that prints {\"Authorization\": \"users API-Key <key>\"}>"
}'
```

`claude mcp add --transport http iaeste-cms <url> --header "Authorization: users API-Key <key>"` also works, but writes the key into `~/.claude.json`. Claude Code only runs a `headersHelper` in a folder whose trust prompt has been accepted; `claude mcp get iaeste-cms` shows whether it connected.

## What the MCP tools do

The server describes itself and its tools to the agent. In short:

- Find, create and update `posts`, `experiences`, `events`, `faq`, `team`, `tags` and `committee-pages`.
- Find and update `committee-sites` and `media` (alt text, captions, credit), and every page global: `home`, `about`, `students`, `companies`, `universities`, `join`, `cocon`, `contact`, `legal`, `site-settings`, `brand`.
- Find `committees` and `brand-files`.
- Nothing deletes. Deleting stays in the admin, where it goes to the trash. Users, committees and leads are not reachable.

The tools are listed in `apps/cms/src/lib/mcp.ts`; a new field shows up in them by itself, and only a new collection or global has to be added there. Every call runs with the user's access, and on each request the server offers only the tools that access allows, worked out by Payload from the same rules the admin uses:

- A national editor gets all of them.
- A committee editor gets that committee's posts, events, experiences, team, committee pages and site, and can only find and change its own documents. Pages of iaeste.es, site settings, the brand guide, FAQ and tags are read-only to it.
- An administrator gets the same tools as a national editor, since none of them manage users or delete, but its key also works on the REST API with full rights. Give agents an editor account.

Content is in Spanish, English and Catalan. Each call reads or writes one language (`locale`), and Spanish is the source the other two fall back to. Collections and globals with versions take `draft: true`, which saves a draft for an editor to review and publish in the admin; without it a change is published at once and the site revalidates.

Changes made this way live only in that CMS's database. The starting content of a new CMS is `@iaeste/content-seed` (`docs/knowledge/site/where-copy-lives.md`).

## Scripts

Run from the repository root. Each script targets `CMS_URL` (default `http://localhost:3001`) as the user that owns `CMS_API_KEY`, and prints that user before it does anything. Pass both on the command line, the key from your secret manager:

```sh
CMS_URL=https://<cms> CMS_API_KEY=<key> pnpm --filter @iaeste/cms <script> ...
```

| Script                      | What it does                                                                                                                                                                                                                                                                                                                                                                                   |
| --------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `media:upload`              | `media:upload /abs/path/photo.jpg --alt-es "…" [--alt-en "…"] [--alt-ca "…"] [--caption-es "…"] [--credit "…"]`. Uploads one image with its alt text and prints the new media id, to set on a document in the admin or with an MCP update. MCP cannot carry files, so this is how an agent adds an image. Give the file as an absolute path.                                                   |
| `experiences:import-photos` | `experiences:import-photos <archive-dir> [--write]`. Gives each experience its person's photo from a photo archive: a folder with `photos/` and a `manifest.json` listing, per photo, the experience's Spanish `slug`, the `filename`, `alt` in es/en/ca and an optional `credit`. Without `--write` it only reports. Experiences already showing their photo are skipped, so it can be rerun. |

The REST client they share is `apps/cms/scripts/lib/cms-client.ts`; a new script starts from it.
