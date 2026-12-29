import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

/** The repository root, or the `--root` a caller (the selftest) points at. */
export function rootFrom(argv = process.argv) {
  const index = argv.indexOf("--root");
  return index >= 0 && argv[index + 1] ? resolve(argv[index + 1]) : process.cwd();
}

/** True when the script is the process entry point (not imported by the runner). */
export function isEntry(metaUrl, argv = process.argv) {
  return Boolean(argv[1]) && resolve(argv[1]) === fileURLToPath(metaUrl);
}

const skipped = new Set([
  "node_modules",
  ".next",
  ".git",
  "coverage",
  "test-results",
  "playwright-report",
]);

/** Every file under a directory, depth first, skipping build output; empty when it does not exist. */
export function walk(dir, out = []) {
  if (!existsSync(dir)) return out;
  for (const name of readdirSync(dir)) {
    if (skipped.has(name)) continue;
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path, out);
    else out.push(path);
  }
  return out;
}

/** Every directory under a directory, depth first. */
export function walkDirs(dir, out = []) {
  if (!existsSync(dir)) return out;
  for (const name of readdirSync(dir)) {
    if (skipped.has(name)) continue;
    const path = join(dir, name);
    if (statSync(path).isDirectory()) {
      out.push(path);
      walkDirs(path, out);
    }
  }
  return out;
}

/** A path relative to the root with forward slashes. */
export const rel = (root, path) => relative(root, path).split("\\").join("/");

/** The source files of the application layers (not tests, not generated, not the checks). */
export function sourceFiles(root, extensions = [".ts", ".tsx"]) {
  const dirs = ["app", "features", "server", "shared", "packages/design-system/src", "proxy.ts"];
  const files = dirs.flatMap((dir) => {
    const path = join(root, dir);
    return existsSync(path) && statSync(path).isFile() ? [path] : walk(path);
  });
  return files.filter(
    (file) =>
      extensions.some((extension) => file.endsWith(extension)) &&
      !file.endsWith(".d.ts") &&
      !rel(root, file).startsWith("server/api/generated/"),
  );
}

/** True for a test or fixture file. */
export const isTestFile = (path) =>
  /\.test\.tsx?$/.test(path) || /(^|\/)_?tests?\//.test(path.split("\\").join("/"));

/** The places a source file's test may be: the same path in the `tests` folder of any folder above it (ARCH-013 §3). */
export function testPlacesOf(path) {
  const parts = path
    .replace("packages/design-system/src/", "packages/design-system/")
    .replace(/\.(tsx?)$/, ".test.$1")
    .split("/");
  return parts
    .slice(1)
    .map((_, at) => [...parts.slice(0, at + 1), "tests", ...parts.slice(at + 1)].join("/"));
}

/** True when a source file has its test. */
export const hasTest = (root, path) =>
  testPlacesOf(path).some((place) => existsSync(join(root, place)));

/** Parses a JSON file. */
export const readJson = (file) => JSON.parse(readFileSync(file, "utf8"));

/** The one-line report every check prints; returns the exit code. */
export function report(name, violations) {
  if (violations.length === 0) {
    console.log(`${name}: ok`);
    return 0;
  }
  console.error(`${name}: ${violations.length} violation(s)`);
  for (const violation of violations) console.error(`  - ${violation}`);
  return 1;
}

/** Runs a check's main and exits with its code when the script is the entry point. */
export function runIfEntry(metaUrl, main) {
  if (isEntry(metaUrl)) process.exit(main(rootFrom()));
}

/** The line number (1-based) of a character offset. */
export function lineOf(text, offset) {
  return text.slice(0, offset).split("\n").length;
}

/** Reads a text file with LF line endings. */
export const readText = (file) => readFileSync(file, "utf8").replace(/\r\n/g, "\n");
