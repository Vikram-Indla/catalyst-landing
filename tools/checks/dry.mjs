import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { join } from "node:path";

import { isEntry, report, rootFrom } from "./lib.mjs";

const scanned = ["app", "features", "server", "shared", "packages/design-system/src"];
const ansi = /\[[0-9;]*m/g;
const clonePair = /Clone found \(([^)]*)\)\s*\n\s*-\s*([^\n]*?)\s*\n\s*([^\n]*?)\s*\n/g;

/** No duplicate block over the threshold in the application layers, through jscpd (RULE-001 §1). */
export function main(root) {
  const targets = scanned.map((dir) => join(root, dir)).filter(existsSync);
  const config = join(root, ".jscpd.json");
  const bin = join(
    root,
    "node_modules",
    ".bin",
    process.platform === "win32" ? "jscpd.cmd" : "jscpd",
  );
  const result = spawnSync(bin, ["--config", config, "--reporters", "console", ...targets], {
    cwd: root,
    encoding: "utf8",
    shell: process.platform === "win32",
  });
  const output = `${result.stdout}\n${result.stderr}`.replace(ansi, "");
  const clones = [...output.matchAll(clonePair)].map(
    (match) => `${match[2]} duplicates ${match[3]} (${match[1]})`,
  );
  if (result.status !== 0 && clones.length === 0)
    clones.push(output.trim().split("\n").at(-1) ?? "jscpd failed");
  return report("dry", clones);
}

if (isEntry(import.meta.url)) process.exit(main(rootFrom()));
