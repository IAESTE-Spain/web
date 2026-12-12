import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";

import { leadStatuses } from "@iaeste/validators/lead-admin";

import {
  createTestApp,
  LLEIDA_EMAIL,
  NOTIFY_TO,
  postJson,
  tokenFromEmail,
  validLead,
  WEB_URL,
} from "../test-support/app";

let t = createTestApp();
beforeEach(() => {
  t = createTestApp();
});

const submit = (body: unknown = validLead, headers = {}) =>
  t.app.request(postJson("/v1/leads", body, headers));

function onlyLead() {
  const leads = [...t.store.leads.values()];
  assert.equal(leads.length, 1);
  const [lead] = leads;
  assert.ok(lead);
  return lead;
}

describe("POST /v1/leads", () => {
  it("stores a pending lead, sends the opt-in and tells the team", async () => {
    const res = await submit(validLead, {
      "x-forwarded-for": "10.0.0.1, 203.0.113.9",
    });

    assert.equal(res.status, 202);
    assert.deepEqual(await res.json(), { status: "accepted" });

    const lead = onlyLead();
    assert.equal(lead.status, "pending");
    assert.equal(lead.email, "ana@example.com");
    assert.equal(lead.universityKey, "universitat-politecnica-de-valencia");
    assert.equal(lead.committee, "valencia");
    assert.deepEqual(lead.consentAt, t.clock.now());
    assert.equal(lead.consentIp, "203.0.113.9");
    assert.ok(lead.confirmTokenHash);

    const [optIn, notice] = t.email.outbox;
    assert.equal(optIn?.to, "ana@example.com");
    assert.match(optIn.subject, /Confirma tu correo/);
    assert.equal(notice?.to, NOTIFY_TO, "Valencia has no email");
    assert.equal(notice.replyTo, "ana@example.com");
    assert.match(notice.subject, /Nuevo contacto: Ana García/);
  });

  it("tells only the committee about a lead from its university", async () => {
    await submit({ ...validLead, university: "udl" });

    assert.equal(onlyLead().committee, "lleida");
    assert.deepEqual(
      t.email.outbox.map((message) => message.to),
      ["ana@example.com", LLEIDA_EMAIL],
    );
  });

  it("tells the national inbox about a university without a committee", async () => {
    await submit({ ...validLead, university: "Universidad de Soria " });

    const lead = onlyLead();
    assert.equal(lead.university, "Universidad de Soria");
    assert.equal(lead.universityKey, "universidad-de-soria");
    assert.equal(lead.committee, null);
    assert.equal(t.email.outbox[1]?.to, NOTIFY_TO);
  });

  it("stores a lead without the newsletter and sends no opt-in", async () => {
    await submit({
      ...validLead,
      newsletter: false,
      phone: "+34 600 000 000",
      message: "¿Puedo empezar en febrero?",
    });

    const lead = onlyLead();
    assert.equal(lead.status, "not_subscribed");
    assert.equal(lead.phone, "+34 600 00 00 00");
    assert.equal(lead.message, "¿Puedo empezar en febrero?");
    assert.equal(lead.consentAt, null);
    assert.equal(lead.confirmTokenHash, null);
    assert.equal(lead.unsubscribedAt, null);
    const [notice, ...rest] = t.email.outbox;
    assert.equal(notice?.to, NOTIFY_TO);
    assert.match(notice.text ?? "", /No la ha pedido/);
    assert.equal(rest.length, 0);
  });

  it("sends a company's message to the national inbox", async () => {
    const res = await submit({
      name: "Marta",
      email: "marta@example.com",
      interest: "company",
      organisation: "Universitat de Lleida",
      message: "Queremos acoger a alguien.",
      locale: "es",
      privacy: true,
    });

    assert.equal(res.status, 202);
    const lead = onlyLead();
    assert.equal(lead.organisation, "Universitat de Lleida");
    assert.equal(lead.message, "Queremos acoger a alguien.");
    assert.equal(lead.university, null);
    assert.equal(lead.universityKey, null);
    assert.equal(lead.committee, null);
    assert.deepEqual(
      t.email.outbox.map((message) => message.to),
      [NOTIFY_TO],
    );
  });

  it("sends a company's message from a committee's site to that committee", async () => {
    const company = {
      name: "Marta",
      email: "marta@example.com",
      interest: "company",
      organisation: "Factory Data",
      message: "Queremos acoger a alguien.",
      locale: "es",
      privacy: true,
    };
    await submit({ ...company, committee: "lleida" });

    assert.equal(onlyLead().committee, "lleida");
    assert.deepEqual(
      t.email.outbox.map((message) => message.to),
      [LLEIDA_EMAIL],
    );

    t = createTestApp();
    await submit({ ...company, committee: "soria" });
    assert.equal(onlyLead().committee, null, "unknown committee");
    assert.deepEqual(
      t.email.outbox.map((message) => message.to),
      [NOTIFY_TO],
    );
  });

  it("does not tell the team twice when a concurrent submission stored the address first", async () => {
    const insert = t.leads.insert.bind(t.leads);
    t.leads.insert = async (values) => {
      await insert(values);
      return undefined;
    };

    const res = await submit({ ...validLead, newsletter: false });

    assert.equal(res.status, 202);
    assert.equal(onlyLead().status, "not_subscribed");
    assert.equal(t.email.outbox.length, 0, "the other submission told them");
  });

  it("rejects an invalid body with the shared error shape", async () => {
    const res = await submit({ email: "not-an-email" });
    const body = (await res.json()) as { error: string; issues: unknown[] };

    assert.equal(res.status, 400);
    assert.equal(body.error, "invalid_request");
    assert.ok(body.issues.length > 0);
  });

  it("accepts but drops a submission with the honeypot filled", async () => {
    const res = await submit({ ...validLead, website: "https://spam.test" });

    assert.equal(res.status, 202);
    assert.equal(t.store.leads.size, 0);
    assert.equal(t.email.outbox.length, 0);
  });

  it("limits submissions per IP", async () => {
    t = createTestApp({ leadRateLimit: { limit: 2, windowMs: 60_000 } });
    const ip = { "x-forwarded-for": "198.51.100.7" };

    assert.equal((await submit(validLead, ip)).status, 202);
    assert.equal((await submit(validLead, ip)).status, 202);
    const limited = await submit(validLead, ip);

    assert.equal(limited.status, 429);
    assert.ok(Number(limited.headers.get("retry-after")) > 0);
    assert.equal(
      (await submit(validLead, { "x-forwarded-for": "198.51.100.8" })).status,
      202,
    );
  });

  it("answers 502 when the opt-in email cannot be sent", async () => {
    t.email.failFor("ana@example.com", "mailbox unavailable");

    const res = await submit();

    assert.equal(res.status, 502);
    assert.deepEqual(await res.json(), { error: "email_failed" });
    assert.equal(onlyLead().status, "pending");
  });

  it("sends the opt-in when the visitor retries after it failed", async () => {
    t.email.failFor("ana@example.com", "mailbox unavailable");
    assert.equal((await submit()).status, 502);
    assert.equal(onlyLead().confirmTokenHash, null);
    t.email.clear();

    const res = await submit();

    assert.equal(res.status, 202);
    assert.deepEqual(
      t.email.outbox.map((message) => message.to),
      ["ana@example.com"],
    );
    assert.ok(onlyLead().confirmTokenHash);
  });

  describe("when the address is already known", () => {
    it("resends the opt-in to a pending lead, but not twice in a minute", async () => {
      await submit();
      t.email.clear();

      await submit({ ...validLead, degree: "Arquitectura" });
      assert.equal(t.email.outbox.length, 0, "throttled");

      t.clock.advance(61_000);
      await submit({ ...validLead, degree: "Arquitectura" });

      const lead = onlyLead();
      assert.equal(lead.degree, "Arquitectura");
      assert.deepEqual(
        t.email.outbox.map((message) => message.to),
        ["ana@example.com"],
        "only the opt-in, the team already knows about this lead",
      );
    });

    it("leaves a confirmed lead as it is and tells the team what was submitted", async () => {
      await submit();
      const confirmed = await t.leads.update(onlyLead().id, {
        status: "confirmed",
      });
      t.email.clear();
      t.clock.advance(61_000);
      const changed = {
        ...validLead,
        name: "Otra Persona",
        university: "UdL",
        locale: "en",
      };

      const res = await submit(changed, { "x-forwarded-for": "198.51.100.7" });

      assert.equal(res.status, 202);
      const stored = onlyLead();
      assert.deepEqual(
        { ...stored, updatedAt: confirmed?.updatedAt },
        confirmed,
      );
      const [notice, ...rest] = t.email.outbox;
      assert.equal(notice?.to, LLEIDA_EMAIL, "the submitted university's");
      assert.match(
        notice.subject,
        /Contacto actualizado: Otra Persona \(UdL\)/,
      );
      assert.match(notice.text ?? "", /no ha cambiado/);
      assert.equal(rest.length, 0, "no opt-in");

      await submit(changed);
      assert.equal(t.email.outbox.length, 1, "not told again within a minute");
    });

    it("never changes a known lead without the newsletter, and tells the team at most once a minute", async () => {
      for (const status of leadStatuses) {
        t = createTestApp();
        await submit(validLead, { "x-forwarded-for": "203.0.113.9" });
        const before = await t.leads.update(onlyLead().id, { status });
        assert.ok(before);
        t.email.clear();
        t.clock.advance(61_000);
        const again = {
          ...validLead,
          name: "Otra Persona",
          university: "UdL",
          locale: "en",
          newsletter: false,
        };

        const res = await submit(again, { "x-forwarded-for": "198.51.100.7" });

        assert.equal(res.status, 202);
        const stored = onlyLead();
        assert.ok(stored.updatedAt > before.updatedAt, "cooldown started");
        assert.deepEqual(
          { ...stored, updatedAt: before.updatedAt },
          before,
          status,
        );
        const [notice, ...rest] = t.email.outbox;
        assert.equal(notice?.to, LLEIDA_EMAIL, "the submitted university's");
        assert.match(notice.subject, /Contacto actualizado: Otra Persona/);
        assert.match(notice.text ?? "", /no ha cambiado/);
        assert.equal(rest.length, 0, "no opt-in");

        await submit(again);
        assert.equal(
          t.email.outbox.length,
          1,
          "not told again within a minute",
        );
      }
    });

    it("starts the opt-in when someone asks for the newsletter later", async () => {
      await submit({ ...validLead, newsletter: false });
      t.email.clear();

      await submit();

      assert.equal(onlyLead().status, "pending");
      assert.ok(t.email.outbox.some((m) => m.to === "ana@example.com"));
    });

    it("puts an unsubscribed lead back through the opt-in", async () => {
      await submit();
      const lead = onlyLead();
      await t.leads.update(lead.id, {
        status: "unsubscribed",
        unsubscribedAt: t.clock.now(),
      });
      t.email.clear();

      await submit();

      const again = onlyLead();
      assert.equal(again.status, "pending");
      assert.equal(again.unsubscribedAt, null);
      assert.ok(t.email.outbox.some((m) => m.to === "ana@example.com"));
    });
  });
});

