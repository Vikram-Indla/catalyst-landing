import { basename, join } from "node:path";

import { readJson, readText, rel, report, runIfEntry, walk, walkDirs } from "./lib.mjs";

const scanned = ["app", "features", "server", "shared", "packages", "e2e", "tools", "messages"];
const designSystemBase = /^packages\/design-system\/(src|tests)\/base/;
const suffixes = /(Impl|Helper|Util|Manager|Service|Provider)$/;
const declaration = /\b(?:class|function|const|let|interface|type)\s+([A-Za-z_]\w*)/g;

function stemOf(path) {
  return basename(path).split(".")[0];
}

function identifierViolations(root, file) {
  if (!/\.(ts|tsx)$/.test(file) || /\.test\.tsx?$/.test(file)) return [];
  const found = [];
  for (const match of readText(file).matchAll(declaration)) {
    if (suffixes.test(match[1]))
      found.push(`${rel(root, file)}: identifier ${match[1]} carries a banned suffix`);
  }
  return found;
}

const permits = (places, path) =>
  places.some((place) => new RegExp(`^${place.replaceAll("*", "[^/]+")}$`).test(path));

function entryViolations(root, shape, banned, entry) {
  const path = rel(root, entry);
  const stem = stemOf(entry);
  const found = [];
  const isPlaced = stem === "shared" && permits(shape.sharedAt ?? [], path);
  if (banned.has(stem) && !isPlaced) found.push(`${path}: banned name "${stem}"`);
  for (const outside of shape.bannedOutsideDesignSystem) {
    if (stem === outside && !designSystemBase.test(path))
      found.push(`${path}: "${outside}" outside the design system`);
  }
  return [...found, ...identifierViolations(root, entry)];
}

/** No grab-bag folder or file stem, no role suffix on an identifier (RULE-001 §4, ARCH-002 §4). */
export function main(root) {
  const shape = readJson(join(root, "packages/design-system/app-shape.json"));
  const banned = new Set(shape.banned);
  const found = [];
  for (const dir of scanned) {
    const entries = [...walkDirs(join(root, dir)), ...walk(join(root, dir))].filter(
      (entry) => !rel(root, entry).includes("selftest/plants"),
    );
    for (const entry of entries) found.push(...entryViolations(root, shape, banned, entry));
  }
  return report("banned-names", found);
}

runIfEntry(import.meta.url, main);
