import { existsSync } from "node:fs";
import { join } from "node:path";

import { readJson } from "./lib.mjs";

/** The list of what was wrong when its rule began. */
export const listPath = "tools/checks/known.json";
const measured = /\b(\d+)(?= (logical lines|files), )/;

const keyOf = (violation) => violation.replace(/:\d+:/, ":").replace(measured, "#");

/** How often, or how far, each violation is over its rule, by its words without the line number. */
export function sizesOf(found) {
  const sizes = {};
  for (const violation of found) {
    const size = measured.exec(violation)?.[1];
    const key = keyOf(violation);
    sizes[key] = size === undefined ? (sizes[key] ?? 0) + 1 : Number(size);
  }
  return sizes;
}

/**
 * What a check found that its list in `known.json` does not hold. The list keeps what was wrong when it began and only
 * gets shorter: what is new or has grown is red, and so is a row that is no longer true.
 */
export function beyondKnown(root, check, found) {
  const path = join(root, listPath);
  const known = existsSync(path) ? (readJson(path)[check] ?? {}) : {};
  const sizes = sizesOf(found);
  const grown = found.filter(
    (violation) => sizes[keyOf(violation)] > (known[keyOf(violation)] ?? 0),
  );
  const settled = Object.keys(known)
    .filter((key) => (sizes[key] ?? 0) < known[key] && !(key in sizes && key.includes("# ")))
    .map((key) => `${listPath}: "${key}" is better than its row; run npm run checks:settle`);
  return [...grown, ...settled];
}
