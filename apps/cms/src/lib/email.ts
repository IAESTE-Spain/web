import { resendAdapter } from "@payloadcms/email-resend";

/**
 * Resend when an API key is set. Without one, Payload's console adapter logs
 * each email's recipient and subject and sends nothing; in production the
 * CMS refuses to start (`onInit` in `payload.config.ts`).
 */
export function emailAdapter(
  apiKey: string | undefined,
  from: string | undefined,
) {
  if (!apiKey) return undefined;
  if (!from) {
    throw new Error("CMS_EMAIL_FROM is required when RESEND_API_KEY is set");
  }
  const { name, address } = parseSender(from);
  return resendAdapter({
    apiKey,
    defaultFromName: name,
    defaultFromAddress: address,
  });
}

/**
 * Splits `IAESTE Spain <hola@iaeste.es>` into name and address, which Payload
 * keeps apart. A bare address is its own name.
 */
export function parseSender(from: string): { name: string; address: string } {
  const value = from.trim();
  const match = /^(.*?)\s*<([^<>\s]+)>$/.exec(value);
  const address = match?.[2] ?? value;
  const name = match?.[1] ?? "";
  return { name: name === "" ? address : name, address };
}
