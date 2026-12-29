import { fileURLToPath } from "node:url";

import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

const here = (path: string) => fileURLToPath(new URL(path, import.meta.url));

export default defineConfig({
  cacheDir: ".cache/vite",
  plugins: [react()],
  resolve: {
    alias: [
      { find: "server-only", replacement: here("./packages/design-system/src/test/empty.ts") },
      {
        find: /^@catalyst\/design-system$/,
        replacement: here("./packages/design-system/src/index.ts"),
      },
      { find: /^@\//, replacement: here("./") },
    ],
  },
  test: {
    environment: "jsdom",
    pool: "vmThreads",
    execArgv: ["--disable-warning=THREE_CJS_DEPRECATED"],
    globals: true,
    setupFiles: ["./packages/design-system/src/test/setup.ts"],
    css: { modules: { classNameStrategy: "non-scoped" } },
    include: ["**/*.test.{ts,tsx}"],
    exclude: ["node_modules/**", ".next/**", "e2e/**"],
    sequence: { shuffle: true },
    coverage: {
      provider: "v8",
      reporter: ["text-summary", "json-summary", "html"],
      reportsDirectory: "coverage",
      include: [
        "features/**/*.{ts,tsx}",
        "server/**/*.ts",
        "shared/**/*.{ts,tsx}",
        "packages/design-system/src/**/*.{ts,tsx}",
      ],
      exclude: [
        "**/tests/**",
        "**/test/**",
        "**/*.d.ts",
        "**/index.ts",
        "shared/i18n/request.ts",
        "shared/fonts/**",
      ],
      thresholds: { lines: 90, functions: 90, statements: 90 },
    },
  },
});
