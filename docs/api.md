# API contract

`apps/api` serves two audiences. The public site posts the lead form and people follow links from emails. The CMS server calls `/v1/admin/*` to power the leads and broadcasts views.

Types come from the routes. `createApiClient(baseUrl)` from `@iaeste/api-client` gives typed request and response bodies for every endpoint below, including the error bodies per status code. Schemas and record types live in `@iaeste/validators` (`lead`, `lead-admin`, `broadcast`, `query`).

Every 400 has the same body:

```json
{ "error": "invalid_request", "issues": [{ "path": ["email"], "message": "..." }] }
```

Timestamps are ISO 8601 strings in UTC.

## Public endpoints

| Method and path                  | Does                                                                                   | Answers                                                                                   |
| -------------------------------- | -------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| `POST /v1/leads`                 | Stores or updates the lead, sends the opt-in if it asks for the newsletter, tells the lead's committee or `LEADS_NOTIFY_TO`. | `202 { status: "accepted" }`, `400`, `429 { error: "rate_limited", retryAfterSeconds }`, `502 { error: "email_failed" }` |
| `POST /v1/leads/confirm?token=`  | Confirms the lead. Called by the site's confirmation page.                             | `200 { status: "confirmed", locale }`, `404 { error: "invalid", locale? }`, `410 { error: "expired", locale }` |
| `GET /v1/leads/confirm?token=`   | Changes nothing.                                                                       | `303` to the site's confirmation page, see below                                          |
| `POST /v1/unsubscribe?token=`    | Unsubscribes. RFC 8058 one-click: this is the URL in `List-Unsubscribe`. The site's unsubscribe page calls it too. | `200 { status: "unsubscribed" }`, `404 { error: "invalid_token" }`                         |
| `GET /v1/unsubscribe?token=`     | Changes nothing.                                                                       | `303` to the site's unsubscribe page, see below                                           |

`POST /v1/leads` takes `leadFormSchema`. Every lead has a `name`, an `email`, a `locale`, `privacy: true` (the privacy policy accepted) and an `interest`, which decides the rest:

| `interest`                    | Also required             | Optional          |
| ----------------------------- | ------------------------- | ----------------- |
| `join_committee`, `go_abroad` | `university`              | `degree`, `phone`, `phoneCountry`, `message` |
| `company`, `university`       | `organisation`, `message` | `committee`       |
| `contact`                     | `message`                 | `organisation`    |

`committee` is the slug of the local committee whose site the form is on. The lead goes to that committee when it is active, otherwise to the national inbox.

`phone` is read as dialled from `phoneCountry`, an ISO code (`ES` when absent or unknown), unless it starts with `+` or `00`. It must be a number that exists in that country's numbering plan, checked offline with libphonenumber, and is stored in international form, e.g. `+34 612 34 56 78`; `phoneCountry` is not stored.

It answers 202 for a new address, a pending one and a confirmed one alike, so the form cannot reveal who is on the list. A filled `website` honeypot also gets 202 and nothing is stored. The per-IP limit is 60 submissions per 15 minutes, sized for a lecture hall behind one university address.

When the address already exists and the submission has `newsletter: true`:

- `pending`: details are updated and the opt-in is sent again with a new link, unless the last submission was under a minute ago and its opt-in went out.
- `confirmed`: nothing stored changes and no opt-in is sent, because anyone can submit any address. The committee of the submitted university, or `LEADS_NOTIFY_TO`, gets a "Contacto actualizado" email with the submitted details, at most once a minute per address.
- `unsubscribed` or `not_subscribed`: the lead goes back to `pending` and gets a new opt-in. Submitting the form is fresh consent.

`newsletter` is the form's newsletter box, false when left out. Without it no opt-in email is sent. A new address is stored `not_subscribed`, with a null `consentAt`, and the team is told about it as usual. A known address is left exactly as it is, whatever its status: status, details, consent and links. Anyone can submit any address, so the form cannot rewrite someone's details. The team gets a "Contacto actualizado" email with the submitted details instead, at most once a minute per address.

### Committees

A student's `university` is the name the person picked from the form's list or typed in. The API matches it against the `name` and `shortName` of every university of the active committees in the CMS (`GET {CMS_INTERNAL_URL}/api/committees`, cached for five minutes), ignoring case, accents and punctuation, and stores the committee's slug in `committee`. The match is made when the form is submitted and is not revisited.

The team notification goes to the committee's `email` and only there. A lead that is not a student, whose university no committee lists, or whose committee has no email, goes to `LEADS_NOTIFY_TO`. The CMS refuses to list one university on two committees; if two still match, the API logs a warning and treats the lead as having no committee rather than pick one. If the CMS cannot be read, the API logs the error and keeps using the last list it read for another five minutes. With no list yet, it treats the lead as having no committee and does not ask the CMS again for 30 seconds.

