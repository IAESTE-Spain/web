# Launch checklist

This is the technical owner's checklist for taking IAESTE Spain live: what the organisation needs to provide, in what order, and the steps to bring `apps/web`, `apps/cms` and `apps/api` up on the Coolify instance described in [docs/deployment.md](deployment.md). Read that document alongside this one; the exact records, variables and commands live there.

## Part 1: what IAESTE Spain must provide

Roughly in the order it's needed. Some items block others, noted inline.

### 1. DNS access for iaeste.es

Whoever controls the `iaeste.es` registrar or DNS zone needs to add these records, pointed at the Coolify server (see [docs/deployment.md § DNS](deployment.md#dns)):

- [ ] `iaeste.es`: A record to the Coolify server
- [ ] `www.iaeste.es`: CNAME to `iaeste.es`
- [ ] `cms.iaeste.es`: A or CNAME to the Coolify server
- [ ] `api.iaeste.es`: A or CNAME to the Coolify server

Blocks: TLS issuance for all three resources, and any smoke test that hits a real hostname.

### 2. Resend domain verification (SPF, DKIM, DMARC)

The API and the CMS both send email through Resend, from the address in `EMAIL_FROM` / `CMS_EMAIL_FROM` (see deployment.md's `apps/api` and `apps/cms` variable tables). Before that address can send reliably:

- [ ] A Resend account exists for IAESTE Spain, or access to the existing one
- [ ] The sending domain is added and verified in Resend (SPF and DKIM records added to the domain's DNS)
- [ ] A DMARC record exists for the domain, at minimum `p=none` for visibility, ideally `p=quarantine` once SPF/DKIM are confirmed passing
- [ ] `RESEND_API_KEY` for that verified domain

Blocks: opt-in emails, confirmation links, broadcast sends. `apps/api` and `apps/cms` refuse to start in production without `RESEND_API_KEY` set.

### 3. The notification inbox

- [ ] An address to use for `LEADS_NOTIFY_TO`, the inbox that sees each new lead whose university has no committee (or whose committee has no email) as it comes in. Leads from a committee's university go to that committee's email in the CMS.

### 4. Logo masters

- [ ] The IAESTE emblem and wordmark, in navy and white, as vector files (SVG or EPS) if available, plus high-resolution PNG fallbacks. Needed for the favicon, the header, the footer and social preview cards.

### 5. Photo library with usage rights

- [ ] Real photos of IAESTE Spain groups, committees and internships, with confirmation that IAESTE Spain has the right to publish each one (own photos, or explicit permission from whoever took them). The site currently uses placeholder imagery; see `PRODUCT.md`'s "no usable photo library yet" note. Recommended sizes are in the marketing guide's image section.

### 6. The committee list, with contacts

For each active local committee:

- [ ] Name, city, region, founding year (if known)
- [ ] Contact email and website
- [ ] Social profiles
- [ ] Universities it covers
- [ ] Map coordinates (latitude and longitude of the main campus)

This feeds the `Committees` collection in the CMS (`apps/cms/src/collections/Committees.ts`), and a `feat/real-content` workstream may already be seeding some of it. Confirm before go-live whether that seed is current, or whether the marketing team should enter it by hand after their accounts exist.

### 7. Testimonial consent

- [ ] Written consent, on file, for every real person whose name, photo or story goes into the `Experiences` collection. The CMS refuses to publish an experience without its consent checkbox marked (`apps/cms/src/collections/Experiences.ts`, `requireConsentToPublish`), but that checkbox only records that consent exists; it doesn't collect it. Get the actual signed consent before content entry starts.

### 8. Reviewed legal texts

- [ ] A privacy policy, a cookie policy and a legal notice, reviewed and approved by whoever handles legal matters for IAESTE Spain, ready to paste into the CMS's `Legal` global (`/privacidad`, `/cookies` and `/aviso-legal` on the live site). The lead form links to the privacy policy, so this blocks turning lead capture on in production.

### 9. The marketing people who need CMS accounts

- [ ] Name and email for each person who'll edit content, with their role: `editor` (content and media) or `administrator` (also user accounts and GDPR deletions; see the marketing guide's roles section). The first account is created by seeding (step 3 of Part 2); everyone else is created from inside the CMS once that first administrator exists.

## Part 2: go-live steps

### Coolify resources

- [ ] Create three **Docker Image** resources (not source-build): `web`, `cms`, `api`, per [docs/deployment.md § Coolify resources](deployment.md#coolify-resources)
- [ ] Set each resource's image to `ghcr.io/jtayped/iaeste-spain-<app>:main`, port and health path from the table there
- [ ] Set hostnames (`iaeste.es` + `www.iaeste.es` on web, `cms.iaeste.es` on cms, `api.iaeste.es` on api), enable automatic TLS and HTTP-to-HTTPS redirects
- [ ] Turn on each resource's Coolify health check as a command, `node /app/healthcheck.mjs http://127.0.0.1:<port><health path>`, and add the retry labels (see deployment.md's intro). Leave port mappings, a custom container name and consistent container names unset, since any of them makes a deploy stop the old container before the new one starts
- [ ] Give the CMS resource a `/data/media` persistent volume and a stable `iaeste-cms` network alias
- [ ] Give the API resource a stable `iaeste-api` network alias
- [ ] Keep both databases (`iaeste_cms`, `iaeste_app`) on Coolify's managed network, not exposed publicly
- [ ] Copy each resource's authenticated deploy webhook for the matching GitHub secret (next section)

### Secrets and environment variables

Set on each Coolify resource, real values only. Never as Docker build args; see deployment.md's configuration boundary note.

- [ ] `apps/api`: `DATABASE_URL`, `API_PUBLIC_URL`, `API_ADMIN_TOKEN`, `WEB_PUBLIC_URL`, `RESEND_API_KEY`, `EMAIL_FROM`, `LEADS_NOTIFY_TO`, `CMS_INTERNAL_URL`
- [ ] `apps/cms`: `CMS_DATABASE_URL`, `CMS_PAYLOAD_SECRET` (≥32 random bytes), `CMS_PUBLIC_URL`, `CMS_MEDIA_DIR=/data/media`, `CMS_PREVIEW_SECRET`, `CMS_EMAIL_FROM`, `RESEND_API_KEY`, `WEB_PUBLIC_URL`, `WEB_INTERNAL_URL`, `WEB_REVALIDATE_SECRET`, `API_INTERNAL_URL`, `API_ADMIN_TOKEN`
- [ ] `apps/web`: `WEB_PUBLIC_URL`, `CMS_INTERNAL_URL`, `CMS_PUBLIC_URL`, `WEB_REVALIDATE_SECRET`, `CMS_PREVIEW_SECRET`, `API_INTERNAL_URL`
- [ ] `API_ADMIN_TOKEN` matches exactly between `apps/api` and `apps/cms` (the CMS's admin views call the API with it)
- [ ] `WEB_REVALIDATE_SECRET` and `CMS_PREVIEW_SECRET` each match exactly between `apps/web` and `apps/cms`
- [ ] Verify uid 1001 can create, read and delete files on the mounted `/data/media` volume before inviting editors

### GitHub Actions

- [ ] Repository secrets: `COOLIFY_TOKEN`, `COOLIFY_API_DEPLOY_WEBHOOK`, `COOLIFY_CMS_DEPLOY_WEBHOOK`, `COOLIFY_WEB_DEPLOY_WEBHOOK`
- [ ] Repository variables: `CMS_PUBLIC_URL`, `COOLIFY_API_HEALTH_URL`, `COOLIFY_CMS_HEALTH_URL`, `COOLIFY_WEB_HEALTH_URL`
- [ ] Repository setting **Settings → Actions → General → Workflow permissions** set to **Read and write permissions** (needed for `mark-deployed` to push the `deployed` tag)
- [ ] `DEPLOY_ENABLED` repository variable left unset until the DNS, secrets and Resend steps above are done; set it to `true` only when ready for the first real deploy to build and ship

### First deploy

- [ ] Push to `main` (or trigger the deploy workflow) with `DEPLOY_ENABLED=true`
- [ ] Watch `apps/api`'s logs: its entrypoint runs the Drizzle migration before starting; confirm `[migrate] database schema is current` (or the applied migration) before the listening message
- [ ] Watch `apps/cms`'s logs: its entrypoint runs `payload migrate` before Next starts; confirm the applied migration(s), or `No migrations to run`
- [ ] Confirm the deploy workflow's order held: API deployed and healthy, then CMS, then web

### Seed data and the first administrator

- [ ] Run `pnpm --filter @iaeste/cms seed` once against the production `CMS_DATABASE_URL`, with `CMS_SEED_ADMIN_EMAIL` set to the first administrator's real address. This creates that account. The site's content is already there: the CMS writes it with its migrations when it starts.
- [ ] Sign in as that account at `https://cms.iaeste.es/admin`, with Google or with the emailed link.
- [ ] Create named accounts for the rest of the marketing team (step 9 of Part 1), with the right role for each.

### Smoke tests

- [ ] `GET https://api.iaeste.es/health` returns `ok`
- [ ] `GET https://cms.iaeste.es/api/health` returns `ok`
- [ ] `GET https://iaeste.es/` loads
- [ ] Submit the lead form end to end: fill it in, receive the opt-in email, click confirm, press the button on `/confirmado`, and see the lead move to `confirmed` in **Contactos**
- [ ] Open the unsubscribe link in a broadcast sent to that lead, press the button on `/baja`, and confirm the lead moves to `unsubscribed`
- [ ] Log in to the CMS as an editor and as an administrator, and confirm each sees the right things (an editor can't delete a lead or manage users; an administrator can)
- [ ] Open **Contactos** and **Envíos**, confirm both load and the CSV export downloads
- [ ] Send yourself a test broadcast and confirm it arrives with the unsubscribe link intact
- [ ] Edit a page global, publish it, and confirm the change appears on the live site within seconds without a redeploy

### Redirect and locale checks

- [ ] `http://iaeste.es` redirects to `https://iaeste.es`
- [ ] `https://www.iaeste.es` redirects to `https://iaeste.es`
- [ ] `https://iaeste.es/` opens in Spanish whatever the browser language, `/en/...` and `/ca/...` load directly, and `/es/...` redirects to the same path without `/es` (the paths in `servedWithPrefix`, `apps/web/src/lib/seo/legacy-redirects.ts`, load in place)
- [ ] Spot-check a few translated paths resolve correctly, e.g. `/estudiantes`, `/en/students` and `/ca/estudiants` all reach the same page

### Social sharing checks

- [ ] Facebook Sharing Debugger (or LinkedIn Post Inspector) on the home page and one blog post, confirming the Open Graph image, title and description render
- [ ] Confirm the OG image is the CMS's default share image (or a page's own SEO image) and not a placeholder
- [ ] Repeat after any change to `SiteSettings`'s default SEO image, since sharing debuggers cache aggressively and may need a manual re-scrape

### Search Console and sitemap

- [ ] Add `iaeste.es` as a property in Google Search Console (domain or URL-prefix, whichever matches the DNS access available)
- [ ] Submit `https://iaeste.es/sitemap.xml` (generated automatically by `apps/web`, includes hreflang alternates for both locales)
- [ ] Confirm `robots.txt` at `https://iaeste.es/robots.txt` doesn't block anything it shouldn't

### Backup verification

- [ ] Daily backups configured for the `iaeste_cms` database and its `/data/media` volume together, with retention long enough to catch a bad migration noticed late (see deployment.md's local-verification section)
- [ ] Daily backups configured for the `iaeste_app` database (leads and broadcasts)
- [ ] One restore drill completed: restore `iaeste_cms` and `/data/media` from backup, and confirm an imported article, its cover image and an older draft version all survive