describe("/v1/leads/confirm", () => {
  async function submitAndGetToken() {
    await submit({ ...validLead, locale: "en" });
    const optIn = t.email.outbox[0];
    assert.ok(optIn?.text);
    return tokenFromEmail(optIn.text, "/en/confirmed");
  }

  const confirm = (token: string) =>
    t.app.request(`/v1/leads/confirm?token=${token}`, { method: "POST" });

  it("links the opt-in to the website page, which GET and HEAD only lead to", async () => {
    const token = await submitAndGetToken();

    for (const method of ["GET", "HEAD"]) {
      const res = await t.app.request(`/v1/leads/confirm?token=${token}`, {
        method,
      });

      assert.equal(res.status, 303, method);
      assert.equal(
        res.headers.get("location"),
        `${WEB_URL}/en/confirmed?token=${token}`,
      );
    }
    assert.equal(onlyLead().status, "pending");
  });

  it("leads an unknown token to the page in the default language", async () => {
    const res = await t.app.request("/v1/leads/confirm?token=nope");

    assert.equal(
      res.headers.get("location"),
      `${WEB_URL}/confirmado?token=nope`,
    );
  });

  it("confirms the lead on POST, and again without harm", async () => {
    const token = await submitAndGetToken();

    const res = await confirm(token);

    assert.equal(res.status, 200);
    assert.deepEqual(await res.json(), { status: "confirmed", locale: "en" });
    const lead = onlyLead();
    assert.equal(lead.status, "confirmed");
    assert.deepEqual(lead.confirmedAt, t.clock.now());
    assert.equal((await confirm(token)).status, 200);
  });

  it("refuses an expired link", async () => {
    const token = await submitAndGetToken();
    t.clock.advance(8 * 24 * 60 * 60 * 1000);

    const res = await confirm(token);

    assert.equal(res.status, 410);
    assert.deepEqual(await res.json(), { error: "expired", locale: "en" });
    assert.equal(onlyLead().status, "pending");
  });

  it("refuses an unknown or malformed token", async () => {
    for (const token of ["", "nope", "A".repeat(43)]) {
      const res = await confirm(token);
      assert.equal(res.status, 404);
      assert.deepEqual(await res.json(), { error: "invalid" });
    }
  });

  it("does not bring back someone who unsubscribed", async () => {
    const token = await submitAndGetToken();
    const lead = onlyLead();
    await t.leads.update(lead.id, { status: "unsubscribed" });

    const res = await confirm(token);

    assert.equal(res.status, 404);
    assert.deepEqual(await res.json(), { error: "invalid", locale: "en" });
    assert.equal(onlyLead().status, "unsubscribed");
  });
});

