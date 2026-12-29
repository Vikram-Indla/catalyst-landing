import { join } from "node:path";

import { isTestFile, rel, report, runIfEntry, walk } from "./lib.mjs";

const folderCap = 25;
const roots = ["app", "features", "shared", "server", "packages", "e2e"];

/** No folder holds more files than a reader takes in at a glance (ARCH-013 §1). */
export function main(root) {
  const counts = new Map();
  const files = roots.flatMap((dir) => walk(join(root, dir)).map((file) => rel(root, file)));
  for (const path of files.filter((each) => !isTestFile(each))) {
    const folder = path.slice(0, path.lastIndexOf("/"));
    counts.set(folder, (counts.get(folder) ?? 0) + 1);
  }
  return report(
    "folders",
    [...counts]
      .filter(([, count]) => count > folderCap)
      .map(([folder, count]) => `${folder}: ${count} files, at most ${folderCap}`),
  );
}

runIfEntry(import.meta.url, main);
