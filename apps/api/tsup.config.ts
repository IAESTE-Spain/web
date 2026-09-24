import { defineConfig } from "tsup";

export default defineConfig({
  entry: ["src/server.ts", "src/migrate.ts"],
  format: "esm",
  platform: "node",
  target: "node22",
  outDir: "dist",
  clean: true,
  sourcemap: true,
  // Workspace packages ship TypeScript source, so they are bundled in.
  // Third-party dependencies stay external and come from node_modules, which
  // is why `apps/api` declares what `@iaeste/email` needs at runtime.
  noExternal: [/^@iaeste\//],
});