### Pages the site must provide

The links in emails open these pages with a `token` query parameter: the opt-in email links to the confirmation page, and a broadcast's footer to the unsubscribe page, both in the recipient's language. Opening one changes nothing, because university and company mail gateways open every link in a message they deliver. The page shows a button; pressing it makes the site call the matching `POST` above, server to server, and reload the page with `result` in place of `token`.

`GET /v1/leads/confirm` and `GET /v1/unsubscribe` redirect to the same pages with the same `token`, in the language of the lead the token belongs to, or `es` when it matches nobody. They only read.

| Page         | `es`             | `en`               | `ca`            | `result` values                            |
| ------------ | ---------------- | ------------------ | --------------- | ------------------------------------------ |
| Confirmation | `/confirmado`    | `/en/confirmed`    | `/ca/confirmat` | `confirmed`, `expired`, `invalid`, `error` |
| Unsubscribe  | `/baja`          | `/en/unsubscribed` | `/ca/baixa`     | `unsubscribed`, `invalid`, `error`         |

`error` means the site could not reach the API. Opt-in links expire after 7 days. An expired link means filling in the form again.

## Admin endpoints

All of them require `Authorization: Bearer <API_ADMIN_TOKEN>`. A missing or wrong token gets `401 { error: "unauthorized" }`. The API compares the token in constant time and does no further authorisation: the CMS checks the editor's role before it calls.

### Filters

Leads, the CSV export and broadcast audiences share `leadFiltersSchema`. Every field is optional. In a query string, repeat a key for several values (`?status=pending&status=confirmed`). In JSON, send an array or a single value.

| Field                      | Matches                                                                   |
| -------------------------- | ------------------------------------------------------------------------- |
| `status`                   | `pending`, `confirmed`, `unsubscribed`, `not_subscribed`. Not allowed on broadcasts.        |
| `interest`                 | `go_abroad`, `join_committee`, `company`, `university`, `contact`                                  |
| `studyYear`                | `1` to `6`, `master`, `phd`, `graduated`. The form does not ask for it.                                  |
| `locale`                   | `es`, `en`, `ca`                                                          |
| `committee`                | Committee slug, or `none` for leads without a committee                   |
| `university`, `degree`     | Substring, ignoring case                                                  |
| `q`                        | Substring of name or email                                                |
| `createdFrom`, `createdTo` | `YYYY-MM-DD`, both inclusive, UTC days                                    |

Lists take `page` (from 1) and `pageSize` (1 to 200, default 50) and answer `{ items, total, page, pageSize }`.

### Leads

| Method and path                            | Body or query                                    | Answers                                             |
| ------------------------------------------ | ------------------------------------------------ | --------------------------------------------------- |
| `GET /v1/admin/leads`                      | filters, `page`, `pageSize`                      | `200 Page<LeadRecord>`, newest first                |
| `GET /v1/admin/leads/export.csv`           | filters                                          | `200 text/csv` (UTF-8 with BOM, up to 50,000 rows)  |
| `GET /v1/admin/leads/uncovered-universities` | optional `status`                              | `200 { items: UncoveredUniversity[] }`              |
| `GET /v1/admin/leads/monthly`              |                                                  | `200 { items: MonthlyLeads[] }`                     |
| `GET /v1/admin/leads/:id`                  |                                                  | `200 LeadRecord`, `404`                             |
| `PATCH /v1/admin/leads/:id`                | `{ joined: boolean }`                            | `200 LeadRecord`, `404`                             |
| `DELETE /v1/admin/leads/:id`               |                                                  | `204`, `404`. Erases the lead and its send log.     |

`LeadRecord` has `id, email, name, university, organisation, committee, degree, studyYear, phone, message, interest, locale, utmSource, utmMedium, utmCampaign, status, consentAt, consentIp, confirmedAt, unsubscribedAt, joinedAt, createdAt, updatedAt`. `committee` is a slug or null; `consentAt` is null for a lead that has never asked for the newsletter. `university`, `organisation`, `degree`, `studyYear`, `phone` and `message` are null when the lead did not give them. Tokens never leave the API.

The API does no per-committee authorisation. The CMS shows a committee editor only their committee's leads by sending `committee=<slug>` with every list and export, and by checking `committee` on a single lead.

`joinedAt` is when the team marked the person as a committee member, or null.

`monthly` covers the last twelve months that have leads, newest first. Each item is `{ month, withCommittee, withoutCommittee, companies, joined }`, with `month` as `YYYY-MM` in Spanish time. The first two count students by whether their university has a committee, and `joined` the month's leads since marked as members.

