import path from "node:path";
import { fileURLToPath } from "node:url";
import { postgresAdapter } from "@payloadcms/db-postgres";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { es } from "@payloadcms/translations/languages/es";
import { buildConfig } from "payload";
import sharp from "sharp";

import { env } from "@iaeste/env/cms";

import { Media } from "./collections/Media";
import { Users } from "./collections/Users";

const dirname = path.dirname(fileURLToPath(import.meta.url));

export default buildConfig({
  serverURL: env.CMS_PUBLIC_URL,
  secret: env.CMS_PAYLOAD_SECRET,

  admin: {
    user: Users.slug,
    importMap: { baseDir: dirname },
    meta: { titleSuffix: " · IAESTE Spain" },
  },

  collections: [Users, Media],
  editor: lexicalEditor(),

  db: postgresAdapter({
    pool: { connectionString: env.CMS_DATABASE_URL },
    migrationDir: path.resolve(dirname, "migrations"),
  }),

  // Content languages. Spanish is the source; English falls back to it
  // field by field until translated.
  localization: {
    locales: [
      { code: "es", label: "Español" },
      { code: "en", label: "English" },
    ],
    defaultLocale: "es",
    fallback: true,
  },

  // Admin interface language, separate from content localisation. The team
  // that runs the site works in Spanish.
  i18n: {
    supportedLanguages: { es },
    fallbackLanguage: "es",
  },

  cors: [env.CMS_PUBLIC_URL, env.WEB_PUBLIC_URL],
  csrf: [env.CMS_PUBLIC_URL, env.WEB_PUBLIC_URL],

  sharp,

  typescript: {
    outputFile: path.resolve(dirname, "payload-types.ts"),
  },
});
