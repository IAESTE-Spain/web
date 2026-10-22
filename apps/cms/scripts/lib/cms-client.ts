import { readFile } from "node:fs/promises";
import path from "node:path";

import type { Media } from "../../src/payload-types";

type Locale = "es" | "en" | "ca";
export type Localized = { es: string } & Partial<Record<Locale, string>>;

const MIME_TYPES: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".avif": "image/avif",
};

export interface MediaUpload {
  file: string;
  alt: Localized;
  caption?: Localized;
  credit?: string;
}

/**
 * The CMS's REST API, signed with a user's API key, so every call has that
 * user's access and nothing more.
 */
export function createCmsClient(baseUrl: string, apiKey: string) {
  async function request<T>(method: string, route: string, body?: unknown) {
    const headers: Record<string, string> = {
      Authorization: `users API-Key ${apiKey}`,
    };
    const init: RequestInit = { method, headers };
    if (body instanceof FormData) init.body = body;
    else if (body !== undefined) {
      init.body = JSON.stringify(body);
      headers["Content-Type"] = "application/json";
    }
    const response = await fetch(new URL(route, baseUrl), init);
    const text = await response.text();
    if (!response.ok) {
      throw new Error(
        `${method} ${route}: ${response.status} ${text.slice(0, 300)}`,
      );
    }
    return JSON.parse(text) as T;
  }

  /** Who the key signs in as. Throws when it signs in as nobody. */
  async function whoAmI() {
    const { user } = await request<{
      user: { email: string; role: string } | null;
    }>("GET", "/api/users/me");
    if (!user) throw new Error(`The API key does not sign in to ${baseUrl}`);
    return user;
  }

  /**
   * Uploads an image with its Spanish text, then adds the other languages,
   * which is how the admin stores a translation.
   */
  async function uploadMedia({ file, alt, caption, credit }: MediaUpload) {
    const mimeType = MIME_TYPES[path.extname(file).toLowerCase()];
    if (!mimeType) throw new Error(`${file} is not a JPEG, PNG, WebP or AVIF`);
    const form = new FormData();
    form.set(
      "file",
      new Blob([await readFile(file)], { type: mimeType }),
      path.basename(file),
    );
    form.set(
      "_payload",
      JSON.stringify({ alt: alt.es, caption: caption?.es, credit }),
    );
    const { doc } = await request<{ doc: Media }>(
      "POST",
      "/api/media?locale=es&depth=0",
      form,
    );
    for (const locale of ["en", "ca"] as const) {
      if (!alt[locale] && !caption?.[locale]) continue;
      await request("PATCH", `/api/media/${doc.id}?locale=${locale}&depth=0`, {
        alt: alt[locale],
        caption: caption?.[locale],
      });
    }
    return doc;
  }

  return { request, whoAmI, uploadMedia };
}
