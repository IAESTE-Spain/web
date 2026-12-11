# Where copy lives

Production reads the CMS. Development and tests read fixtures. Both hold the same content, written once in `packages/content-seed` and imported as `@iaeste/content-seed`. The CMS gets it through content migrations in `apps/cms/src/migrations`, which every environment runs on deploy. The web fixtures in `apps/web/src/lib/content/fixtures` serve it to the site without a CMS.

| Text                                     | Module in `packages/content-seed/src`                                                                                                                                                                                                                                             |
| ---------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Home, about, get involved, contact       | `pages-es.ts`, `pages-en.ts`, `pages-ca.ts`                                                                                                                                                                                                                                       |
| Students, companies, universities        | `audiences-es.ts`, `audiences-en.ts`, `audiences-ca.ts`                                                                                                                                                                                                                           |
| Search titles and descriptions           | `seo` in each page and post's own module; for the collection indexes, `apps/web/src/lib/content/listing-pages.ts` |
| Figures per page                         | `page-parts.ts`                                                                                                                                                                                                                                                                   |
| Page images, office address              | `page-slots.ts`                                                                                                                                                                                                                                                                   |
| Site settings                            | `settings.ts`                                                                                                                                                                                                                                                                     |
| FAQ                                      | `faq.ts` (index, companies, universities, general), `faq-students.ts`                                                                                                                                                                                                             |
| Blog posts                               | `post-seed.ts` (types, tags), `posts-programme.ts`, `posts-network.ts`, `posts-comparison.ts`, `posts.ts` (index)                                                                                                                                                                                        |
| Experiences                              | `experiences.ts` (volunteers), `intern-stories.ts` with `intern-stories.json` (internships, from iaeste.org)                                                                                                                                                                      |
| Committees                               | `committees.ts`, with evidence in `committees.md`                                                                                                                                                                                                                                 |
| Committee sites and committee pages      | `committee-sites.ts`, `committee-pages.ts`, `committee-gallery.ts`; shape in `committee-copy.ts`                                                                                                                                                                                  |
| Committee posts, events and testimonials | `committee-posts.ts`, `committee-events.ts`, `committee-experiences.ts`                                                                                                                                                                                                           |
| Images                                   | `images.ts`, plus the committee logos in `committees.ts`; the files are in `apps/web/public/images`. Every experience uses the placeholder photo; the people's own photos are kept outside the repository and put on a CMS with `experiences:import-photos` (`docs/cms-agent.md`) |
| Legal texts                              | `legal.ts` (the seed saves them as a draft)                                                                                                                                                                                                                                       |
| Brand guide                              | `brand-es.ts`, `brand-en.ts`, `brand-ca.ts`, `brand-components.ts`, merged in `brand.ts`                                                                                                                                                                                          |
| Brand guide files                        | `brand-files.ts`; the files are in `apps/web/public/brand/files`                                                                                                                                                                                                                  |
| CoCon                                    | `cocon.ts`, `cocon-en.ts`, `cocon-ca.ts`, `cocon-team.ts`, `cocon-policies.ts`                                                                                                                                                                                                                     |
| Exchange steps on the home page          | `apps/web/messages/es.json`, `en.json`, `ca.json` under `Home.steps`                                                                                                                                                                                                              |
| Everything else in the UI                | `apps/web/messages/es.json`, `en.json`, `ca.json`                                                                                                                                                                                                                                 |

The fixtures also hold two things the seed does not, for development only. Sample national events are in `fixtures/events.ts`, and two sample members of Lleida's team are in `fixtures/committee-examples.ts`.

## Changing starting content

- Edit the module once, in every language. Spanish is the base. The English and Catalan pages must match it slot for slot (`satisfies PageCopy`), and committee site and page copy names its images on the Spanish version only, since every language shares them.
- `apps/cms/src/seed/data.test.ts` fails if a figure differs between languages, if a translated question, story, committee post or event has a different number of paragraphs, if a committee site or page has different sections in a translation, or if a committee page's slug is one the site uses itself.
- The fixtures pick the change up on the next request. National pages, the home page, site settings, committees, committee sites and committee pages go through the mappers in `apps/web/src/lib/content/payload` as if the CMS had returned them, so development shows what the CMS serves. Small functions in `fixtures/` convert posts, events, experiences and questions.
- Write the content migration that takes the change to every CMS: `pnpm --filter @iaeste/cms content:create <name>`, with `CMS_TEST_DATABASE_URL` set to a throwaway database on this machine. Commit the two files it writes. See below.

## Content migrations

A content migration is a file in `apps/cms/src/migrations` named `<date>_<time>_content_<name>.ts`, with its changes in `migrations/content/<same name>.json`. `pnpm migrate` runs it with the schema migrations, in order, and so does the CMS container when it starts. Nobody fills content in by hand after a deploy.

`content:create` builds two databases one after the other: one by running every migration, the other by running the schema migrations and writing `@iaeste/content-seed` into it (`apps/cms/src/seed/starting-content.ts`). The migration it writes is the difference: documents to create, fields to change and documents to delete, each field with the value it holds now and the value it gets. The code is in `apps/cms/src/content`.

A migration never overwrites an editor. It changes a field only while the field still holds the value the migration was written against, and deletes a document only while it is exactly as the migrations left it. Anything else was edited in the CMS: the change is skipped and the CMS logs a warning naming the field. Changes to a page an editor has unpublished changes in are saved into that draft, so they go live when the editor publishes.

The first content migration, `content_starting_content`, holds the whole starting content and applies like any other: on a database that already has content it creates only the documents whose key is free and fills only empty fields, so what editors wrote stays. When `content:create` writes a migration against a database with no content at all (no content documents and no global anyone has saved), it marks it to apply only into such a database; that happens only when the content migrations are squashed into a new starting migration.

CI checks all of it, and so do these tests:

- `pnpm --filter @iaeste/cms content:check` fails when a database built by the migrations differs from `@iaeste/content-seed`, which is what happens when content-seed changes without a content migration.
- `apps/cms/src/content/migrations.test.ts` fails when a content migration's source is not the generated one, when a schema migration calls Payload's Local API, or when a data file has no migration.
- CI fails when a pull request edits a migration that is already merged, since production would never run the edit.
- `apps/cms/src/content/collections.test.ts` fails when a collection is neither content nor listed as not content.

An image or brand file a content migration creates is uploaded from `apps/web/public/images` or `apps/web/public/brand/files`, which the CMS image copies in. Delete one only once no migration creates it.

## Development examples

`pnpm --filter @iaeste/cms seed` creates the first administrator and, only when the host in `CMS_DATABASE_URL` is `localhost`, `127.0.0.1` or `::1`, the «Ejemplo» event and team member and the committee editor accounts, such as `lleida@example.com`. Against any other host it skips the examples and logs a warning.

## Markdown routes

Every page has a `.md` twin built from the same content (`apps/web/src/lib/markdown/render.ts`), and `/llms.txt` indexes them. Figures render as `**value** label`.
