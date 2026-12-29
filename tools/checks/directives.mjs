import { existsSync } from "node:fs";
import { join } from "node:path";

import { readJson, readText, rel, report, runIfEntry, sourceFiles, walk } from "./lib.mjs";

const directive =
  /(eslint-disable(?:-next-line|-line)?|@ts-expect-error|stylelint-disable(?:-next-line)?)\b([^\n]*)/g;
const reason = /--\s*\S|@ts-expect-error\s+\S/;

/** Every directive carries a reason and the count never exceeds the baseline (RULE-001 §3, §5). */
export function main(root) {
  const files = [...sourceFiles(root, [".ts", ".tsx", ".css"]), ...walk(join(root, "e2e"))];
  const found = [];
  let count = 0;
  for (const file of files) {
    const text = readText(file);
    for (const match of text.matchAll(directive)) {
      count += 1;
      const line = text.slice(0, match.index).split("\n").length;
      if (!reason.test(match[0]))
        found.push(`${rel(root, file)}:${line}: directive without a reason`);
    }
  }
  const baselineFile = join(root, "tools/checks/directives.baseline.json");
  const baseline = existsSync(baselineFile) ? readJson(baselineFile).count : 0;
  if (count > baseline) found.push(`directive count ${count} exceeds the baseline ${baseline}`);
  return report("directives", found);
}

runIfEntry(import.meta.url, main);
