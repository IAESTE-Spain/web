import { resendAdapter } from "@payloadcms/email-resend";

/**
 * Resend when an API key is set. Without one, Payload's console adapter logs
 * each email's recipient and subject and sends nothing, so in production
 * Payload refuses to start instead.
 */
export function emailAdapter(
  apiKey: string | undefined,
  from: string | undefined,
  { production }: { production: boolean },
) {
  if (!apiKey) {
    if (!production) return undefined;
    // Not thrown here: `next build` loads the configuration with
    // NODE_ENV=production and no secrets. Payload calls the adapter on every
    // start, also when it retries a failed one, which skips `onInit`.
    return () => {
      throw new Error(
        "RESEND_API_KEY is required in production: without it, invitations and password resets are never sent.",
      );
    };
  }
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
