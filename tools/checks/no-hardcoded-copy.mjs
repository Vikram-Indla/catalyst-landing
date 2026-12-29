import ts from "typescript";

import { beyondKnown } from "./known.mjs";
import { lineOf, readText, rel, report, runIfEntry, sourceFiles } from "./lib.mjs";

const labelled = new Set(["aria-label", "placeholder", "title", "alt", "label", "description"]);
const letters = /\p{L}{2,}/u;

function violationsIn(root, file, text) {
  const path = rel(root, file);
  const source = ts.createSourceFile(path, text, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const found = [];
  const visit = (node) => {
    if (ts.isJsxText(node) && letters.test(node.text)) {
      found.push(
        `${path}:${lineOf(text, node.getStart(source))}: JSX text "${node.text.trim().slice(0, 30)}"`,
      );
    }
    if (ts.isJsxAttribute(node) && node.initializer && ts.isStringLiteral(node.initializer)) {
      const name = node.name.getText(source);
      if (labelled.has(name) && letters.test(node.initializer.text)) {
        found.push(`${path}:${lineOf(text, node.getStart(source))}: literal ${name}`);
      }
    }
    ts.forEachChild(node, visit);
  };
  visit(source);
  return found;
}

/** Everything the rule refuses, the rows of `known.json` among it. */
export function findIn(root) {
  const found = [];
  for (const file of sourceFiles(root, [".tsx"])) {
    if (/\.test\.tsx$/.test(file)) continue;
    found.push(...violationsIn(root, file, readText(file)));
  }
  return found;
}

/** No copy in JSX text or labelled attributes outside the messages (RULE-003 §4). */
export function main(root) {
  return report("no-hardcoded-copy", beyondKnown(root, "no-hardcoded-copy", findIn(root)));
}

runIfEntry(import.meta.url, main);
