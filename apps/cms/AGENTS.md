<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# apps/cms

Payload 3 running inside Next.js 16. Read the root `AGENTS.md` first. This file is also the contract the public site (`apps/web`) builds against: content model, REST queries, cache tags and preview links.

## Rules

- The admin interface is Spanish only, in sentence case. Labels and descriptions are written for a marketing team, not developers.
- Content is localised: `es` is the default and `en` falls back to it field by field. Mark text fields `localized: true`. Slugs are localised too.
- Access control is server-side, in `src/access/roles.ts`, and every collection and global sets `access` explicitly. Hiding a field in the admin is not access control.
  - `administrator`: everything, including user accounts and emptying the trash.
  - `editor`: all content, pages and media; can move documents to the trash but not delete them for good; sees only their own user.
  - Committee editor (an `editor` with `committee` set on their user): only that committee's posts, events, experiences, team members and images (`src/access/committee.ts`), and the contact details of their own committee. Their documents always belong to their committee (`committeeField()` in `src/fields/committee.ts`). Page globals, site settings, the FAQ, tags and the leads and broadcasts views are national only. Only administrators set a user's role or committee.
  - Anonymous: published, untrashed documents and published page globals. Drafts are never public, even with `?draft=true`.
- Rich text uses only `richTextEditor` from `src/lib/lexical.ts`: paragraphs, h2–h4, bold, italic, lists, links, blockquotes, uploaded images and horizontal rules. Adding a feature there means adding its renderer to `apps/web` in the same change.
- Pages are fixed slots, not a block builder. Add a named field to the page's global rather than a free-form area.
- Figures (`stats` arrays) are a value and a label, at most four per page. The site states them as its own.
- Everything under `src/app/(payload)` comes from the Payload installer, apart from `custom.css` and its import in `layout.tsx`. `importMap.js` and `payload-types.ts` are generated.
- After changing a collection, global or field, run `pnpm generate:types` and `pnpm generate:importmap` and commit the output. If the database schema changed, also run `pnpm migrate:create <name>` against a database that has every existing migration applied, and commit the migration.
- Every environment, development included, changes the schema only through migrations: run `pnpm migrate` after pulling and before `pnpm dev`. Dev-mode schema push is disabled. Uploads go to `CMS_MEDIA_DIR`, a persistent volume in production.
- `tsconfig.json` turns off `verbatimModuleSyntax` because generated migrations import types as values and the Payload CLI loader honours that option.

## Commands

```sh
pnpm --filter @iaeste/cms dev          # admin on http://localhost:3001/admin
pnpm --filter @iaeste/cms migrate      # apply migrations to CMS_DATABASE_URL
pnpm --filter @iaeste/cms seed         # development data (see below)
pnpm --filter @iaeste/cms test         # unit tests, plus access tests with CMS_TEST_DATABASE_URL
```

`test` loads the root `.env` and needs no database. Set `CMS_TEST_DATABASE_URL` to a throwaway database (the compose Postgres creates `iaeste_cms_test` on first start) to also run `src/access/integration/`: it boots Payload with the real configuration on that database and checks what each role can read and write through the Local API with access control on. Every run drops the database's tables and applies the migrations, and uploads go to a temporary directory.

`seed` refuses to run with `NODE_ENV=production` and only creates what is missing. It creates the administrator from `CMS_SEED_ADMIN_EMAIL` / `CMS_SEED_ADMIN_PASSWORD`, then the site's content, all under `src/seed/data/`: the local committees (evidence in `committees.md`; those without activity since 2024 are `active: false`), the page copy in Spanish and English, the FAQ, the blog posts, the site settings, and six volunteer testimonials from the old site, published with the consent box ticked because each person published the same text and photo there. The old privacy policy and legal notice are saved as a draft of `legal` that needs legal review before it is published. Events and the team have no real content yet and get one entry titled «Ejemplo» each. A page is only written while it holds nothing but the first seed's starter heading, so editors' changes are never overwritten.

## Layout

