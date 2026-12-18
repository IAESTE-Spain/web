<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# apps/cms

Payload 3 running inside Next.js 16. Read the root `AGENTS.md` first. This file is also the contract the public site (`apps/web`) builds against: content model, REST queries, cache tags and preview links.

## Rules

- The admin interface is Spanish only, in sentence case. Labels and descriptions are written for a marketing team, not developers.
- Content is localised: `es` is the default, and `en` and `ca` fall back to it field by field. Mark text fields `localized: true`. Slugs are localised too.
- Access control is server-side, in `src/access/roles.ts` and `src/access/committee.ts`, and every collection and global sets `access` explicitly. Hiding a field in the admin is not access control.
  - `administrator`: everything, including user accounts and emptying the trash.
  - `editor` without a committee (national editor): all content, pages and media; can move documents to the trash but not delete them for good; sees only their own user.
  - `editor` with a `committee` (committee editor): only their committee's posts, events, experiences, team members, images and committee pages, drafts included, plus their committee's contact details and its committee site. `committeeField()` stamps their committee on every save and is hidden from them. They cannot create or trash the committee site, change its committee or switch it on. In Comunicación they get Contactos limited to their committee's leads, without erasing; Envíos, page globals, site settings and FAQ are hidden from them, and tags are read-only. `isEditor` is false for them, so a collection grants them nothing unless it uses the helpers in `committee.ts`.
  - Anonymous: published, untrashed documents and published page globals; committee sites also need `enabled`. Drafts are never public, even with `?draft=true`.
- Rich text uses only `richTextEditor` from `src/lib/lexical.ts`: paragraphs, h2–h4, bold, italic, lists, links, blockquotes, uploaded images and horizontal rules. Adding a feature there means adding its renderer to `apps/web` in the same change.
- National pages are fixed slots, not a block builder. Add a named field to the page's global rather than a free-form area.
- Committee sites and committee pages are built from the section blocks in `src/fields/sections.ts`: the committee picks the sections and their order, and the only styling choices are the image side and a light or navy background. A new block, or a new field on one, needs its renderer in `apps/web` in the same change.
- Figures (`stats` arrays) are a value and a label, at most four per page; on committee pages, at most one figures section. The site states them as its own.
- Everything under `src/app/(payload)` comes from the Payload installer, apart from `custom.css` and its import in `layout.tsx`. `importMap.js` and `payload-types.ts` are generated.
- After changing a collection, global or field, run `pnpm generate:types` and `pnpm generate:importmap` and commit the output. If the database schema changed, also run `pnpm migrate:create <name>` against a database that has every existing migration applied, and commit the migration. The script renames the new migration so it sorts before the first content migration: Payload runs migrations in name order, and a content migration writes with the current schema, so on a fresh database every schema migration has to run first. It also deletes the previous migration's `.json`, a snapshot of the whole schema: Payload compares the config with the newest one only, and git then shows the new one as a rename with just the schema's changes. When two branches each add a schema migration, their snapshots conflict: the second branch deletes its own migration, merges `main` and runs `migrate:create` again.
- Every environment, development included, changes the schema only through migrations: run `pnpm migrate` after pulling and before `pnpm dev`. Dev-mode schema push is disabled. Uploads go to `CMS_MEDIA_DIR`, a persistent volume in production.
- Content reaches every CMS the same way. Change the copy in `@iaeste/content-seed`, then run `pnpm content:create <name>` with `CMS_TEST_DATABASE_URL` set to a throwaway database on this machine, and commit the content migration it writes. Never write content into a migration by hand or call the Local API from one, and never edit a migration once it is merged: CI refuses all three. How it works: `docs/knowledge/site/where-copy-lives.md`.
- `tsconfig.json` turns off `verbatimModuleSyntax` because generated migrations import types as values and the Payload CLI loader honours that option.

## Commands

```sh
pnpm --filter @iaeste/cms dev          # admin on http://localhost:3001/admin
pnpm --filter @iaeste/cms migrate      # apply migrations, schema and content, to CMS_DATABASE_URL
pnpm --filter @iaeste/cms seed         # development accounts and examples (see below)
pnpm --filter @iaeste/cms content:check         # content migrations match @iaeste/content-seed
pnpm --filter @iaeste/cms content:create <name> # write the content migration that makes them match
pnpm --filter @iaeste/cms test         # unit tests, plus access tests with CMS_TEST_DATABASE_URL
```