`uncovered-universities` groups the student leads without a committee by university, ignoring case and accents. Each item is `{ university, leads, confirmed, latestAt }`, most leads first. `university` is the spelling most people used.

### Broadcasts

A broadcast is a draft until it is sent. The body is markdown, where a single line break stays a line break. Subject and body may use `{{name}}` and `{{university}}`. Any other placeholder is a 400 when the draft is saved, and a draft stored with one is refused when it is sent. Values are escaped before the markdown is rendered, so a name cannot add formatting or HTML.

| Method and path                               | Body or query                                   | Answers                                                           |
| --------------------------------------------- | ----------------------------------------------- | ----------------------------------------------------------------- |
| `GET /v1/admin/broadcasts`                    | `page`, `pageSize`                              | `200 Page<BroadcastRecord>`, newest first                         |
| `POST /v1/admin/broadcasts`                   | `{ subject, body, filters? }`                   | `201 BroadcastRecord`                                             |
| `GET /v1/admin/broadcasts/:id`                |                                                 | `200 BroadcastRecord`, `404`                                      |
| `PATCH /v1/admin/broadcasts/:id`              | any of `{ subject, body, filters }`             | `200 BroadcastRecord`, `404`, `409 { error: "not_draft" }`        |
| `DELETE /v1/admin/broadcasts/:id`             |                                                 | `204`, `404`, `409 { error: "not_draft" }`                        |
| `POST /v1/admin/broadcasts/audience`          | `{ filters }`                                   | `200 { recipients: number }`, confirmed leads only                |
| `POST /v1/admin/broadcasts/preview`           | `{ subject, body, locale? }`                    | `200 { subject, html, text }` with sample values                  |
| `POST /v1/admin/broadcasts/:id/test`          | `{ to, locale? }`                               | `200 { status: "sent", messageId }`, `404`, `502 { error: "email_failed", detail }` |
| `POST /v1/admin/broadcasts/:id/send`          | `{ expectedRecipients }`                        | see below                                                         |
| `GET /v1/admin/broadcasts/:id/recipients`     | `page`, `pageSize`                              | `200 Page<BroadcastRecipientRecord>`, `404`                       |

`BroadcastRecord` is `{ id, subject, body, filters, status, stats, lastError, createdAt, updatedAt, sendStartedAt, sentAt }`. `status` is `draft`, `sending`, `sent` or `failed`. `stats` is `{ recipients, queued, sent, failed, skipped }`.

`BroadcastRecipientRecord` is `{ id, leadId, email, status, providerMessageId, error, sentAt }`, with `status` one of `queued`, `sent`, `failed`, `skipped`.

The preview renders the same template the send uses, so the HTML can go straight into a sandboxed iframe. The test send goes to whatever `to` says. The CMS should pass the signed-in editor's address rather than a free-text field.

### Sending

`POST /v1/admin/broadcasts/:id/send` with `{ "expectedRecipients": n }`, where `n` is the count the editor confirmed from `/audience`.

1. The stored draft is checked against what sending supports: its `filters` against `broadcastFiltersSchema` with no unknown keys, and its subject and body for unknown placeholders. A draft saved with a filter or placeholder the API does not have answers `409 { error: "unsupported_draft", filters, placeholders }`, naming the offenders, and nothing is sent. Saving the draft again replaces its filters.
2. If the audience no longer has `n` people: `409 { error: "recipient_count_changed", expected, actual }`. Nothing is sent.
3. The API marks the broadcast `sending` and copies the matching confirmed leads into the send log.
4. It sends one message per person through Resend's batch endpoint, 100 per request, each with `List-Unsubscribe` (`POST /v1/unsubscribe` on `API_PUBLIC_URL`), `List-Unsubscribe-Post: List-Unsubscribe=One-Click` and a footer link to the site's unsubscribe page. Every log row records the provider's message id or its error. A lead who unsubscribed after step 3 is `skipped`. When a whole request fails, after retries, its rows stay `queued` and the send stops with an error once the other requests of that round are done.
5. It answers `200 BroadcastRecord` with status `sent`. Individual failures show in `stats.failed` and in the recipients log.

The call is synchronous. A few hundred recipients take a few seconds.

Calling it again is safe:

- On a `sent` broadcast: `409 { error: "already_sent", broadcast }`.
- While another call is sending: `409 { error: "send_in_progress", broadcast }`.
- If sending stopped on an error, the broadcast is `failed` with `lastError` set, and the call answered `502 { error: "send_failed", detail, broadcast }`. Calling send again resumes with the rows still queued, and copies the audience first if it stopped before step 3 finished. People already sent to are not sent to again.
- A broadcast stuck in `sending` with no change to its `updatedAt` for 10 minutes (a crashed process) can be resumed the same way. `STALE_SEND_MS` in `@iaeste/validators/broadcast` holds the limit.
