import assert from "node:assert/strict";
import { describe, it } from "node:test";
import axe from "axe-core";
import { JSDOM } from "jsdom";

import type { Locale } from "@iaeste/validators/locale";
import { locales } from "@iaeste/validators/locale";

import type { RenderedEmail } from "./render";
import {
  renderAccountInvitation,
  renderBroadcast,
  renderLeadConfirmation,
  renderLeadNotification,
  renderSignInLink,
} from "./render";

const siteUrl = "https://iaeste.example";

/**
 * Rules for web pages that do not fit an email. Webmail shows the message
 * inside its own page, which already has a `main` landmark, so the email is
 * an `article` instead and its content sits outside any landmark.
 */
const pageOnlyRules = ["landmark-one-main", "region"];

/**
 * Runs axe in a jsdom window. jsdom does no layout, so axe leaves colour
 * contrast unchecked; the theme's colours are chosen to pass AA.
 */
async function violations(email: RenderedEmail): Promise<string[]> {
  const dom = new JSDOM(email.html, { runScripts: "outside-only" });
  try {
    dom.window.eval(axe.source);
    const run = (dom.window as unknown as { axe: typeof axe }).axe.run;
    const results = await run(dom.window.document, {
      runOnly: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "best-practice"],
      rules: Object.fromEntries(
        pageOnlyRules.map((rule) => [rule, { enabled: false }]),
      ),
    });
    // Copied out of the jsdom realm, so strict assertions compare values only.
    return Array.from(
      results.violations,
      (violation) =>
        `${violation.id}: ${violation.nodes.map((node) => node.html).join(" | ")}`,
    );
  } finally {
    dom.window.close();
  }
}

/** Internal emails are only written in Spanish. */
const spanishOnly = ["es"] as const;

const emails: [
  name: string,
  inLocales: readonly Locale[],
  render: (locale: Locale) => Promise<RenderedEmail>,
][] = [
  [
    "lead confirmation",
    locales,
    (locale) =>
      renderLeadConfirmation({
        locale,
        name: "Ana",
        confirmUrl: `${siteUrl}/confirmado?token=abc`,
        expiresInDays: 7,
        siteUrl,
      }),
  ],
  [
    "lead notification",
    spanishOnly,
    () =>
      renderLeadNotification({
        lead: {
          name: "Ana",
          email: "ana@example.com",
          university: "UVa",
          committee: null,
          degree: "Agronomía",
          studyYear: "master",
          phone: "+34 600 000 000",
          message: "Hola.\nGracias.",
          interest: "go_abroad",
          locale: "es",
          status: "pending",
          utmSource: "instagram",
        },
        returning: false,
        siteUrl,
      }),
  ],
  [
    "sign-in link",
    spanishOnly,
    () =>
      renderSignInLink({
        signInUrl: "https://cms.example/sign-in?token=abc",
        expiresInMinutes: 15,
        siteUrl,
      }),
  ],
  [
    "account invitation",
    spanishOnly,
    () =>
      renderAccountInvitation({
        panelUrl: "https://cms.example/admin",
        google: true,
        siteUrl,
      }),
  ],
  [
    "broadcast",
    locales,
    (locale) =>
      renderBroadcast({
        locale,
        subject: "Abre la convocatoria",
        body: "# Abre la convocatoria\n\nHola, {{name}}:\n\n## Qué necesitas\n\n- Tu expediente\n- Una carta\n\n> Plazas en febrero.\n\n[Ver las ofertas](https://iaeste.example/ofertas)\n\n---\n\nUn saludo",
        values: { name: "Ana", university: "UVa" },
        unsubscribeUrl: `${siteUrl}/baja?token=abc`,
        siteUrl,
      }),
  ],
];

describe("email accessibility", () => {
  for (const [name, inLocales, render] of emails) {
    for (const locale of inLocales) {
      it(`${name} (${locale}) has no axe violations`, async () => {
        assert.deepEqual(await violations(await render(locale)), []);
      });
    }
  }
});