`test` loads the root `.env` and needs no database. Set `CMS_TEST_DATABASE_URL` to a throwaway database (the compose Postgres creates `iaeste_cms_test` on first start) to also run `src/access/integration/`: it boots Payload with the real configuration on that database and checks what each role can read and write through the Local API with access control on. Every run drops the database's tables and applies the migrations, and uploads go to a temporary directory.

To start the development database over, run `pnpm --filter @iaeste/cms with-env payload migrate:fresh --force-accept-warning`, which drops every table and applies the migrations, then `seed`.

`content:check` and `content:create` drop and rebuild the tables of `CMS_TEST_DATABASE_URL` twice, so run them after the tests, not alongside.

`migrate` writes the site's content through the content migrations; `seed` refuses to run with `NODE_ENV=production`, only creates what is missing, and creates the administrator from `CMS_SEED_ADMIN_EMAIL` and, only when `CMS_DATABASE_URL` is on this machine (`localhost`, `127.0.0.1`, `::1`), one entry titled «Ejemplo» each for national events and the team, which have no real content yet, and a committee editor, `lleida@example.com`; against any other host it logs that it skipped them.

The content comes from `seedStartingContent` (`src/seed/starting-content.ts`), which `content:create` writes into an empty database to compare: the site's starting content from `@iaeste/content-seed` (`packages/content-seed`, which the web fixtures read too; see `docs/knowledge/site/where-copy-lives.md`): the local committees (evidence in `committees.md`; those without activity since 2024 are `active: false`), the page copy in Spanish, English and Catalan, the FAQ, the blog posts, the site settings, six volunteer testimonials from the old site, and the internship stories from iaeste.org's student testimonials (`intern-stories.ts`), all published with the consent box ticked because each person published the same text and photo there, and all with the placeholder photo, since the people's own photos are kept outside this repository (`experiences:import-photos` puts them on a CMS, see `docs/cms-agent.md`); experiences and posts are matched by their Spanish slug, so one is only created while none has that slug. The old privacy policy and legal notice are saved as a draft of `legal` that needs legal review before it is published. Lleida is the worked example of a committee site: its logo in the three versions (`committees.ts`, files in `apps/web/public/images`), the site itself, switched on and published in every language (`committee-sites.ts`), a page of its own for companies that host an intern, in its menu (`committee-pages.ts`), plus the committee's own posts, events and a hosting company's testimonial (`committee-posts.ts`, `committee-events.ts`, `committee-experiences.ts`), all taken from what the committee publishes.

## Layout

