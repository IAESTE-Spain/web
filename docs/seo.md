# SEO checks

`apps/web` publishes, for every page in every language:

- a `<title>` (`<page> · <site name>`; the home page reads `<site name> · <page>`), a meta description and a canonical URL;
- `hreflang` links for `es`, `en`, `ca` and `x-default` (the Spanish page), matching the sitemap;
- Open Graph and Twitter tags pointing at a social card from `/og/<page path>`: a 1200×630 JPEG, well under 300 KB;
- a markdown version at `<page>.md` (`/index.md` for the Spanish home page), also served for `Accept: text/markdown`, linked from the page with `<link rel="alternate" type="text/markdown">` and listed in `/llms.txt`;
- JSON-LD: `NGO` and `WebSite` on every page (the `WebSite` names the site's author as its `creator`, with the same `@id` as the Person on their own site), `Article` on posts and experiences, `Event` on events, `FAQPage` where questions are listed.

The national site's name is IAESTE España in Spanish, IAESTE Spain in English and IAESTE Espanya in Catalan, in titles, `og:site_name`, social cards and JSON-LD (`apps/web/src/lib/site-name.ts`). CoCon's site says IAESTE Spain in every language.

A page or post's search title and description (the SEO fields in the CMS) replace its own title and summary here. The site name is added to the search title, so it should not repeat it, and up to about 44 characters fit in a Google result. Collection indexes have no page in the CMS; theirs are in `apps/web/src/lib/content/listing-pages.ts`.

These files are per host. A committee's site (`lleida.iaeste.es`) publishes the same set for its own pages, with the committee's name as the site name and an `NGO` whose `parentOrganization` is the national association. A host that names a committee without a published site gets a `robots.txt` that disallows everything, an empty sitemap and 404s from `/llms.txt`, `/md/...` and `/og/...`.

Every CMS document has one home: its committee's site while that site is published, otherwise the national site. The national site lists the committee posts, events and experiences the national office ticks for iaeste.es, but links them to their home; requesting one on the national host redirects there (307, since a committee's site can be switched off). Each sitemap lists only the documents whose home it is, and a committee's sitemap leaves out the pages only the national site has.

`/sitemap.xml` lists every fixed page and every published CMS document with its alternates. `/robots.txt` points at it and keeps `/api/` and `/md/` out of the index. Old iaeste.es URLs redirect permanently (`apps/web/src/lib/seo/legacy-redirects.ts`). So does the national site's `/unete`, in every language, to `/estudiantes` (`apps/web/src/proxy.ts`): only committee sites have a join page.

## Checking a running site

```sh
pnpm --filter @iaeste/web check:seo https://iaeste.es
```

For a committee's site add `--committee`, which drops the national-only expectations (the `FAQPage` data and the old iaeste.es redirects):

```sh
pnpm --filter @iaeste/web check:seo https://lleida.iaeste.es --committee
```

The base URL defaults to `http://localhost:3000`. The script (`apps/web/scripts/check-seo.ts`) reads the sitemap and checks every page it lists against the points above: status, title, description, canonical, reciprocal `hreflang`, Open Graph and Twitter tags, JSON-LD structure, the size, type and dimensions of every social card, both markdown routes, `/llms.txt`, and every legacy redirect. It prints one line per problem and exits with 1 if any check fails. Warnings (a description shorter than 50 or longer than 170 characters, a title over 70) do not fail it.

Run it against a production build: `pnpm build`, then `pnpm --filter @iaeste/web start`, with `CONTENT_SOURCE=cms` and the CMS running, so the CMS documents are in the sitemap. Development mode renders metadata the same way but is too slow to judge performance.

The JSON-LD rules live in `apps/web/src/lib/seo/validate-json-ld.ts`. Unit tests run them against the fixture content, so a change to `json-ld.tsx` that drops a required property fails `pnpm test`.

## Lighthouse

Run Lighthouse against the same production build, on mobile and desktop:

```sh
pnpm dlx lighthouse http://localhost:3000/comites --chrome-flags="--headless=new" --only-categories=performance,accessibility,seo,best-practices
pnpm dlx lighthouse http://localhost:3000/comites --preset=desktop --chrome-flags="--headless=new" --only-categories=performance,accessibility,seo,best-practices
```

The targets are 95 or more for SEO and accessibility and 90 or more for performance on the home page, a post, an experience, the committee finder and the students page. Mobile performance varies by a few points between runs and drops when the machine is busy, so repeat a low score before acting on it.
