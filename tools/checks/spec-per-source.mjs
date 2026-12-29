import { beyondKnown } from "./known.mjs";
import { hasTest, isTestFile, rel, report, runIfEntry, sourceFiles } from "./lib.mjs";

const layers = ["server/", "shared/", "features/", "packages/design-system/src/"];
const exempt = [
  /\/(queries|actions)\.ts$/,
  /\.d\.ts$/,
  /^packages\/design-system\/src\/index\.ts$/,
  /^packages\/design-system\/src\/tokens\.ts$/,
  /^packages\/design-system\/src\/icons\/glyphs\.ts$/,
  /^shared\/i18n\/global\.d\.ts$/,
];

/** Everything the rule refuses, the rows of `known.json` among it. */
export function findIn(root) {
  const found = [];
  for (const file of sourceFiles(root)) {
    const path = rel(root, file);
    if (!layers.some((layer) => path.startsWith(layer))) continue;
    if (isTestFile(path) || exempt.some((pattern) => pattern.test(path))) continue;
    if (!hasTest(root, path)) found.push(`${path}: no test in a tests folder above it`);
  }
  return found;
}

/** Every source file under the tested layers has a test in a `tests` folder above it (RULE-005 §2). */
export function main(root) {
  return report("spec-per-source", beyondKnown(root, "spec-per-source", findIn(root)));
}

runIfEntry(import.meta.url, main);