| Path                         | What                                                                                                            |
| ---------------------------- | --------------------------------------------------------------------------------------------------------------- |
| `src/collections/`           | Collections. `shared.ts` holds the drafts, trash, access and revalidation defaults.                             |
| `src/globals/`               | Page globals. `page-global.ts` wraps each page with drafts, preview, SEO and the completeness panel.            |
| `src/fields/`                | Reusable fields: slug, SEO, link, hero, section, stats, socials, country.                                       |
| `src/lib/`                   | Pure helpers with tests: slugify, cache tags, preview tokens, completeness. Plus `lexical.ts` and `preview.ts`. |
| `src/hooks/revalidate.ts`    | Calls the site's `/api/revalidate` after changes.                                                               |
| `src/app/api/draft/route.ts` | Draft reads for the site's Draft Mode, behind `CMS_PREVIEW_SECRET`.                                             |
| `src/components/`            | Admin components: logo, icon, per-language completeness panel.                                                  |
| `src/admin/`                 | Contactos and Envíos views on the API's `/v1/admin` endpoints. See "Leads and broadcasts" below.                |
| `src/seed/`                  | Development seed.                                                                                               |

## Content model

All text is localised unless marked _(not localised)_. Uploads are `media` documents. Links (`primaryCta`, `button`, …) are `{ label, type: "internal" | "external", page, url }`: for `internal`, `page` is one of `home`, `about`, `students`, `companies`, `universities`, `join`, `contact`, `experiences`, `posts`, `events`, `committees`, `faq`, `interest-form`, and the site maps it to its localised URL. Sections are `{ heading, intro, …extra }`. Stats are `{ value (not localised), label }[]`, at most four. SEO is `seo: { title, description, image }`, all optional.

### Collections

| Slug          | Drafts         | Fields                                                                                                                                                                                                                                                                                                                                                                         |
| ------------- | -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `posts`       | yes, scheduled | `title`, `slug`, `publishedAt`, `excerpt`, `cover`, `body` (rich text), `tags` → `tags`, `author` (not localised), `seo`                                                                                                                                                                                                                                                       |
| `experiences` | yes, scheduled | `title`, `slug`, `publishedAt`, `featured` (home carousel), `consent` (required to publish), `studentName`, `degree`, `role` (what they did, shown under the name), `homeUniversity`, `committee` → `committees`, `country` (ISO 3166-1 alpha-2, render with `Intl.DisplayNames`), `city`, `hostCompany`, `startDate`, `endDate`, `quote`, `photo`, `gallery[]`, `body`, `seo` |
| `events`      | yes, scheduled | `title`, `slug`, `startsAt`, `endsAt`, `excerpt`, `location { online, name, city, address }`, `registrationUrl`, `committee` → `committees` (empty = national office), `cover`, `body`, `seo`                                                                                                                                                                                  |
| `faq`         | no             | `question`, `answer` (rich text), `category`: `students` \| `companies` \| `universities` \| `general`. Ordered by `_order`.                                                                                                                                                                                                                                                   |
| `team`        | no             | `name`, `role`, `photo`, `linkedin`. Ordered by `_order`.                                                                                                                                                                                                                                                                                                                      |
| `tags`        | no             | `name`, `slug`                                                                                                                                                                                                                                                                                                                                                                 |
| `committees`  | no             | `name`, `slug` (not localised, from the city), `city`, `region` (autonomous community key), `location { latitude, longitude }`, `universities[] { name, shortName, website }`, `description`, `email`, `website`, `socials[] { platform, url }`, `active`, `foundedYear`. Show only `active: true`.                                                                            |
| `media`       | no             | `alt` (required), `caption`, `credit`, `focalX`/`focalY`, sizes `thumbnail` 400×300, `card` 800×600, `wide` 1600w, `hero` 2400w (WebP).                                                                                                                                                                                                                                        |

Collections with trash never return trashed documents to the public.

### Globals

Page globals have drafts: the public reads the last published version.

