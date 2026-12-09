import { env } from "@iaeste/env/cms";

import { createConfig } from "./config";

export { createConfig };

export default createConfig({
  databaseUrl: env.CMS_DATABASE_URL,
  mediaDir: env.CMS_MEDIA_DIR,
});
