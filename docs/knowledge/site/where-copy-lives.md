# Where copy lives

Production reads the CMS. Development and tests read fixtures. Both start from the same content, written once in `packages/content-seed` and imported as `@iaeste/content-seed`. The CMS seed in `apps/cms/src/seed` writes it into a fresh CMS database. The web fixtures in `apps/web/src/lib/content/fixtures` serve it to the site without a CMS.

| Text                                     | Module in `packages/content-seed/src`                                                                                                     |
| ---------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| Home, about, get involved, contact       | `pages-es.ts`, `pages-en.ts`, `pages-ca.ts`                                                                                               |
| Students, companies, universities        | `audiences-es.ts`, `audiences-en.ts`, `audiences-ca.ts`                                                                                   |
| Figures per page                         | `page-parts.ts`                                                                                                                           |
| Page images, office address              | `page-slots.ts`                                                                                                                           |
| Site settings                            | `settings.ts`                                                                                                                             |
| FAQ                                      | `faq.ts` (index, companies, universities, general), `faq-students.ts`                                                                     |
| Blog posts                               | `post-seed.ts` (types, tags), `posts-programme.ts`, `posts-network.ts`, `posts.ts` (index)                                                |
| Experiences                              | `experiences.ts` (volunteers), `intern-stories.ts` with `intern-stories.json` (internships, from iaeste.org)                              |
| Committees                               | `committees.ts`, with evidence in `committees.md`                                                                                         |
| Committee sites and committee pages      | `committee-sites.ts`, `committee-pages.ts`, `committee-gallery.ts`; shape in `committee-copy.ts`                                          |
| Committee posts, events and testimonials | `committee-posts.ts`, `committee-events.ts`, `committee-experiences.ts`                                                                   |
| Images                                   | `images.ts`, plus the committee logos in `committees.ts`; the files are in `apps/web/public/images`. Every experience uses the placeholder photo; the people's own photos are kept outside the repository and put on a CMS with `experiences:import-photos` (`docs/cms-agent.md`) |
| Legal texts                              | `legal.ts` (the seed saves them as a draft)                                                                                               |
| Brand guide                              | `brand-es.ts`, `brand-en.ts`, `brand-ca.ts`, `brand-components.ts`, merged in `brand.ts`                                                  |
| Brand guide files                        | `brand-files.ts`; the files are in `apps/web/public/brand/files`                                                                          |
| Exchange steps on the home page          | `apps/web/messages/es.json`, `en.json`, `ca.json` under `Home.steps`                                                                      |
| Everything else in the UI                | `apps/web/messages/es.json`, `en.json`, `ca.json`                                                                                         |

The fixtures also hold two things the seed does not, for development only. Sample national events are in `fixtures/events.ts`, and two sample members of Lleida's team are in `fixtures/committee-examples.ts`.

## Changing starting content

- Edit the module once, in every language. Spanish is the base. The English and Catalan pages must match it slot for slot (`satisfies PageCopy`), and committee site and page copy names its images on the Spanish version only, since every language shares them.
- `apps/cms/src/seed/data.test.ts` fails if a figure differs between languages, if a translated question, story, committee post or event has a different number of paragraphs, if a committee site or page has different sections in a translation, or if a committee page's slug is one the site uses itself.
- The fixtures pick the change up on the next request. National pages, the home page, site settings, committees, committee sites and committee pages go through the mappers in `apps/web/src/lib/content/payload` as if the CMS had returned them, so development shows what a freshly seeded CMS serves. Small functions in `fixtures/` convert posts, events, experiences and questions.
- A CMS database that already has content keeps it; see below.

## Refreshing an environment

The seed only writes a page while it holds nothing but the first starter heading, and only creates missing documents. To load new copy into a database that already has the old one: drop `iaeste_cms`, recreate it, `pnpm --filter @iaeste/cms migrate`, `pnpm --filter @iaeste/cms seed`. In production, media files must be present in `CMS_MEDIA_DIR` (the seed uploads from `apps/web/public/images`). Alternatively paste the new text into the admin.

The seed creates the «Ejemplo» event and team member and the committee editor accounts, such as `lleida@example.com`, only when the host in `CMS_DATABASE_URL` is `localhost`, `127.0.0.1` or `::1`. Against any other host it skips them and logs a warning. It creates everything else as usual, Lleida's committee site included.

## Markdown routes

Every page has a `.md` twin built from the same content (`apps/web/src/lib/markdown/render.ts`), and `/llms.txt` indexes them. Figures render as `**value** label`.