| Slug                                    | Slots                                                                                                                                                                                                                                                                                                                                                                                                                 |
| --------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `home`                                  | `hero` (with `primaryCta`, `secondaryCta`), `audiences { heading, intro, students, companies, universities }` where each card is `{ title, body, linkLabel, image }`, `about { heading, intro, linkLabel }`, `stats`, `experiences` (section; cards come from featured experiences), `events` (section; upcoming published events), `network` (section; committee map), `cta { heading, body, button, image }`, `seo` |
| `about`                                 | `hero` (no button), `whoWeAre { heading, body (rich text), image }`, `milestones[] { year, title, description }`, `stats`, `mission { heading, body }`, `vision { heading, body }`, `values { heading, intro, items[] { title, description } }`, `team` (section; people from `team`), `seo`                                                                                                                          |
| `students`, `companies`, `universities` | `hero` (two buttons), `benefits { heading, intro, items[] }`, `process { heading, intro, steps[] { title, description } }`, `details { heading, body (rich text) }`, `stats`, `faq` (section; questions from `faq` by category), `cta`, `seo`. `companies` also has `sponsorship { heading, intro, logos[] }`.                                                                                                        |
| `join`                                  | `hero` (two buttons), `volunteer { heading, intro, items[] }`, `startCommittee { heading, intro, steps[] }`, `network` (section; committee map), `cta`, `seo`                                                                                                                                                                                                                                                         |
| `contact`                               | `hero` (no image, no button), `channels[] { label, email, description }`, `form` (section), `office { name, address, latitude, longitude }` (not localised), `seo`                                                                                                                                                                                                                                                    |
| `legal`                                 | `privacy { title, updatedOn, body }`, `legalNotice { title, updatedOn, body }`, `seo`                                                                                                                                                                                                                                                                                                                                 |
| `site-settings`                         | No drafts. `emails { general, companies, students, universities }`, `socials[]`, `applicationUrl`, `footer { about, legalName }`, `seo { description, image }` (site defaults)                                                                                                                                                                                                                                        |

The `hero` group is `{ eyebrow, heading, subheading, image, primaryCta, secondaryCta }`, minus the parts a page does not use.

## Reading content from the site

Use the REST API on `CMS_INTERNAL_URL` with `locale`, `depth` and `select`. Fallback to Spanish is on by default. Without `draft=true` and an authenticated request, only published content comes back.

```text
GET /api/globals/home?locale=en&depth=1
GET /api/globals/site-settings?locale=en&depth=1
GET /api/posts?locale=es&depth=1&limit=12&page=1&sort=-publishedAt&select[title]=true&select[slug]=true&select[excerpt]=true&select[cover]=true&select[publishedAt]=true
GET /api/posts?locale=es&depth=2&limit=1&where[slug][equals]=<slug>
GET /api/experiences?locale=es&depth=1&where[featured][equals]=true&sort=-publishedAt&limit=8
GET /api/experiences?locale=es&depth=1&where[country][equals]=DE&limit=24
GET /api/events?locale=es&depth=1&where[startsAt][greater_than_equal]=<now ISO>&sort=startsAt&limit=3
GET /api/faq?locale=es&depth=0&where[category][equals]=students&sort=_order&limit=100
GET /api/team?locale=es&depth=1&sort=_order&limit=100
GET /api/committees?locale=es&depth=0&where[active][equals]=true&sort=city&limit=200
```

Slugs are per language. A document not yet translated has no English slug, and listings in `en` return the Spanish one through fallback. For a detail page, look the slug up in the requested locale and, if nothing matches, in `es`, then read the document by id in the requested locale.

## Cache revalidation

After a change the public can see, the CMS sends:

```http
POST {WEB_INTERNAL_URL}/api/revalidate
Authorization: Bearer {WEB_REVALIDATE_SECRET}
Content-Type: application/json

{ "tags": ["posts", "posts:12", "posts:es:hola-mundo"],
  "source": { "collection": "posts", "id": "12", "operation": "publish" } }
```

`source` has `collection` and `id`, or `global`, and `operation`: `publish`, `unpublish` (includes moving to the trash), `change` or `delete`. It is informational; act on `tags`. Respond 2xx. A failure is logged and never blocks the editor's save.

Tag the site's cached reads with these strings (`src/lib/cache-tags.ts`):

| Tag                                                                                             | Sent when                                                                                                           |
| ----------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| `<collection>` (`posts`, `experiences`, `events`, `faq`, `team`, `tags`, `committees`, `media`) | Any visible change in that collection. Use for lists, carousels, sitemaps and anything that queries the collection. |
| `<collection>:<id>`                                                                             | That document changed, in any language. Detail pages add it once they know the id.                                  |
| `<collection>:<locale>:<slug>`                                                                  | That document changed; old and new slug in the locale that was edited.                                              |
| `global:<slug>` (`global:home`, `global:site-settings`, …)                                      | That global was published or saved.                                                                                 |
| `cms`                                                                                           | A media file or its alt text changed. Add `cms` to every CMS read so this purges everything.                        |

