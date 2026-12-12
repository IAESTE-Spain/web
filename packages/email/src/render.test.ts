import assert from "node:assert/strict";
import { describe, it } from "node:test";

import {
  escapeMarkdown,
  keepLineBreaks,
  renderAccountInvitation,
  renderBroadcast,
  renderLeadConfirmation,
  renderLeadNotification,
  renderSignInLink,
} from "./render";

const siteUrl = "https://iaeste.example";
const confirmUrl = "https://iaeste.example/confirmado?token=abc";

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

  it("keeps screen readers to the words", async () => {
    const email = await renderLeadConfirmation({
      locale: "es",
      name: "Ana",
      confirmUrl,
      expiresInDays: 7,
      siteUrl,
    });

    assert.match(email.html, /<span aria-hidden="true">→<\/span>/);
    assert.match(email.html, /<span lang="en"[^>]*>Work · Experience/);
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
        university: "UVa",
        committee: null,
        degree: "Agronomía",
        studyYear: "master",
        interest: "join_committee",
        locale: "en",
        status: "pending",
        utmSource: "instagram",
      },
      returning: false,
      siteUrl,
    });

    assert.equal(email.subject, "Nuevo contacto: Ana (UVa)");
    assert.match(email.text, /Sin comité/);
    assert.match(email.text, /Pendiente de confirmar/);
    assert.match(email.text, /Máster/);
    assert.match(email.text, /Unirse a un comité/);
    assert.match(email.text, /instagram/);
  });

  it("names the committee and says how to reach the person", async () => {
    const email = await renderLeadNotification({
      lead: {
        name: "Pau",
        email: "pau@example.com",
        university: "Universitat de Lleida",
        committee: "lleida",
        degree: null,
        studyYear: null,
        phone: "+34 600 000 000",
        interest: "join_committee",
        locale: "ca",
        status: "not_subscribed",
      },
      returning: false,
      siteUrl,
    });

    assert.equal(email.subject, "Nuevo contacto: Pau (Universitat de Lleida)");
    assert.match(email.text, /lleida/);
    assert.match(email.text, /600 000 000/);
    assert.match(email.text, /responde a este correo/);
    assert.match(email.text, /No la ha pedido/);
    assert.doesNotMatch(email.text, /Estudios|Curso/);
  });

  it("shows a company's message and no student details", async () => {
    const email = await renderLeadNotification({
      lead: {
        name: "Marta",
        email: "marta@example.com",
        university: null,
        organisation: "Acme",
        committee: null,
        degree: null,
        studyYear: null,
        message: "Queremos acoger a alguien en verano.",
        interest: "company",
        locale: "es",
        status: "not_subscribed",
      },
      returning: false,
      siteUrl,
    });

    assert.equal(email.subject, "Nuevo contacto: Marta (Acme)");
    assert.match(email.text, /Queremos acoger a alguien en verano/);
    assert.doesNotMatch(email.text, /Universidad\b|Comité|Sin comité/);
  });

  it("says a known address was left as it was", async () => {
    const email = await renderLeadNotification({
      lead: {
        name: "Pau",
        email: "pau@example.com",
        university: "UdL",
        committee: "lleida",
        degree: "Agronomia",
        studyYear: "2",
        interest: "go_abroad",
        locale: "ca",
        status: "not_subscribed",
      },
      returning: true,
      siteUrl,
    });

    assert.equal(email.subject, "Contacto actualizado: Pau (UdL)");
    assert.match(email.text, /El contacto guardado no ha cambiado/);
  });
});

describe("renderBroadcast", () => {
  const input = {
    locale: "es" as const,
    subject: "Novedades, {{name}}",
    body: "Hola, {{name}}:\nTe esperamos en **{{university}}**.",
    values: { name: "Ana *<b>*", university: "UVa" },
    unsubscribeUrl: "https://iaeste.example/baja?token=t",
    siteUrl,
  };

  it("personalises subject and body, and links the unsubscribe page", async () => {
    const email = await renderBroadcast(input);

    assert.equal(email.subject, "Novedades, Ana *<b>*");
    assert.match(email.html, /<strong[^>]*>UVa<\/strong>/);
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

describe("renderSignInLink", () => {
  it("puts the link in the button and in the text, with how long it works", async () => {
    const signInUrl = "https://cms.iaeste.example/admin/login?token=abc";
    const email = await renderSignInLink({
      signInUrl,
      expiresInMinutes: 15,
      siteUrl,
    });
    assert.match(email.subject, /^Tu enlace para entrar/);
    assert.equal(email.html.split(`href="${signInUrl}"`).length - 1, 2);
    assert.match(email.text, /15 minutos/);
  });
});

describe("renderAccountInvitation", () => {
  it("mentions Google only when it is offered", async () => {
    const props = { panelUrl: "https://cms.iaeste.example/admin", siteUrl };
    const google = await renderAccountInvitation({ ...props, google: true });
    const link = await renderAccountInvitation({ ...props, google: false });
    assert.match(google.text, /Entrar con Google/);
    assert.doesNotMatch(link.text, /Google/);
    assert.match(link.html, /href="https:\/\/cms\.iaeste\.example\/admin"/);
  });
});
