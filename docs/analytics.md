# Analytics

The public site reports to a self-hosted Umami (version 3.3) at `https://analytics.joeltaylor.business`, in the website "IAESTE España" of the team `iaeste`. One Umami website covers every host: iaeste.es and every committee site. Umami uses no cookies and stores no IP address. The privacy policy says so under "Estadísticas de uso" (`packages/content-seed/src/legal.ts`).

## How the site sends data

`apps/web` loads the tracker only when both `UMAMI_URL` (the instance origin) and `UMAMI_WEBSITE_ID` are set, and never in Draft Mode, so development, tests and CMS previews send nothing. The locale layout renders `components/analytics/analytics.tsx`, which loads `${UMAMI_URL}/script.js` with:

- `data-tag` set to the site key (`national`, `lleida`, ...). Filter or segment by tag to see one site. The tag does not change when a site moves to another domain.
- `data-performance="true"`, which fills Umami's Performance view with Core Web Vitals.
- `data-before-send="umamiBeforeSend"` (`createBeforeSend` in `apps/web/src/lib/analytics.ts`). It removes the one-time `token` that lead emails put in the confirm and unsubscribe links, and drops pageviews that only change the query string. The tracker counts every URL change as a pageview, and the committee finder rewrites `?q=` on every keystroke. The first pageview keeps its query, so `utm_*` still reach the UTM and attribution reports.

Pageviews are automatic, including client-side navigation. Custom events are sent in two ways:

- `data-track="<event>"`, plus `data-track-<key>="<value>"` for event data, on any element. A click anywhere inside it sends the event with that data, plus `href` when the click is on a link. On a `<details>` the event fires when it opens. This works in server components.
- `track(name, data)` from `@/lib/analytics`, in client code. Events sent before the tracker has loaded wait in a queue.

Clicks on `mailto:` links and on links to another host are tracked without any attribute (`email-click`, `outbound-click`).

Do not use Umami's own `data-umami-event` attribute. On a link it cancels the click and navigates once the event is sent, which turns a Next.js `Link` into a full page load.

Event data never holds personal data: no names, email addresses or free text typed into the lead form.

## Events

| Event | Sent when | Data |
| --- | --- | --- |
| `lead-form-start` | First focus inside the lead form | |
| `lead-form-invalid` | The browser-side check stops a submission | `fields` (comma-separated field names) |
| `lead-submit` | A submission passes the browser-side check | `interest`, `university` (the selected value, `other` when not listed), `newsletter` |
| `lead-sent` | The API accepted the lead | same as `lead-submit` |
| `lead-error` | The server rejected the submission | `fields`, or `form` for a problem with the whole submission (rate limit, API down) |
| `newsletter-confirmed` | The confirm page shows a successful confirmation | `result` |
| `newsletter-confirm-failed` | The confirm page shows any other outcome | `result` (`expired`, `invalid`, `error`) |
| `newsletter-unsubscribed` | The unsubscribe page shows an outcome | `result` |
| `finder-search` | The finder's search text stops changing for a second | `query`, `results` (committees shown; 0 means there is demand where there is no committee) |
| `finder-region` | The finder's region filter changes | `region` |
| `finder-view` | The finder switches between list and map | `view` |
| `finder-select` | A committee is picked on the map or with "show on map" | `committee` |
| `map-error` | A map fails to load | `map` (`finder`, `experiences`) |
| `experiences-filter` | A country is picked on the experiences page | `country` |
| `certificate-print` | "Save as PDF" is clicked on the certificate page | `committee` (slug, `national` for IAESTE Spain) |
| `post-download` | "Download PNG" is clicked on the post studio page | `template` (`experience`, `testimonial`, `offer`, `event`), `format` (`feed`, `story`), `background` (`photo`, `navy`, `blue`, `green`, `upload`) |
| `logo-download` | A logo's SVG or PNG download is clicked on the logos page | `committee` (`national` for IAESTE Spain; `international`, `tagline`, `emblem`, `full-name` for IAESTE international's logos), `layout` (`horizontal`, `vertical`), `colour` (`navy`, `white`), `format` (`svg`, `png`, `eps`) |
| `logo-generator-download` | A logo made in the logo generator is downloaded | `layout` (`horizontal`, `vertical`), `colour` (`navy`, `white`), `format` (`svg`, `png`), `frame` (`none`, `background`, `square`), `custom` (whether custom text settings were used). Never the name. |
| `brand-file` | A file is downloaded from the brand page | `file` (its file name in the CMS) |
| `cta-click` | A call to action is clicked | `place` (`header`, `mobile-menu`, `hero`, `cta-band`, `audiences`, `exchange`, `network`, `page`, `committee-page`, `committee-block`, `committees`, `get-involved`, `missing-city`), `href` |
| `locale-switch` | The language switcher is used | `to` |
| `menu-open` | The mobile menu opens | |
| `faq-open` | An FAQ answer is opened | `question` |
| `event-register` | An event's registration link is clicked | `event` (slug) |
| `email-click` | Any `mailto:` link | `to` |
| `outbound-click` | Any link to another host, committee sites included | `host`, `url` |
| `not-found` | A 404 page is shown | |
| `page-error` | The error page is shown | `digest` |

When you add an event, add it here. If you rename one, update the goals, funnels and cohorts that use it in Umami as well.

## What is set up in Umami

Saved in the website, visible to every member of the `iaeste` team:

- Goals: Formulario enviado (`lead-sent`), Newsletter confirmada (`newsletter-confirmed`), Clic en un email (`email-click`), Inscripción a un evento (`event-register`), Comité elegido en el buscador (`finder-select`).
- Funnels:
  - Formulario de contacto: `lead-form-start` → `lead-submit` → `lead-sent`, within 60 minutes.
  - Newsletter: alta confirmada: `lead-sent` → `newsletter-confirmed`, within 7 days. It undercounts: when the email is opened in another browser or app, Umami sees a different visitor.
  - Buscador de comités: `finder-search` → `finder-select` → `email-click`, within 30 minutes.
  - Estudiantes → formulario and Empresas → email, one per language. A funnel step matches a single path, and each language has its own.
- Segments: Web nacional and one per committee site (tag), Español, English and Català (path starts with `/es`, `/en`, `/ca`), Móvil.
- Cohorts (last 30 days): visitors who sent the form, used the finder, or confirmed the newsletter.
- Board "IAESTE España: resumen": visits, goals, the form and finder funnels, hosts, events, pages, referrers, UTM sources and countries.

Some reports are worked out when they are opened, with no saved setup:

- Journeys: the paths visitors take. Set the end step to `lead-sent` to see what leads to a form submission.
- Retention: returning visitors by month.
- UTM: campaign parameters on landing pages.
- Attribution: pick model first-click or last-click, type event, step `lead-sent`.
- Breakdown: for example hostname × event, or tag × path.

When a new committee site goes live, add a segment for it under Segments: filter tag equals the committee key.

## Excluding your own visits

Run this in the browser console on each host you use:

```js
localStorage.setItem("umami.disabled", "1");
```

To count your visits again, run `localStorage.removeItem("umami.disabled")`. Any value turns tracking off, `"0"` included.

## Not tracked

- The static 500 page, which is rendered outside the layout.
- Session replays and heatmaps: they would record what people type into the lead form, and would need consent.
- Email opens: tracking pixels in emails need consent in the EU.
