import { existsSync, readdirSync, statSync } from "node:fs";
import { basename, join } from "node:path";

import ts from "typescript";

import { beyondKnown } from "./known.mjs";
import { hasTest, isTestFile, readText, rel, report, runIfEntry, walk, walkDirs } from "./lib.mjs";

const useClient = /^\s*["']use client["']\s*;?/m;
const componentBudget = 150;
const groupedByPurpose = ["shared/components", "features/strata/shared/components"];

const purposes = (root) =>
  groupedByPurpose
    .map((dir) => join(root, dir))
    .filter(existsSync)
    .flatMap((dir) => readdirSync(dir).map((name) => join(dir, name)));

const isComponentsFolder = (root) => (dir) =>
  basename(dir) === "components" &&
  !isTestFile(`${rel(root, dir)}/`) &&
  !groupedByPurpose.includes(rel(root, dir));

const componentRoots = (root) => [
  ...walkDirs(join(root, "features")).filter(isComponentsFolder(root)),
  ...purposes(root),
  join(root, "packages/design-system/src/base"),
  join(root, "packages/design-system/src/composite"),
];

const importStatement = /^import\s[^;]*;/gm;

function logicalLines(text) {
  return text
    .replace(importStatement, "import;")
    .split("\n")
    .filter((line) => line.trim() !== "" && !/^\s*(\/\/|\/?\*)/.test(line)).length;
}

function isExported(node) {
  return Boolean(node.modifiers?.some((modifier) => modifier.kind === ts.SyntaxKind.ExportKeyword));
}

function declaredNames(node, source) {
  if (ts.isFunctionDeclaration(node)) return node.name ? [node.name.text] : [];
  if (ts.isVariableStatement(node))
    return node.declarationList.declarations.map((declaration) => declaration.name.getText(source));
  if (ts.isTypeAliasDeclaration(node) || ts.isInterfaceDeclaration(node)) return [node.name.text];
  if (ts.isClassDeclaration(node)) return [node.name?.text ?? "?"];
  return [];
}

function exportedNames(path, text) {
  const source = ts.createSourceFile(path, text, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const names = [];
  source.forEachChild((node) => {
    if (isExported(node)) names.push(...declaredNames(node, source));
  });
  return names;
}

function pascal(folder) {
  return folder
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("");
}

function budgetViolations(root, folder) {
  const parts = walk(folder).filter(
    (entry) => entry.endsWith(".tsx") && !entry.endsWith(".test.tsx"),
  );
  return parts
    .map((file) => [file, logicalLines(readText(file))])
    .filter(([, lines]) => lines > componentBudget)
    .map(
      ([file, lines]) => `${rel(root, file)}: ${lines} logical lines, budget ${componentBudget}`,
    );
}

function folderViolations(root, folder) {
  const path = rel(root, folder);
  const index = join(folder, "index.tsx");
  if (!existsSync(index)) return [`${path}: a component folder needs index.tsx`];
  const found = [];
  if (!hasTest(root, `${path}/index.tsx`))
    found.push(`${path}: a component needs index.test.tsx in a tests folder above it`);
  const text = readText(index);
  if (useClient.test(text))
    found.push(`${path}/index.tsx: "use client" never appears in index.tsx`);
  const names = exportedNames(path, text);
  const expected = pascal(basename(folder));
  if (names.length !== 1 || names[0] !== expected)
    found.push(
      `${path}/index.tsx: must export exactly ${expected}, found ${names.join(", ") || "nothing"}`,
    );
  return [...found, ...budgetViolations(root, folder)];
}

function routeFileViolations(root) {
  const routeFiles = walk(join(root, "app")).filter((entry) =>
    /(^|\/|\\)(page|layout|template|default)\.tsx$/.test(entry),
  );
  return routeFiles
    .filter((file) => useClient.test(readText(file)))
    .map((file) => `${rel(root, file)}: "use client" in a route file`);
}

/** Everything the rule refuses, the rows of `known.json` among it. */
export function findIn(root) {
  const found = [];
  for (const parent of componentRoots(root).filter(existsSync)) {
    for (const entry of readdirSync(parent)) {
      const child = join(parent, entry);
      if (statSync(child).isDirectory()) found.push(...folderViolations(root, child));
      else found.push(`${rel(root, child)}: a flat file directly under a components directory`);
    }
  }
  return [...found, ...routeFileViolations(root)];
}

/** A component is a folder with index.tsx and its test, one export, within budget, never a client index (RULE-003 §2). */
export function main(root) {
  return report("component-shape", beyondKnown(root, "component-shape", findIn(root)));
}

runIfEntry(import.meta.url, main);
