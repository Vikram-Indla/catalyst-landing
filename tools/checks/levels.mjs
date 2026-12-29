import { join } from "node:path";

import { isTestFile, readText, rel, report, runIfEntry, walk } from "./lib.mjs";

const named = /(?:from|import)\s*\(?\s*["'](@\/[^"']+|@catalyst\/design-system)["']/g;
const levels = [
  { dir: "packages/design-system", refuses: /^@\/(app|features|shared|server)\// },
  { dir: "shared", refuses: /^@\/(app|features)\// },
  { dir: "server", refuses: /^@\/(app|features)\// },
];

/** Each level uses only itself and the levels below it: pages, features, shared, design system (ARCH-013 §2). */
export function main(root) {
  const found = levels.flatMap(({ dir, refuses }) =>
    walk(join(root, dir))
      .filter((file) => /\.tsx?$/.test(file) && !isTestFile(rel(root, file)))
      .flatMap((file) =>
        [...readText(file).matchAll(named)]
          .filter((match) => refuses.test(match[1]))
          .map((match) => `${rel(root, file)}: uses ${match[1]}, a level above it`),
      ),
  );
  return report("levels", found);
}

runIfEntry(import.meta.url, main);
