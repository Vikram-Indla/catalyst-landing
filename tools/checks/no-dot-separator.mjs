import { join } from "node:path";

import { lineOf, readText, rel, report, runIfEntry, walk } from "./lib.mjs";

const scanned = [
  "app",
  "features",
  "shared",
  "server",
  "packages/design-system/src",
  "messages",
  "e2e",
];
const dot = /[\u00b7\u2219\u22c5]|\\u00b7|&middot;/giu;

const isRead = (path) => /\.(tsx?|css|json)$/.test(path);

/** One file's dots between words; none in a file the rule does not read. */
export function dotsIn(root, file) {
  const path = rel(root, file);
  if (!isRead(path)) return [];
  const text = readText(file);
  return [...text.matchAll(dot)].map(
    (match) =>
      `${path}:${lineOf(text, match.index)}: a dot between words; a key and its name take a space, facts a comma`,
  );
}

/** No middle dot separates words in what a reader sees (RULE-003 §4). */
export function main(root) {
  return report(
    "no-dot-separator",
    scanned.flatMap((dir) => walk(join(root, dir))).flatMap((file) => dotsIn(root, file)),
  );
}

runIfEntry(import.meta.url, main);
