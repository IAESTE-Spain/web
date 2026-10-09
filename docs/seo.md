# SEO checks

`apps/web` publishes, for every page in every language:

- a `<title>` (`<page> · IAESTE Spain`; the home page reads `IAESTE Spain · <headline>`), a meta description and a canonical URL;
- `hreflang` links for `es`, `en`, `ca` and `x-default` (the Spanish page), matching the sitemap;
- Open Graph and Twitter tags pointing at a social card from `/og/<page path>`: a 1200×630 JPEG, well under 300 KB;
- a markdown version at `<page>.md`, also served for `Accept: text/markdown`, linked from the page with `<link rel="alternate" type="text/markdown">` and listed in `/llms.txt`;
- JSON-LD: `NGO` on every page, `Article` on posts and experiences, `Event` on events, `FAQPage` where questions are listed.

These files are per host: the national site serves them as described here, and a host that names a committee without a published site gets a `robots.txt` that disallows everything, an empty sitemap and 404s from `/llms.txt`, `/md/...` and `/og/...`.

`/sitemap.xml` lists every fixed page and every published CMS document with its alternates. `/robots.txt` points at it and keeps `/api/` and `/md/` out of the index. Old iaeste.es URLs redirect permanently (`apps/web/src/lib/seo/legacy-redirects.ts`).

## Checking a running site

```sh
pnpm --filter @iaeste/web check:seo https://iaeste.es
```

The base URL defaults to `http://localhost:3000`. The script (`apps/web/scripts/check-seo.ts`) reads the sitemap and checks every page it lists against the points above: status, title, description, canonical, reciprocal `hreflang`, Open Graph and Twitter tags, JSON-LD structure, the size, type and dimensions of every social card, both markdown routes, `/llms.txt`, and every legacy redirect. It prints one line per problem and exits with 1 if any check fails. Warnings (a description shorter than 50 or longer than 170 characters, a title over 70) do not fail it.

Run it against a production build: `pnpm build`, then `pnpm --filter @iaeste/web start`, with `CONTENT_SOURCE=cms` and the CMS running, so the CMS documents are in the sitemap. Development mode renders metadata the same way but is too slow to judge performance.

The JSON-LD rules live in `apps/web/src/lib/seo/validate-json-ld.ts`. Unit tests run them against the fixture content, so a change to `json-ld.tsx` that drops a required property fails `pnpm test`.

## Lighthouse

Run Lighthouse against the same production build, on mobile and desktop:

```sh
pnpm dlx lighthouse http://localhost:3000/es/comites --chrome-flags="--headless=new" --only-categories=performance,accessibility,seo,best-practices
pnpm dlx lighthouse http://localhost:3000/es/comites --preset=desktop --chrome-flags="--headless=new" --only-categories=performance,accessibility,seo,best-practices
```

The targets are 95 or more for SEO and accessibility and 90 or more for performance on the home page, a post, an experience, the committee finder and the students page. Mobile performance varies by a few points between runs and drops when the machine is busy, so repeat a low score before acting on it.