| Path                         | What                                                                                                                                                          |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/collections/`           | Collections. `shared.ts` holds the drafts, trash, access and revalidation defaults.                                                                           |
| `src/globals/`               | Page globals. `page-global.ts` wraps each page with drafts, preview, SEO and the completeness panel.                                                          |
| `src/fields/`                | Reusable fields: slug, SEO, link, hero, section, stats, socials, country, committee; `page.ts` for page tabs; `sections.ts` for the committee section blocks. |
| `src/lib/`                   | Pure helpers with tests: slugify, cache tags, preview tokens and hosts, completeness. Plus `lexical.ts`, `preview.ts`, `sign-in.ts`.                          |
| `src/hooks/revalidate.ts`    | Calls the site's `/api/revalidate` after changes.                                                                                                             |
| `src/app/api/draft/route.ts` | Draft reads for the site's Draft Mode, behind `CMS_PREVIEW_SECRET`.                                                                                           |
| `src/components/`            | Admin components: logo, icon, per-language completeness panel.                                                                                                |
| `src/admin/`                 | Contactos and Envíos views on the API's `/v1/admin` endpoints. See "Leads and broadcasts" below.                                                              |
| `src/seed/`                  | The seed's development accounts and examples, and `seedStartingContent`, which writes `@iaeste/content-seed` into an empty database.                          |
| `src/content/`               | Content migrations: snapshots of what a database holds, the difference between two, and applying it without overwriting editors.                              |
| `src/lib/mcp.ts`             | The MCP server at `/api/mcp` and which tools it offers. Agents and `scripts/` sign in with a user's API key (`docs/cms-agent.md`).                            |
| `scripts/`                   | Scripts that work on any CMS over REST as an API key's user: `media:upload`, `experiences:import-photos`.                                                     |

## Content model

All text is localised unless marked _(not localised)_. Uploads are `media` documents. Links (`primaryCta`, `button`, …) are `{ label, type: "internal" | "external", page, url }`: for `internal`, `page` is one of `home`, `about`, `students`, `companies`, `universities`, `join`, `cocon`, `contact`, `experiences`, `posts`, `events`, `committees`, `faq`, `interest-form`, and the site maps it to its localised URL. Links inside committee sections can also be `type: "committeePage"`, with `committeePage` → `committee-pages` (populated as `{ id, title, slug }`; a bare id when the page is unpublished or in the trash), and link to that page on the committee's site. Sections are `{ heading, intro, …extra }`. Stats are `{ value (not localised), label }[]`, at most four. SEO is `seo: { title, description, image }`, all optional.

### Collections

| Slug          | Drafts         | Fields                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| ------------- | -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `posts`       | yes, scheduled | `title`, `slug`, `publishedAt`, `committee` → `committees` (empty = national blog), `alsoOnNational` (a committee's post also listed on iaeste.es), `excerpt`, `cover`, `body` (rich text), `tags` → `tags`, `author` (not localised), `seo`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `experiences` | yes, scheduled | `title`, `slug`, `publishedAt`, `kind` (`internship`, listed on the experiences page, or `volunteer`, listed on the students page and on a committee's join page), `featured` (home carousel, internships only), `consent` (required to publish), `studentName`, `degree`, `role` (what they did, shown under the name), `homeUniversity`, `committee` → `committees`, `alsoOnNational`, `country` (ISO 3166-1 alpha-2, render with `Intl.DisplayNames`), `city`, `hostCompany`, `startDate`, `endDate`, `quote`, `photo`, `gallery[]`, `body`, `seo`                                                                                                                                                                                                                                                                                                                                                         |
| `events`      | yes, scheduled | `title`, `slug`, `startsAt`, `endsAt`, `excerpt`, `location { online, name, city, address }`, `registrationUrl`, `committee` → `committees` (empty = national office), `alsoOnNational`, `cover`, `body`, `seo`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| `faq`         | no             | `question`, `answer` (rich text), `category`: `students` \| `companies` \| `universities` \| `general`. Ordered by `_order`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `team`        | no             | `name`, `role`, `committee` → `committees` (empty = national team), `photo`, `linkedin`. Ordered by `_order`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| `tags`        | no             | `name`, `slug`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `committees`  | no             | `name`, `slug` (not localised, from the city), `city`, `region` (autonomous community key), `location { latitude, longitude }`, `universities[] { name, shortName, website }`, `description`, `email`, `website`, `socials[] { platform, url }`, `active`, `foundedYear`, `logo { onDark, onLight, icon }` (uploads, each optional: `onDark` is the white or light version for the committee site's header and footer, `onLight` the navy or dark one, `icon` the square mark for the browser tab). Show only `active: true`. Committee editors can update the description, universities, email, website and socials; the rest, logo included, is for the national office. The API reads `universities` and `email` to route leads, so a university belongs to one committee: saving a list with a university that another committee lists, by name or short name, is refused (`src/fields/universities.ts`). |
| `media`       | no             | `alt` (required), `caption`, `credit`, `committee` (owner, for the admin only), `focalX`/`focalY`, sizes `thumbnail` 400×300, `card` 800×600, `wide` 1600w, `hero` 2400w (WebP).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| `brand-files` | no             | Uploads (JPEG, PNG, WebP, PDF, ZIP; no SVG) for the brand guide: `title`, `description`, `section`: `photos` \| `social` \| `documents` (not localised), `english` (the file's own text is in English), `preview` → `media` (for a PDF; images use their own size `preview`, 720w WebP). Ordered by `_order`. Hidden from committee editors.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |

Collections with trash never return trashed documents to the public.

### Committee sites

`committee-sites` holds one document per local committee with a site of its own, served by the public site on `<committee slug>.<national host>` (`lleida.iaeste.es`; host rules in `@iaeste/validators/site`). It has drafts (no scheduling) and trash. The public reads a site only when it is published and `enabled`.

| Field       | Notes                                                                                                                                                              |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `committee` | → `committees`, unique: one site per committee. Its `slug` is the subdomain. Set by the national office only.                                                      |
| `name`      | Not localised. Copied from the committee's name on every save.                                                                                                     |
| `enabled`   | Switched on by the national office only. Off: the site does not exist for the public, even if published.                                                           |
| `menu`      | → `committee-pages`, at most two, of this committee only, in menu order. Populated as `{ id, title, slug }`; drop entries that come back as bare ids (not public). |
| `home`      | The committee's home page: `hero` (with `primaryCta`) and `sections`. A new site starts with figures, exchange, upcomingEvents, experiences, latestPosts, ctaBand. |
| `about`     | `hero` (no button) and `sections`. A new site starts with imageText, team, contact, ctaBand.                                                                       |
| `join`      | The committee's get-involved page: `hero` (no button) and `sections`. A new site starts with cards, joinForm.                                                      |
| `seo`       | As on every page; for the committee's home and as its site default.                                                                                                |

`committee-pages` holds a committee's own pages, at `<committee slug>.<national host>/<slug>` in Spanish and `/<locale>/<slug>` in the other languages. Drafts with scheduling, trash, and the same access as `posts`: the public reads published pages, a committee editor their committee's. Fields: `title` (also the menu label), `slug`, `committee` (required; stamped for committee editors), `hero` (with `primaryCta`), `sections`, `seo`. Relationships to it populate `{ id, title, slug }`. A slug is unique per committee across every language, trashed pages included, because the site falls back to the Spanish slug, and is never one of the site's own first path segments (`reservedPageSlugs` in `@iaeste/validators/routes`); pages of different committees may share one. Every published page goes in the committee site's footer.

`sections` is a list of blocks, each `{ id, blockType, blockName, …fields }`, in page order. The list is shared by every language and its texts are localised. In `figures`, `upcomingEvents`, `latestPosts`, `experiences`, `team`, `contact` and `joinForm` an empty `heading` means the site's own. A page holds at most one `joinForm` (the join hero's button jumps to it) and one `figures`.

| `blockType`      | Fields                                                                                                                                    |
| ---------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `figures`        | `heading`, `stats`                                                                                                                        |
| `upcomingEvents` | `heading`; the committee's upcoming events                                                                                                |
| `latestPosts`    | `heading`; the committee's latest posts                                                                                                   |
| `experiences`    | `heading`, `intro`; the committee's internships                                                                                           |
| `team`           | `heading`, `intro`; the committee's team members                                                                                          |
| `contact`        | `heading`; the committee's email, website and socials                                                                                     |
| `joinForm`       | `heading`, `intro`; the interest form                                                                                                     |
| `exchange`       | `heading`, `intro`, `linkLabel` (links to the about page)                                                                                 |
| `ctaBand`        | `heading`, `body`, `button` (link), `image`. An empty heading falls back to the join page's hero, as a closing ask to join.               |
| `cards`          | `heading`, `intro`, `items[] { title, description }`, at most eight                                                                       |
| `imageText`      | `heading`, `body` (rich text), `image`, `link`, `imageSide` (`left` \| `right`, not localised), `tone` (`light` \| `navy`, not localised) |
| `carousel`       | `heading`, `intro`, `images[] { image, caption }` (two to twelve), `tone`                                                                 |
| `logos`          | `heading`, `intro`, `logos[] { image, name (not localised), url (not localised) }`, at most twelve; always on a light background          |
| `quote`          | `quote` (at most 240 characters), `name` (not localised), `role`, `photo`, `tone`                                                         |

Posts, events, experiences and team members of the committee come from their collections, filtered by `committee`. The national site lists a committee's post, event or experience only when its `alsoOnNational` box is ticked, and only national editors can tick it; a committee's team members never show there. Internal links (`page: "join"`, …) on a committee site resolve on its own host; the pages a committee site does not have redirect to the national site (`apps/web/src/lib/sites/routes.ts`).

### Globals

Page globals have drafts: the public reads the last published version.

| Slug                                    | Slots                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| --------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `home`                                  | `hero` (with `primaryCta`, `secondaryCta`), `audiences { heading, intro, students, companies, universities }` where each card is `{ title, body, linkLabel, image }`, `about { heading, intro, linkLabel }`, `stats`, `experiences` (section; cards come from featured experiences), `events` (section; upcoming published events), `network` (section; committee map), `cta { heading, body, button, image }`, `seo`                                                                                                                                                                                                      |
| `about`                                 | `hero` (no button), `whoWeAre { heading, body (rich text), image }`, `milestones[] { year, title, description }`, `stats`, `mission { heading, body }`, `vision { heading, body }`, `values { heading, intro, items[] { title, description } }`, `team` (section; people from `team`), `seo`                                                                                                                                                                                                                                                                                                                               |
| `students`, `companies`, `universities` | `hero` (two buttons), `benefits { heading, intro, items[] }`, `process { heading, intro, steps[] { title, description } }`, `details { heading, body (rich text) }`, `stats`, `faq` (section; questions from `faq` by category), `cta`, `seo`. `companies` also has `sponsorship { heading, intro, logos[] }`.                                                                                                                                                                                                                                                                                                             |
| `join`                                  | `hero` (two buttons), `volunteer { heading, intro, items[] }`, `startCommittee { heading, intro, steps[] }`, `network` (section; committee map), `cta`, `seo`                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| `cocon`                                 | `hero` (one button), `notice`, `information`, `arrival`, `programme { heading, intro, days[] { day, slots[] { time (not localised), title } } }`, `team { heading, intro, members[] { name, role, phone, email, photo } }` (only `role` localised), `policies { heading, intro, contact { title, description, name, role, phone, email, photo }, items[] }`, `workshops`, `fees` (each `{ heading, intro, items[] { title, description } }`), `seo`                                                                                                                                                                        |
| `contact`                               | `hero` (no image, no button), `channels[] { label, email, description }`, `form` (section), `office { name, address, latitude, longitude }` (not localised), `seo`                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `legal`                                 | `privacy { title, updatedOn, body }`, `cookies { title, updatedOn, body }`, `legalNotice { title, updatedOn, body }`, `seo`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `site-settings`                         | No drafts. `emails { general, companies, students, universities }`, `socials[]`, `applicationUrl`, `footer { about, legalName }`, `seo { description, image }` (site defaults)                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `brand`                                 | The brand guide at `/marca` and its tools' headers; hidden from committee editors. Groups in the shape of `brandCopy` in `@iaeste/content-seed/brand`: `hero`, `tools { posts, generator, certificate, covers }`, `logo`, `colour` (`swatches[] { token, name, use }`, where `token` picks a palette colour whose value stays in code), `type`, `components { heading, lead, items[] { key, title, body } }` (`key` picks a live demo the site renders; the site skips keys it does not know), `voice`, `web`, `photos`, `social`, `documents`, `logosPage`, `generatorPage`, `postsPage`, `certificatePage`, `coversPage` |

The `hero` group is `{ eyebrow, heading, subheading, image, primaryCta, secondaryCta }`, minus the parts a page does not use.

## Reading content from the site

Use the REST API on `CMS_INTERNAL_URL` with `locale`, `depth` and `select`. Fallback to Spanish is on by default. Without `draft=true` and an authenticated request, only published content comes back.

```text
GET /api/globals/home?locale=en&depth=1
GET /api/globals/site-settings?locale=en&depth=1
GET /api/posts?locale=es&depth=1&limit=12&page=1&sort=-publishedAt&select[title]=true&select[slug]=true&select[excerpt]=true&select[cover]=true&select[publishedAt]=true
GET /api/posts?locale=es&depth=2&limit=1&where[slug][equals]=<slug>
GET /api/experiences?locale=es&depth=1&where[kind][equals]=internship&where[featured][equals]=true&sort=-publishedAt&limit=8
GET /api/experiences?locale=es&depth=1&where[country][equals]=DE&limit=24
GET /api/events?locale=es&depth=1&where[startsAt][greater_than_equal]=<now ISO>&sort=startsAt&limit=3
GET /api/faq?locale=es&depth=0&where[category][equals]=students&sort=_order&limit=100
GET /api/team?locale=es&depth=1&sort=_order&limit=100
GET /api/committees?locale=es&depth=0&where[active][equals]=true&sort=city&limit=200
GET /api/committee-sites?locale=es&depth=1&where[committee.slug][equals]=lleida&limit=1
GET /api/committee-sites?locale=es&depth=1&limit=100&select[committee]=true&select[updatedAt]=true
GET /api/committee-pages?locale=es&depth=1&where[committee.slug][equals]=lleida&where[slug][equals]=<slug>&limit=1
GET /api/committee-pages?locale=es&depth=0&where[committee.slug][equals]=lleida&sort=title&limit=100&select[title]=true&select[slug]=true
```

Slugs are per language. A document not yet translated has no English or Catalan slug, and listings in `en` or `ca` return the Spanish one through fallback. For a detail page, look the slug up in the requested locale and, if nothing matches, in `es`, then read the document by id in the requested locale.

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

| Tag                                                                                                                                                  | Sent when                                                                                                           |
| ---------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| `<collection>` (`posts`, `experiences`, `events`, `faq`, `team`, `tags`, `committees`, `committee-sites`, `committee-pages`, `media`, `brand-files`) | Any visible change in that collection. Use for lists, carousels, sitemaps and anything that queries the collection. |
| `<collection>:<id>`                                                                                                                                  | That document changed, in any language. Detail pages add it once they know the id.                                  |
| `<collection>:<locale>:<slug>`                                                                                                                       | That document changed; old and new slug in the locale that was edited.                                              |
| `global:<slug>` (`global:home`, `global:site-settings`, …)                                                                                           | That global was published or saved.                                                                                 |
| `cms`                                                                                                                                                | A media file or its alt text changed. Add `cms` to every CMS read so this purges everything.                        |

Also sent: a change to `tags` sends `posts`; a change to `committees` sends `posts`, `events`, `experiences` and `committee-sites`; a change to `committee-pages` sends `committee-sites`, whose menu shows page titles. Draft saves and autosaves of unpublished documents send nothing. The first draft saved on top of a published document sends an `unpublish`, which only causes a harmless refetch. Nothing is sent when a save passes `context.skipRevalidation`.

## Draft preview

The «Vista previa» button and the live preview panel open a signed link on the public site:

```text
{WEB_PUBLIC_URL}/api/preview?collection=posts&id=12&slug=hola-mundo&locale=es&exp=1790000000&sig=<hex>
{WEB_PUBLIC_URL}/api/preview?global=home&locale=en&exp=1790000000&sig=<hex>
```

- Exactly one of `collection` or `global`. `id` and `slug` are for collections; `slug` can be missing on an untitled draft. A `committee-sites` link has no `slug` and previews that committee's home page.
- The host is the committee's own (`http://lleida.site.localhost:3000` for `WEB_PUBLIC_URL=http://site.localhost:3000`) when the document's `committee` has a committee site whose last saved version has `enabled`, published or not, because Draft Mode cookies belong to one host. Otherwise it is `WEB_PUBLIC_URL`. The `cocon` global uses the CoCon host (`http://cocon.site.localhost:3000`), and every other global `WEB_PUBLIC_URL`. The site has to accept the link and serve the preview on a committee host even before that site is published.
- `exp` is Unix time in seconds; links are valid for one to two hours.
- `sig` is the hex HMAC-SHA256, keyed with `CMS_PREVIEW_SECRET`, of `collection`, `global`, `id`, `slug`, `locale`, `exp` joined by `\n`, absent values as empty strings.

