import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { gzipSync } from "node:zlib";

import { rel, report, runIfEntry, walk } from "./lib.mjs";

const budgetBytes = 170 * 1024;

function gzippedSize(root, address) {
  const path = join(root, address.replace("/_next/", ".next/"));
  return existsSync(path) ? gzipSync(readFileSync(path)).length : 0;
}

function scriptsOf(file) {
  const tags = readFileSync(file, "utf8").match(/<script[^>]+src="[^"]+"[^>]*>/g) ?? [];
  const loaded = tags.filter((tag) => !/nomodule/i.test(tag));
  return new Set(loaded.map((tag) => /src="([^"?]+)/.exec(tag)?.[1] ?? ""));
}

/** First-load JavaScript of each built page within the budget (RULE-005 §5). */
export function main(root) {
  const app = join(root, ".next/server/app");
  const pages = existsSync(app) ? walk(app).filter((file) => file.endsWith(".html")) : [];
  if (pages.length === 0) return report("bundle-budget", [".next: no built page; run next build"]);
  const found = [];
  for (const page of pages) {
    const total = [...scriptsOf(page)].reduce((sum, file) => sum + gzippedSize(root, file), 0);
    const size = `${rel(app, page)}: ${(total / 1024).toFixed(1)} KB gzipped`;
    if (total === 0) found.push(`${rel(app, page)}: no script found; the check cannot measure it`);
    else if (total > budgetBytes) found.push(`${size}, budget ${budgetBytes / 1024} KB`);
    else console.log(`  ${size}`);
  }
  return report("bundle-budget", found);
}

runIfEntry(import.meta.url, main);
