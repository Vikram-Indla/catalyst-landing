import { join } from "node:path";

import { readText, rel, report, runIfEntry, walk } from "./lib.mjs";

const scanned = ["app", "features", "messages", "packages", "server", "shared", "e2e", "tools"];
const refused = [
  [/ministry of|وزارة ال/i, "a ministry's name"],
  [/edrithm|godraive|zenpra/i, "another product's name"],
  [/[A-Za-z]:[\\/]Users[\\/]/, "a path on someone's computer"],
  [/@(gmail|yahoo|outlook|hotmail)\./i, "a personal email address"],
];

/** Nothing private or borrowed is in the tree: the page's repository is treated as public. */
export function main(root) {
  const files = scanned
    .flatMap((dir) => walk(join(root, dir)))
    .filter((file) => /\.(tsx?|mjs|css|json|md)$/.test(file))
    .filter((file) => !file.endsWith("no-private-words.mjs"));
  return report(
    "no-private-words",
    files.flatMap((file) =>
      refused
        .filter(([pattern]) => pattern.test(readText(file)))
        .map(([, what]) => `${rel(root, file)}: ${what}`),
    ),
  );
}

runIfEntry(import.meta.url, main);
