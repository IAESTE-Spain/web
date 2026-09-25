# Where copy lives

Production reads the CMS. Development and tests read fixtures. The seed data is the truth; the fixtures mirror it.

| Text                               | Seed (truth)                                                                               | Fixture (mirror)                                                                 |
| ---------------------------------- | ------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------- |
| Home, about, get involved, contact | `apps/cms/src/seed/data/pages-es.ts`, `pages-en.ts`                                        | `apps/web/src/lib/content/fixtures/site.ts` (home), `pages-es.ts`, `pages-en.ts` |
| Students, companies, universities  | `audiences-es.ts`, `audiences-en.ts`                                                       | `pages-es.ts`, `pages-en.ts`                                                     |
| Figures per page                   | `page-parts.ts`                                                                            | `site.ts` (home strip)                                                           |
| FAQ                                | `faq.ts` (index, companies, universities, general), `faq-students.ts`                      | `faq-data.ts`, `faq-students.ts`, byte-identical copies; `faqs.ts` converts      |
| Blog posts                         | `post-seed.ts` (types, tags), `posts-programme.ts`, `posts-network.ts`, `posts.ts` (index) | Same three data files copied; `posts.ts` converts                                |
| Experiences                        | `experiences.ts`                                                                           | `experiences.ts`                                                                 |
| Site settings, office              | `settings.ts`; office block in `apps/cms/src/seed/globals.ts`                              | `site.ts`                                                                        |
| Committees                         | `committees.ts` with evidence in `committees.md`                                           | `committees.ts`                                                                  |
| Legal texts                        | `legal.ts` (draft only)                                                                    | `pages-es.ts` privacy stub                                                       |
| Exchange steps on the home page    | `apps/web/messages/es.json`, `en.json` under `Home.steps`                                  | Same file                                                                        |
| Everything else in the UI          | `messages/es.json`, `en.json`                                                              |                                                                                  |

## Keeping the two copies in step

- Post and FAQ data files are identical between seed and fixtures except for import paths; copy them over after editing (`cp` the file and fix the one import line).
- Page copy has different shapes (CMS slots versus fixture sections), so edit both by hand.
- `apps/cms/src/seed/data/data.test.ts` fails if a figure differs between Spanish and English.

## Refreshing an environment

The seed only writes a page while it holds nothing but the first starter heading, and only creates missing documents. To load new copy into a database that already has the old one: drop `iaeste_cms`, recreate it, `pnpm --filter @iaeste/cms migrate`, `pnpm --filter @iaeste/cms seed`. In production, media files must be present in `CMS_MEDIA_DIR` (the seed uploads from `apps/web/public/images`). Alternatively paste the new text into the admin.

## Markdown routes

Every page has a `.md` twin built from the same content (`apps/web/src/lib/markdown/render.ts`), and `/llms.txt` indexes them. Figures render as `**value** label`.
