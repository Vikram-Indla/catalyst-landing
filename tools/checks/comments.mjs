import { join } from "node:path";

import { readText, rel, report, runIfEntry, sourceFiles, walk } from "./lib.mjs";

const directive =
  /^\s*(\/\/|\/\*)\s*(eslint-disable(-next-line)?|@ts-expect-error|stylelint-disable(-next-line)?)\b/;
const blockStart = /^\s*\/\*\*/;
const blockEnd = /\*\/\s*$/;
const lineComment = /^\s*\/\/|\s\/\/\s/;
const blockComment = /^\s*\/\*/;
const exportLine = /^\s*export\s/;

function nextCodeLine(lines, from) {
  for (let index = from; index < lines.length; index += 1) {
    if (lines[index].trim() !== "") return lines[index];
  }
  return "";
}

function endOfBlock(lines, start) {
  let end = start;
  while (end < lines.length && !blockEnd.test(lines[end])) end += 1;
  return end;
}

/** One file's comments that are neither an export's TSDoc block nor a directive with its reason. */
export function violationsIn(root, file) {
  const lines = readText(file).split("\n");
  const found = [];
  const isCss = file.endsWith(".css");
  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index];
    if (directive.test(line)) continue;
    if (!isCss && blockStart.test(line)) {
      const end = endOfBlock(lines, index);
      if (!exportLine.test(nextCodeLine(lines, end + 1))) {
        found.push(`${rel(root, file)}:${index + 1}: a TSDoc block must precede an export`);
      }
      index = end;
      continue;
    }
    if (blockComment.test(line)) {
      found.push(`${rel(root, file)}:${index + 1}: comment`);
      index = endOfBlock(lines, index);
      continue;
    }
    if (!isCss && lineComment.test(line) && !/["'`].*\/\//.test(line)) {
      found.push(`${rel(root, file)}:${index + 1}: comment`);
    }
  }
  return found;
}

const isChecked = (file) =>
  /\.(ts|tsx|mjs|css)$/.test(file) &&
  !/\.test\.tsx?$/.test(file) &&
  !/\.d\.ts$/.test(file) &&
  !file.endsWith("tokens.css");

/** The files the comment rule reads: source, tools and e2e, less tests, declarations, generated code and the tokens. */
export function checkedFiles(root) {
  return [
    ...sourceFiles(root, [".ts", ".tsx", ".css"]),
    ...walk(join(root, "tools")).filter((file) => !file.includes("selftest")),
    ...walk(join(root, "e2e")),
  ].filter(isChecked);
}

/** Only a TSDoc block on an export or a directive with its reason may be a comment (RULE-001 §3). */
export function main(root) {
  const files = checkedFiles(root);
  return report(
    "comments",
    files.flatMap((file) => violationsIn(root, file)),
  );
}

runIfEntry(import.meta.url, main);
