<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# apps/web

The public site. Read the root `AGENTS.md` first.

- Every page lives under `src/app/[site]/[locale]`. URLs always carry the locale (`/es/...`, `/en/...`, `/ca/...`) and never the site; `src/proxy.ts` redirects `/`, picks the site from the `Host` header (the root host and `www` are the national site, `cocon.` is the CoCon event's one-page site, any other subdomain is a committee's) and rewrites the request under `/<site>`. Server components read the site with `currentSiteKey()` from `@/lib/sites/current`.
- Route handlers and metadata routes (`robots.ts`, `sitemap.ts`, `llms.txt`, `md`, `og`) stay at the app root, where root params do not reach them. They read the host (`@/lib/sites/request`), return nothing for a site that is not published (404, an empty sitemap, a robots file that disallows everything) and pass the site key to `absoluteUrl`/`siteOrigin`.
- A committee's site builds home, about, join and its own pages from the CMS's section blocks (`CommitteeSection` in `src/lib/content/committee.ts`). A new block needs a member there, a case in `src/lib/content/payload/sections.ts`, `src/components/committee/sections.tsx` and `src/lib/markdown/sections.ts`, and an example in the committee copy of `@iaeste/content-seed` (`committee-copy.ts`, `committee-sites.ts`), which the fixtures serve. The renderer and markdown switches are exhaustive, so TypeScript names a missing case there; the mapper switches on the CMS's block type string and drops unknown blocks, so its case and a mapper test have to be added by hand. Its own pages are the `/[slug]` route, last in `src/i18n/routing.ts`; the first segment of every other route is reserved in `reservedPageSlugs` (`@iaeste/validators/routes`), and a test keeps the two in step.
- Every new page must be added to `routeAvailability` in `src/lib/sites/routes.ts`: `all` pages exist on committee sites, `national` pages are redirected to the national origin from a committee host. No committee site is published yet (`resolveSite` in `src/lib/sites/registry.ts`).
- Use `Link`, `redirect` and friends from `@/i18n/navigation`, not from `next/link` or `next/navigation`, so the locale is kept.
- Copy lives in `messages/es.json`, `messages/en.json` and `messages/ca.json`. Add a key to every file. `es.json` is the source of the message types.
- The locale list comes from `@iaeste/validators/locale`. Do not hard-code `"es"` or `"en"` elsewhere.
- Server components by default. Add `"use client"` only for interactive pieces such as forms, maps and carousels.
- Styles come from Tailwind v4 and the tokens in `@iaeste/ui/theme.css`. Use the semantic colours (`bg-primary`, `text-muted-foreground`) rather than raw palette values.
- Sentence case everywhere. Never use `uppercase` or `text-transform: uppercase`; `src/lib/sentence-case.test.ts` fails CI if you do.
- Page copy and collections come from `@/lib/content`, bound to a site: `const content = await siteContent();` in Server Components, `contentFor(site)` in route handlers, server actions and `generateStaticParams` (which get the site from the host or their params). A committee's site sees only that committee's documents, slug lookups included; the national site sees its own documents plus the committee posts, events and experiences a national editor ticked for iaeste.es (`alsoOnNational`), and never a committee's team. A document's canonical URL is on its home site (`homeSiteOf`, `crossSiteUrl` in `@/lib/sites/links`): listings link there and `loadDetail` redirects there. Never import fixtures directly. `CONTENT_SOURCE` picks the backend: `cms` (Payload REST on `CMS_INTERNAL_URL`, the production default) or `fixtures` (the development and test default). Tests run on fixtures, except `*.server-test.ts` files: they cover server-only modules such as the Payload source, stub `fetch` and `next/headers`, and run under the `react-server` condition (`pnpm test:server`, part of `pnpm test`).
- CMS reads are cached under the CMS cache tags plus `cms` (`src/lib/content/payload/client.ts`), so `/api/revalidate` refreshes them. The build never contacts the CMS: with `cms`, `generateStaticParams` returns nothing and pages render on first request, then stay cached until their tags are revalidated (or after an hour). If the CMS is down, cached pages keep being served and uncached ones show `[locale]/error.tsx`.
- In Draft Mode the previewed document is read from the CMS draft endpoint and the layout renders the preview bar with `RefreshRouteOnSave`.
- CMS images are served through the Next.js optimiser from `CMS_PUBLIC_URL`, which must be set at build time (`next.config.ts`).
- Route names are the internal English paths in `src/i18n/routing.ts`. Use `localizedPath`/`matchPath` from `@/lib/routes` outside React, and `generatePageMetadata` from `@/lib/seo/metadata` in every page.
- Analytics (Umami) is on only when `UMAMI_URL` and `UMAMI_WEBSITE_ID` are set. Track a click with `data-track="<event>"` plus `data-track-<key>` attributes, which work in server components, or with `track()` from `@/lib/analytics` in client code. Never use Umami's `data-umami-event`: on a link it cancels the click and navigates itself, so a `Link` becomes a full page load. Add every new event to the catalog in `docs/analytics.md`, and keep personal data (names, emails, free text) out of event data.
- Changes to metadata, the sitemap, social cards, markdown routes or redirects: run `pnpm --filter @iaeste/web check:seo <base-url>` against a production build (`docs/seo.md`).