The site must verify the signature in constant time and the expiry, enable Next.js Draft Mode, and redirect to its own URL for that document and locale. `verifyPreviewSearchParams` in `src/lib/preview-token.ts` is the reference implementation, and its test pins the format.

Drafts are not public, so in Draft Mode the site reads the document being previewed from a server-to-server endpoint instead of the REST API:

```text
GET {CMS_INTERNAL_URL}/api/draft?collection=posts&id=12&locale=es&depth=1
GET {CMS_INTERNAL_URL}/api/draft?global=home&locale=es&depth=1
Authorization: Bearer {CMS_PREVIEW_SECRET}
```

It returns the latest draft in the same shape as the REST API, or 404 (also for a wrong secret). Collections: `posts`, `experiences`, `events`, `committee-sites`, `committee-pages`. Globals: every page global and `brand`. `depth` is 0–3, default 1. Everything else on the page (lists, settings) keeps using published content.

The live preview panel loads the same link in an iframe (mobile, tablet and desktop sizes). With autosave every two seconds, a page that renders `RefreshRouteOnSave` from `@payloadcms/live-preview-react` refreshes as the editor types. The link stays the same within an hour, so the frame does not reload on each autosave.

## Scheduled publishing

Posts, experiences and events can be scheduled from the publish button. Payload queues a job; `jobs.autoRun` runs due jobs every minute in the server process, so the CMS must run as a long-lived server (it does, in its container).