describe("/v1/unsubscribe", () => {
  async function confirmedLead() {
    await submit();
    const lead = onlyLead();
    await t.leads.update(lead.id, { status: "confirmed" });
    return lead;
  }

  it("unsubscribes with an RFC 8058 one-click POST", async () => {
    const lead = await confirmedLead();

    const res = await t.app.request(
      `/v1/unsubscribe?token=${lead.unsubscribeToken}`,
      {
        method: "POST",
        headers: { "content-type": "application/x-www-form-urlencoded" },
        body: "List-Unsubscribe=One-Click",
      },
    );

    assert.equal(res.status, 200);
    const updated = onlyLead();
    assert.equal(updated.status, "unsubscribed");
    assert.deepEqual(updated.unsubscribedAt, t.clock.now());
  });

  it("only leads GET and HEAD to the website page in the lead's language", async () => {
    await submit({ ...validLead, locale: "ca" });
    const lead = onlyLead();
    await t.leads.update(lead.id, { status: "confirmed" });

    for (const method of ["GET", "HEAD"]) {
      const res = await t.app.request(
        `/v1/unsubscribe?token=${lead.unsubscribeToken}`,
        { method },
      );

      assert.equal(res.status, 303, method);
      assert.equal(
        res.headers.get("location"),
        `${WEB_URL}/ca/baixa?token=${lead.unsubscribeToken}`,
      );
    }
    assert.equal(onlyLead().status, "confirmed");
  });

  it("reports an unknown token", async () => {
    const post = await t.app.request("/v1/unsubscribe?token=nope", {
      method: "POST",
    });
    const get = await t.app.request("/v1/unsubscribe?token=nope");

    assert.equal(post.status, 404);
    assert.equal(get.headers.get("location"), `${WEB_URL}/baja?token=nope`);
  });
});
