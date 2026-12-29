import { join } from "node:path";

import { beyondKnown } from "./known.mjs";
import { lineOf, readJson, readText, rel, report, runIfEntry, sourceFiles } from "./lib.mjs";

const tokenFiles = [
  "packages/design-system/src/tokens/tokens.css",
  "packages/design-system/src/tokens/page-tokens.css",
];
const themeFile = "shared/functions/theme/theme.ts";
const tsRules = [
  [/#[0-9a-fA-F]{3,8}\b(?![\w-])/, "a hex colour"],
  [/\b(rgba?|hsla?)\(/, "a colour function"],
  [/["'`]\s*-?\d+(\.\d+)?px\s*["'`]/, "a pixel string"],
  [/\bstyle=\{\{/, "an inline style object"],
  [/\[data-theme\b|prefers-color-scheme/, "a theme selector"],
  [/\btheme\s*===?\s*["'](dark|light)["']/, "a theme conditional"],
  [/\bzIndex\s*:\s*\d/, "a z-index number"],
];
const hexInSvgAttribute = /(fill|stroke)=["']#/;
const typeDeclaration =
  /(?<![\w-])(font|font-size|font-weight|font-family|line-height|letter-spacing)\s*:\s*([^;}]+)/g;
const typeValue = /^(var\(--c1-font-[a-z0-9-]+\)|inherit)$/;
const spaceDeclaration =
  /(?<![\w-])((?:margin|padding|inset)(?:-(?:block|inline))?(?:-(?:start|end))?|gap|row-gap|column-gap)\s*:\s*([^;}]+)/g;
const spaceTerm =
  /^(var\(--c1-space-\d+\)|var\(--c1-page-[a-z]+\)|var\(--c1-font-body-[a-z]+-paragraph-spacing\)|var\(--c1-border-width-[a-z]+\)|auto|-|-?\d+(\.\d+)?%?)$/;

function spaceViolation(value) {
  const terms = value.replace(/calc\(/g, " ").match(/var\([^)]*\)|[^\s*/+(),]+/g) ?? [];
  return terms.find((term) => !spaceTerm.test(term));
}

function breakpointWidths(root) {
  const breakpoints = readJson(join(root, "packages/design-system/src/tokens/breakpoints.json"));
  return new Set(
    [
      ...Object.values(breakpoints.queries)
        .join(" ")
        .matchAll(/(\d+)px/g),
    ].map((match) => match[1]),
  );
}

function cssViolations(root, file, text, widths) {
  const found = [];
  for (const match of text.matchAll(/@media[^{]*?(\d+)px/g)) {
    if (!widths.has(match[1]))
      found.push(
        `${rel(root, file)}:${lineOf(text, match.index)}: breakpoint ${match[1]}px is not in breakpoints.json`,
      );
  }
  if (!tokenFiles.includes(rel(root, file))) {
    for (const match of text.matchAll(typeDeclaration)) {
      if (!typeValue.test(match[2].trim()))
        found.push(
          `${rel(root, file)}:${lineOf(text, match.index)}: ${match[1]} is not a --c1-font-* token`,
        );
    }
    for (const match of text.matchAll(spaceDeclaration)) {
      const term = spaceViolation(match[2].trim());
      if (term)
        found.push(
          `${rel(root, file)}:${lineOf(text, match.index)}: ${match[1]} uses ${term}, not a --c1-space-* token`,
        );
    }
    for (const pattern of [/\[data-theme/, /prefers-color-scheme/]) {
      const match = pattern.exec(text);
      if (match)
        found.push(
          `${rel(root, file)}:${lineOf(text, match.index)}: a theme selector outside the token file`,
        );
    }
  }
  return found;
}

function tsViolations(root, file, text, widths) {
  const found = [];
  for (const [pattern, label] of tsRules) {
    for (const line of text.split("\n").entries()) {
      const [index, content] = line;
      if (label.startsWith("a theme ") && rel(root, file) === themeFile) continue;
      if (!pattern.test(content) || (hexInSvgAttribute.test(content) && label === "a hex colour"))
        continue;
      found.push(`${rel(root, file)}:${index + 1}: ${label}`);
    }
  }
  for (const match of text.matchAll(/\b(width|minWidth|maxWidth)\s*[:=]\s*(\d{3,4})\b/g)) {
    if (!widths.has(match[2]))
      found.push(
        `${rel(root, file)}:${lineOf(text, match.index)}: breakpoint ${match[2]} is not in breakpoints.json`,
      );
  }
  return found;
}

/** Everything the rule refuses, the rows of `known.json` among it. */
export function findIn(root) {
  const widths = breakpointWidths(root);
  const found = [];
  for (const file of sourceFiles(root, [".ts", ".tsx", ".css"])) {
    if (/\.test\.tsx?$/.test(file)) continue;
    const text = readText(file);
    found.push(
      ...(file.endsWith(".css")
        ? cssViolations(root, file, text, widths)
        : tsViolations(root, file, text, widths)),
    );
  }
  return found;
}

/** No literal visual value in TS/TSX or CSS outside the token file; breakpoints only from breakpoints.json (RULE-003 §3). */
export function main(root) {
  return report("no-hardcoded-values", beyondKnown(root, "no-hardcoded-values", findIn(root)));
}

runIfEntry(import.meta.url, main);