## Leads and broadcasts

Two custom views under «Comunicación» in the side navigation, registered in `src/admin/views.ts`:

- **Contactos** (`/admin/leads`, `/admin/leads/:id`): the lead table with filters in the URL, a detail page, the CSV export (`GET /api/admin/leads/export` with the same query string) and «Universidades sin comité», from `/v1/admin/leads/uncovered-universities`.
- **Envíos** (`/admin/broadcasts`, `/admin/broadcasts/new`, `/admin/broadcasts/:id`): drafts with a live audience count and preview, a test copy to the signed-in user, sending with a confirmed recipient count, and the per-recipient log.

The API trusts `API_ADMIN_TOKEN` completely, so the CMS is the authorisation boundary. The token is only read on the server (`src/admin/api/server.ts`); the browser talks to server actions and the export route, never to the API. Every entry point checks the Payload session: views through `AdminPage`, actions and the export route through `currentUser` and `authorize`. Editors and administrators can use both views; erasing a lead is for administrators. Committee editors get Contactos only: `leadsCommittee` in `src/admin/leads/committees.ts` looks up their committee's slug, which every list and export forces into the query and every lead detail checks, and they get no erasing and no «Universidades sin comité». Calls return `Result` values with Spanish messages (`src/admin/api/result.ts`), and an API that is down renders a notice instead of an error page.