Also sent: a change to `tags` sends `posts`; a change to `committees` sends `experiences`. Draft saves and autosaves of unpublished documents send nothing. The first draft saved on top of a published document sends an `unpublish`, which only causes a harmless refetch. Nothing is sent when a save passes `context.skipRevalidation`.

## Draft preview

The «Vista previa» button and the live preview panel open a signed link on the public site:

```text
{WEB_PUBLIC_URL}/api/preview?collection=posts&id=12&slug=hola-mundo&locale=es&exp=1790000000&sig=<hex>
{WEB_PUBLIC_URL}/api/preview?global=home&locale=en&exp=1790000000&sig=<hex>
```

- Exactly one of `collection` or `global`. `id` and `slug` are for collections; `slug` can be missing on an untitled draft.
- `exp` is Unix time in seconds; links are valid for one to two hours.
- `sig` is the hex HMAC-SHA256, keyed with `CMS_PREVIEW_SECRET`, of `collection`, `global`, `id`, `slug`, `locale`, `exp` joined by `\n`, absent values as empty strings.

The site must verify the signature in constant time and the expiry, enable Next.js Draft Mode, and redirect to its own URL for that document and locale. `verifyPreviewSearchParams` in `src/lib/preview-token.ts` is the reference implementation, and its test pins the format.

Drafts are not public, so in Draft Mode the site reads the document being previewed from a server-to-server endpoint instead of the REST API:

```text
GET {CMS_INTERNAL_URL}/api/draft?collection=posts&id=12&locale=es&depth=1
GET {CMS_INTERNAL_URL}/api/draft?global=home&locale=es&depth=1
Authorization: Bearer {CMS_PREVIEW_SECRET}
```

It returns the latest draft in the same shape as the REST API, or 404 (also for a wrong secret). Collections: `posts`, `experiences`, `events`. Globals: every page global. `depth` is 0–3, default 1. Everything else on the page (lists, settings) keeps using published content.

The live preview panel loads the same link in an iframe (mobile, tablet and desktop sizes). With autosave every two seconds, a page that renders `RefreshRouteOnSave` from `@payloadcms/live-preview-react` refreshes as the editor types. The link stays the same within an hour, so the frame does not reload on each autosave.

## Scheduled publishing

Posts, experiences and events can be scheduled from the publish button. Payload queues a job; `jobs.autoRun` runs due jobs every minute in the server process, so the CMS must run as a long-lived server (it does, in its container).

## Leads and broadcasts

Two custom views under «Comunicación» in the side navigation, registered in `src/admin/views.ts`:

- **Contactos** (`/admin/leads`, `/admin/leads/:id`): the lead table with filters in the URL, a detail page, the CSV export (`GET /api/admin/leads/export` with the same query string) and «Ciudades sin comité», which sends the active committees' cities and slugs to `/v1/admin/leads/uncovered-cities`.
- **Envíos** (`/admin/broadcasts`, `/admin/broadcasts/new`, `/admin/broadcasts/:id`): drafts with a live audience count and preview, a test copy to the signed-in user, sending with a confirmed recipient count, and the per-recipient log.

The API trusts `API_ADMIN_TOKEN` completely, so the CMS is the authorisation boundary. The token is only read on the server (`src/admin/api/server.ts`); the browser talks to server actions and the export route, never to the API. Every entry point checks the Payload session: views through `AdminPage`, actions and the export route through `requireUser`/`authorize`. Editors and administrators can use both views; erasing a lead is for administrators. Calls return `Result` values with Spanish messages (`src/admin/api/result.ts`), and an API that is down renders a notice instead of an error page.

## Admin

Navigation groups: Contenido (blog, experiences, events, FAQ, team, tags, images), Red de comités, Ajustes (users, site settings) and Páginas (one entry per page). Payload lists groups with collections before globals, which is why Páginas comes last. Edit views show a «Textos por idioma» panel with how many of the key texts are written in each language; it reads the last saved version. Brand the panel through `src/app/(payload)/custom.css` and the components in `src/components/`; do not restyle Payload beyond that.
