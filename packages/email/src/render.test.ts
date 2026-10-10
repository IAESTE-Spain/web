import assert from "node:assert/strict";
import { describe, it } from "node:test";

import {
  escapeMarkdown,
  keepLineBreaks,
  renderBroadcast,
  renderLeadConfirmation,
  renderLeadNotification,
} from "./render";

const siteUrl = "https://iaeste.example";
const confirmUrl = "https://api.iaeste.example/v1/leads/confirm?token=abc";

describe("renderLeadConfirmation", () => {
  it("renders the opt-in in every language", async () => {
    const es = await renderLeadConfirmation({
      locale: "es",
      name: "Ana",
      confirmUrl,
      expiresInDays: 7,
      siteUrl,
    });
    const en = await renderLeadConfirmation({
      locale: "en",
      name: "Ana",
      confirmUrl,
      expiresInDays: 7,
      siteUrl,
    });
    const ca = await renderLeadConfirmation({
      locale: "ca",
      name: "Ana",
      confirmUrl,
      expiresInDays: 7,
      siteUrl,
    });

    assert.match(es.subject, /^Confirma tu correo/);
    assert.match(es.html, /lang="es"/);
    assert.match(es.html, /Confirmar mi correo/);
    assert.ok(es.text.includes(confirmUrl));
    assert.match(en.subject, /^Confirm your email/);
    assert.match(en.text, /expires in 7 days/);
    assert.match(ca.subject, /^Confirma el teu correu/);
    assert.match(ca.html, /lang="ca"/);
    assert.match(ca.text, /caduca d'aquí a 7 dies/);
  });

  it("keeps headings in sentence case in the plain-text part", async () => {
    const email = await renderLeadConfirmation({
      locale: "es",
      name: "Ana",
      confirmUrl,
      expiresInDays: 7,
      siteUrl,
    });

    assert.match(email.text, /Confirma tu correo/);
    assert.doesNotMatch(email.text, /CONFIRMA/);
  });

  it("escapes what people typed", async () => {
    const email = await renderLeadConfirmation({
      locale: "es",
      name: "<script>alert(1)</script>",
      confirmUrl,
      expiresInDays: 7,
      siteUrl,
    });

    assert.doesNotMatch(email.html, /<script>/);
  });
});

describe("renderLeadNotification", () => {
  it("summarises the lead for the team", async () => {
    const email = await renderLeadNotification({
      lead: {
        name: "Ana",
        email: "ana@example.com",
        city: "other",
        cityOther: "Soria",
        university: "UVa",
        degree: "Agronomía",
        studyYear: "master",
        interest: "join_committee",
        locale: "en",
        utmSource: "instagram",
      },
      returning: false,
      siteUrl,
    });

    assert.equal(email.subject, "Nuevo contacto: Ana (Soria)");
    assert.match(email.text, /Soria \(sin comité\)/);
    assert.match(email.text, /Máster/);
    assert.match(email.text, /Unirse a un comité/);
    assert.match(email.text, /instagram/);
  });
});

describe("renderBroadcast", () => {
  const input = {
    locale: "es" as const,
    subject: "Novedades, {{name}}",
    body: "Hola, {{name}}:\nTe esperamos en **{{city}}**.",
    values: { name: "Ana *<b>*", city: "Soria", university: "UVa" },
    unsubscribeUrl: "https://api.iaeste.example/v1/unsubscribe?token=t",
    siteUrl,
  };

  it("personalises subject and body, and links the unsubscribe page", async () => {
    const email = await renderBroadcast(input);

    assert.equal(email.subject, "Novedades, Ana *<b>*");
    assert.match(email.html, /<strong[^>]*>Soria<\/strong>/);
    assert.ok(email.html.includes(input.unsubscribeUrl));
    assert.match(email.text, /Darme de baja/);
  });

  it("does not let a name inject markdown or HTML", async () => {
    const email = await renderBroadcast(input);

    assert.doesNotMatch(email.html, /<b>/);
    assert.match(email.html, /Ana \*&lt;b&gt;\*/);
  });

  it("uses the recipient's language for the footer", async () => {
    const email = await renderBroadcast({ ...input, locale: "en" });

    assert.match(email.text, /Unsubscribe/);
  });
});

describe("markdown helpers", () => {
  it("escapes markdown syntax and HTML", () => {
    assert.equal(
      escapeMarkdown("*a* [b](c) <d> & e_f"),
      "\\*a\\* \\[b\\]\\(c\\) &lt;d&gt; &amp; e\\_f",
    );
  });

  it("keeps single line breaks and leaves paragraphs alone", () => {
    assert.equal(keepLineBreaks("a\nb\n\nc\r\nd"), "a  \nb\n\nc  \nd");
  });
});