## Signing in

There are no passwords. The login page (`src/components/SignInOptions.tsx`, in Payload's `afterLogin` slot) offers two ways in, both in `src/lib/sign-in.ts`, and both only for an email that already has an account: an administrator creates it, and `src/hooks/invite.ts` tells the person how to sign in.

- **Entrar con Google** (`GET /api/users/google`, back to `/api/users/google/callback`): needs `CMS_GOOGLE_CLIENT_ID` and `CMS_GOOGLE_CLIENT_SECRET`, from a Google OAuth web client whose redirect URI is `{CMS_PUBLIC_URL}/api/users/google/callback`. Without both, the login page has no Google button and the invitation email does not mention it. Google must say the email is verified.
- **Enviarme un enlace** (`POST /api/users/magic-link`): emails a link to `GET /api/users/magic-link/verify?token=…&browser=…` that works once, for 15 minutes, and another only five minutes after the last. The page then shows only «Revisa tu correo», and answers the same whether or not the email has an account. Asking also sets an `HttpOnly` `sign-in-browser` cookie whose SHA-256 is the link's `browser`: opened in that browser, the link signs in straight away. Opened anywhere else (another device, or a mail scanner such as Outlook Safe Links that follows every link) it goes to `/admin/login?token=…`, a button that posts the token to `POST /api/users/magic-link/verify`, so following the link never spends it. Only the token's SHA-256 is stored, in Payload's `resetPasswordToken` and `resetPasswordExpiration` columns. Without `RESEND_API_KEY` the CMS logs the link.

Both set Payload's usual session cookie, which lasts 30 days (`tokenExpiration` in `src/collections/Users.ts`), which the `session` strategy reads, since Payload's own JWT strategy is off along with passwords. It reads the cookie by Payload's `csrf` rule, and only while the session the token names is still saved on the user, so logging out ends it. The verify endpoint refuses a post whose `Origin` is not `CMS_PUBLIC_URL`, so another site cannot sign a visitor in to an account of its choosing. `pnpm test` covers the refusals in `src/lib/sign-in.test.ts`, and the integration tests sign an invited account in and out through the real database.

## Admin

Navigation groups: Contenido (blog, experiences, events, FAQ, team, tags, images), Red de comités (committees, committee sites and committee pages), Ajustes (users, site settings), Marca (brand files, brand guide) and Páginas (one entry per page). Payload lists groups with collections before globals, which is why Páginas comes last. Edit views show a «Textos por idioma» panel with how many of the key texts are written in each language; it reads the last saved version. Brand the panel through `src/app/(payload)/custom.css` and the components in `src/components/`; do not restyle Payload beyond that.
