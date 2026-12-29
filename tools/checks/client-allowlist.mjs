import { existsSync } from "node:fs";
import { basename, join } from "node:path";

import { beyondKnown } from "./known.mjs";
import { readJson, readText, rel, report, runIfEntry, sourceFiles } from "./lib.mjs";

const useClient = /^\s*["']use client["']\s*;?/m;
const misplaced = /^(index|page|layout|template|default)\.tsx$/;

function rowViolations(root, rows) {
  const found = [];
  for (const row of rows) {
    if (!row.reason || row.reason.trim().length < 8)
      found.push(`${row.file}: allowlist row without a reason`);
    if (!existsSync(join(root, row.file)))
      found.push(`${row.file}: allowlist row points at a missing file`);
  }
  return found;
}

function fileViolations(root, listed) {
  const found = [];
  for (const file of sourceFiles(root, [".tsx"])) {
    if (!useClient.test(readText(file))) continue;
    const path = rel(root, file);
    if (!listed.has(path)) found.push(`${path}: "use client" without an allowlist row`);
    if (misplaced.test(basename(file)) && !path.endsWith("error.tsx"))
      found.push(`${path}: "use client" in a route or index file`);
  }
  return found;
}

/** Everything the rule refuses, the rows of `known.json` among it. */
export function findIn(root) {
  const allowlistFile = join(root, "client-components.allow.json");
  const rows = existsSync(allowlistFile) ? readJson(allowlistFile) : [];
  const listed = new Set(rows.map((row) => row.file));
  return [...rowViolations(root, rows), ...fileViolations(root, listed)];
}

/** Every "use client" file is allowlisted with a reason, rows point at files, never in index/page/layout (RULE-002 §1). */
export function main(root) {
  return report("client-allowlist", beyondKnown(root, "client-allowlist", findIn(root)));
}

runIfEntry(import.meta.url, main);
