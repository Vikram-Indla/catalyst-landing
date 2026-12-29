import ts from "typescript";

import { beyondKnown } from "./known.mjs";
import { lineOf, readText, rel, report, runIfEntry, sourceFiles } from "./lib.mjs";

const baseLayer = "packages/design-system/src/base/";
const scene = "features/story/scene/";
const sceneElements = new Set([
  "mesh",
  "group",
  "planeGeometry",
  "shadowMaterial",
  "hemisphereLight",
  "directionalLight",
]);
const designSystem = "packages/design-system/src/";
const frameworkIntrinsics = new Set(["next/link", "next/image", "next/form"]);
const styledAttributes = new Set(["className", "style"]);
const stylesheetOwners = [designSystem, "app/[locale]/layout.tsx", "app/global-error.tsx"];

function tagName(node) {
  const name = ts.isJsxSelfClosingElement(node) ? node.tagName : node.openingElement.tagName;
  return name.getText();
}

function elementViolation(node, path) {
  if (!ts.isJsxSelfClosingElement(node) && !ts.isJsxElement(node)) return undefined;
  const tag = tagName(node);
  if (path.startsWith(scene) && sceneElements.has(tag)) return undefined;
  return /^[a-z]/.test(tag) ? `intrinsic <${tag}>` : undefined;
}

function attributeViolation(node, source) {
  if (!ts.isJsxAttribute(node)) return undefined;
  const name = node.name.getText(source);
  return styledAttributes.has(name) ? `${name} outside the base layer` : undefined;
}

function importViolation(node, path) {
  if (!ts.isImportDeclaration(node) || !ts.isStringLiteral(node.moduleSpecifier)) return undefined;
  const specifier = node.moduleSpecifier.text;
  if (frameworkIntrinsics.has(specifier)) return `${specifier} outside the base layer`;
  const ownsStylesheets = stylesheetOwners.some((owner) => path.startsWith(owner));
  return specifier.endsWith(".css") && !ownsStylesheets
    ? "a stylesheet import outside the design system"
    : undefined;
}

function violationsIn(root, file, text) {
  const path = rel(root, file);
  const source = ts.createSourceFile(path, text, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const found = [];
  const visit = (node) => {
    const violation =
      elementViolation(node, path) ??
      attributeViolation(node, source) ??
      importViolation(node, path);
    if (violation) found.push(`${path}:${lineOf(text, node.getStart(source))}: ${violation}`);
    ts.forEachChild(node, visit);
  };
  visit(source);
  return found;
}

/** Everything the rule refuses, the rows of `known.json` among it. */
export function findIn(root) {
  const found = [];
  for (const file of sourceFiles(root, [".tsx", ".css"])) {
    const path = rel(root, file);
    if (/\.test\.tsx$/.test(path) || path.startsWith(baseLayer)) continue;
    if (path.endsWith(".css")) {
      if (!path.startsWith(designSystem))
        found.push(`${path}: a stylesheet outside the design system`);
      continue;
    }
    found.push(...violationsIn(root, file, readText(file)));
  }
  return found;
}

/** JSX intrinsics, className, style, next/link and next/image live in the base layer only (RULE-003 §1); the 3D scene may use three.js elements. */
export function main(root) {
  return report(
    "no-intrinsic-outside-base",
    beyondKnown(root, "no-intrinsic-outside-base", findIn(root)),
  );
}

runIfEntry(import.meta.url, main);
