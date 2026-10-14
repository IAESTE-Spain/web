import type { ReactElement } from "react";
import { createElement } from "react";
import { render } from "@react-email/components";

import type { BroadcastPlaceholderValues } from "@iaeste/validators/broadcast";
import type { Locale } from "@iaeste/validators/locale";
import { applyPlaceholders } from "@iaeste/validators/broadcast";

import type { AccountInvitationProps } from "./templates/account-invitation";
import type { LeadConfirmationProps } from "./templates/lead-confirmation";
import type { LeadNotificationProps } from "./templates/lead-notification";
import type { SignInLinkProps } from "./templates/sign-in-link";
import {
  AccountInvitationEmail,
  accountInvitationSubject,
} from "./templates/account-invitation";
import { BroadcastEmail } from "./templates/broadcast";
import {
  LeadConfirmationEmail,
  leadConfirmationSubject,
} from "./templates/lead-confirmation";
import {
  LeadNotificationEmail,
  leadNotificationSubject,
} from "./templates/lead-notification";
import { SignInLinkEmail, signInLinkSubject } from "./templates/sign-in-link";

/** A message ready to hand to a sender. */
export interface RenderedEmail {
  subject: string;
  html: string;
  text: string;
}

/**
 * The plain-text part keeps headings as written. By default the converter
 * upper-cases them, and the brand writes everything in sentence case.
 */
const plainTextOptions = {
  selectors: ["h1", "h2", "h3", "h4", "h5", "h6"].map((selector) => ({
    selector,
    options: { uppercase: false },
  })),
};

async function renderElement(element: ReactElement) {
  const [html, text] = await Promise.all([
    render(element),
    render(element, { plainText: true, htmlToTextOptions: plainTextOptions }),
  ]);
  return { html, text };
}

export async function renderLeadConfirmation(
  props: LeadConfirmationProps,
): Promise<RenderedEmail> {
  return {
    subject: leadConfirmationSubject(props.locale),
    ...(await renderElement(createElement(LeadConfirmationEmail, props))),
  };
}

export async function renderLeadNotification(
  props: LeadNotificationProps,
): Promise<RenderedEmail> {
  return {
    subject: leadNotificationSubject(props),
    ...(await renderElement(createElement(LeadNotificationEmail, props))),
  };
}

export async function renderSignInLink(
  props: SignInLinkProps,
): Promise<RenderedEmail> {
  return {
    subject: signInLinkSubject,
    ...(await renderElement(createElement(SignInLinkEmail, props))),
  };
}

export async function renderAccountInvitation(
  props: AccountInvitationProps,
): Promise<RenderedEmail> {
  return {
    subject: accountInvitationSubject,
    ...(await renderElement(createElement(AccountInvitationEmail, props))),
  };
}

/**
 * Escapes a value inserted into markdown, so a name like `*Ana* <b>` shows
 * up as typed instead of turning into formatting or HTML.
 */
export function escapeMarkdown(value: string): string {
  return value
    .replace(/[\\`*_{}[\]()#+\-.!|~]/g, "\\$&")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

/**
 * Turns single line breaks into markdown hard breaks. People writing in the
 * CMS expect a new line to stay a new line, as it does in a mail client.
 */
export function keepLineBreaks(markdown: string): string {
  return markdown.replace(/\r\n?/g, "\n").replace(/([^\n])\n(?!\n)/g, "$1  \n");
}

export interface RenderBroadcastInput {
  locale: Locale;
  /** Subject as written, with placeholders. */
  subject: string;
  /** Markdown body as written, with placeholders. */
  body: string;
  values: BroadcastPlaceholderValues;
  unsubscribeUrl: string;
  siteUrl: string;
}

/**
 * One recipient's copy of a broadcast. Placeholders are filled in before the
 * markdown is rendered; values are escaped in the body and inserted as plain
 * text in the subject.
 */
export async function renderBroadcast({
  locale,
  subject,
  body,
  values,
  unsubscribeUrl,
  siteUrl,
}: RenderBroadcastInput): Promise<RenderedEmail> {
  const personalSubject = applyPlaceholders(subject, values);
  const personalBody = keepLineBreaks(
    applyPlaceholders(body, values, escapeMarkdown),
  );
  return {
    subject: personalSubject,
    ...(await renderElement(
      createElement(BroadcastEmail, {
        locale,
        subject: personalSubject,
        body: personalBody,
        unsubscribeUrl,
        siteUrl,
      }),
    )),
  };
}
