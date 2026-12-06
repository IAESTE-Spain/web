import path from "node:path";
import { fileURLToPath } from "node:url";
import { postgresAdapter } from "@payloadcms/db-postgres";
import { es } from "@payloadcms/translations/languages/es";
import { buildConfig } from "payload";
import sharp from "sharp";

import { env } from "@iaeste/env/cms";

import { customViews, navLinks } from "./admin/views";
import { createBrandFiles } from "./collections/BrandFiles";
import { CommitteePages } from "./collections/CommitteePages";
import { Committees } from "./collections/Committees";
import { CommitteeSites } from "./collections/CommitteeSites";
import { Events } from "./collections/Events";
import { Experiences } from "./collections/Experiences";
import { Faq } from "./collections/Faq";
import { createMedia } from "./collections/Media";
import { Posts } from "./collections/Posts";
import { Tags } from "./collections/Tags";
import { Team } from "./collections/Team";
import { Users } from "./collections/Users";
import { About } from "./globals/About";
import { Companies, Students, Universities } from "./globals/audience-pages";
import { Brand } from "./globals/Brand";
import { CoCon } from "./globals/CoCon";
import { Contact } from "./globals/Contact";
import { Home } from "./globals/Home";
import { Join } from "./globals/Join";
import { Legal } from "./globals/Legal";
import { SiteSettings } from "./globals/SiteSettings";
import { emailAdapter } from "./lib/email";
import { richTextEditor } from "./lib/lexical";
import { agentAccess } from "./lib/mcp";

const dirname = path.dirname(fileURLToPath(import.meta.url));

interface ConfigOptions {
  databaseUrl: string;
  /** Upload directory, relative to the working directory or absolute. */
  mediaDir: string;
  /**
   * Outside production, Payload rewrites `payload-types.ts` on startup in a
   * child process that loads the default configuration.
   */
  generateTypes?: boolean;
}

/**
 * The configuration for a given database and upload directory. The app runs
 * on the default export; tests build their own against a throwaway database.
 */
export const createConfig = (options: ConfigOptions) =>
  buildConfig({
    serverURL: env.CMS_PUBLIC_URL,
    secret: env.CMS_PAYLOAD_SECRET,

    admin: {
      user: Users.slug,
      importMap: { baseDir: dirname },
      meta: { titleSuffix: " · IAESTE Spain" },
      dateFormat: "d 'de' MMMM 'de' yyyy, HH:mm",
      components: {
        graphics: {
          Logo: "/components/Logo#Logo",
          Icon: "/components/Icon#Icon",
        },
        afterLogin: ["/components/SignInOptions#SignInOptions"],
        views: customViews,
        afterNavLinks: navLinks,
      },
      livePreview: {
        breakpoints: [
          { name: "mobile", label: "Móvil", width: 390, height: 844 },
          { name: "tablet", label: "Tableta", width: 820, height: 1180 },
          { name: "desktop", label: "Escritorio", width: 1440, height: 900 },
        ],
      },
    },

    // Navigation groups follow this order: collections first, then globals.
    collections: [
      Posts,
      Experiences,
      Events,
      Faq,
      Team,
      Tags,
      createMedia(options.mediaDir),
      Committees,
      CommitteeSites,
      CommitteePages,
      Users,
      createBrandFiles(path.join(options.mediaDir, "brand-files")),
    ],
    globals: [
      Home,
      About,
      Students,
      Companies,
      Universities,
      Join,
      CoCon,
      Contact,
      Legal,
      SiteSettings,
      Brand,
    ],
    editor: richTextEditor,
    plugins: [agentAccess],
    email: emailAdapter(env.RESEND_API_KEY, env.CMS_EMAIL_FROM, {
      production: env.NODE_ENV === "production",
    }),

    db: postgresAdapter({
      pool: { connectionString: options.databaseUrl },
      migrationDir: path.resolve(dirname, "migrations"),
      // Schema changes go through migrations everywhere. Dev-mode push marks
      // the database as pushed, and `payload migrate` then stops to ask for
      // confirmation, which hangs any non-interactive run (seed, Docker, CI).
      push: false,
    }),

    // Content languages. Spanish is the source; English and Catalan fall
    // back to it field by field until translated.
    localization: {
      locales: [
        { code: "es", label: "Español" },
        { code: "en", label: "English" },
        { code: "ca", label: "Català" },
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

    // Scheduled publishing queues a job; this runs due jobs every minute in
    // the long-lived server process.
    jobs: {
      autoRun: [{ cron: "* * * * *", queue: "default" }],
      access: {
        run: ({ req }) => Boolean(req.user),
      },
    },

    cors: [env.CMS_PUBLIC_URL, env.WEB_PUBLIC_URL],
    csrf: [env.CMS_PUBLIC_URL, env.WEB_PUBLIC_URL],

    sharp,

    typescript: {
      outputFile: path.resolve(dirname, "payload-types.ts"),
      autoGenerate: options.generateTypes ?? true,
    },
  });

export default createConfig({
  databaseUrl: env.CMS_DATABASE_URL,
  mediaDir: env.CMS_MEDIA_DIR,
});
